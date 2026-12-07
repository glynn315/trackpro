import type { StoreAddOn } from "@/lib/addons";
import type { StorePlan } from "@/lib/plans";
import type { BandwidthPackage, CatalogProduct, HardwareOption } from "@/lib/products";

/**
 * Add-to-cart options: what a customer picks for a product (hardware option,
 * add-ons, video bandwidth, platform subscription) and what it costs. Mirrors
 * the API's `CartPricing`, which re-prices every order — this is only what the
 * popup and cart show.
 */

/** What the customer picked, by name / slug — sent to the API as each order item's `options`. */
export type CartOptions = {
  hardware?: string;
  addOns?: string[];
  /** Add-ons (by slug, a subset of `addOns`) the customer wants installed — adds the installation fee. */
  installation?: string[];
  bandwidth?: string;
  plan?: string;
  billingPeriod?: StorePlan["billing_period"];
};

/** A chosen add-on, with or without its installation. */
export type PickedAddOn = StoreAddOn & {
  withInstallation: boolean;
  /** Add-on price plus the installation fee when chosen — what the line pays per unit. */
  total: number;
};

/** Everything a product's options are chosen from. */
export type StoreOptions = {
  addOns: readonly StoreAddOn[];
  plans: readonly StorePlan[];
};

export const EMPTY_STORE_OPTIONS: StoreOptions = { addOns: [], plans: [] };

/** The choices one product offers — an empty list means that section doesn't apply. */
export type ProductChoices = {
  hardware: readonly HardwareOption[];
  addOns: readonly StoreAddOn[];
  bandwidth: readonly BandwidthPackage[];
  plans: readonly StorePlan[];
};

export function productChoices(product: CatalogProduct, store: StoreOptions): ProductChoices {
  const offered = product.addOnSlugs;
  return {
    hardware: product.hardwareOptions,
    addOns: offered === null ? store.addOns : store.addOns.filter((a) => offered.includes(a.slug)),
    plans: product.requiresPlan ? store.plans : [],
    // Bandwidth is billed with the plan, so it needs one.
    bandwidth: product.offersBandwidth && product.requiresPlan ? product.bandwidthOptions : [],
  };
}

/** True when adding the product should open the options popup. */
export function hasChoices(c: ProductChoices): boolean {
  return c.hardware.length > 0 || c.addOns.length > 0 || c.bandwidth.length > 0 || c.plans.length > 0;
}

export type PricedSelection = {
  hardware: HardwareOption | null;
  addOns: PickedAddOn[];
  plan: StorePlan | null;
  bandwidth: BandwidthPackage | null;
  /** Hardware (or base price) + add-ons, per unit — one-time. */
  unitPrice: number;
  /** Months in one plan period (1 or 12). */
  months: number;
  /** Plan + bandwidth for one period, per unit — paid now, then on every renewal. */
  planUnit: number;
  addOnSubscriptionUnit: number;
  hardwarePrice: number;
  /** Required sections still to choose. */
  missing: ("hardware" | "plan")[];
};

export function priceSelection(product: CatalogProduct, options: CartOptions, store: StoreOptions): PricedSelection {
  const c = productChoices(product, store);
  const missing: PricedSelection["missing"] = [];

  const hardware = c.hardware.find((h) => h.name === options.hardware)
    ?? (!options.hardware && c.hardware.length === 1 ? c.hardware[0] : null);
  if (c.hardware.length > 0 && !hardware) missing.push("hardware");

  const addOns: PickedAddOn[] = c.addOns
    .filter((a) => options.addOns?.includes(a.slug))
    .map((a) => {
      // The fee is 0 when the admin set none — the request is still recorded (mirrors CartPricing).
      const withInstallation = options.installation?.includes(a.slug) ?? false;
      return { ...a, withInstallation, total: a.price + (withInstallation ? a.installationPrice : 0) };
    });

  const plan = plansForPeriod(c.plans, options.billingPeriod).find((p) => p.slug === options.plan) ?? null;
  if (c.plans.length > 0 && !plan) missing.push("plan");

  const bandwidth = plan ? c.bandwidth.find((b) => b.slug === options.bandwidth) ?? null : null;
  const months = plan?.billing_period === "yearly" ? 12 : 1;
  const hardwarePrice = promotedPrice(hardware?.price ?? product.price, product.promoPercent);

  return {
    hardware,
    addOns,
    plan,
    bandwidth,
    unitPrice: hardwarePrice + addOns.reduce((sum, a) => sum + a.total, 0),
    hardwarePrice,
    months,
    planUnit: plan ? plan.price + (bandwidth?.price ?? 0) * months : 0,
    addOnSubscriptionUnit: addOns.reduce((sum, a) => sum + (a.monthlySubscriptionPrice ?? 0), 0),
    missing,
  };
}

/** Only the parts that apply — so identical picks always make the same cart line. */
export function cleanOptions(o: CartOptions): CartOptions | undefined {
  const out: CartOptions = {};
  if (o.hardware) out.hardware = o.hardware;
  if (o.addOns?.length) out.addOns = [...o.addOns].sort();
  // Installation only for add-ons actually in the cart line.
  const installation = o.installation?.filter((s) => out.addOns?.includes(s)) ?? [];
  if (installation.length) out.installation = [...installation].sort();
  if (o.plan) out.plan = o.plan;
  if (o.plan && o.billingPeriod) out.billingPeriod = o.billingPeriod;
  if (o.plan && o.bandwidth) out.bandwidth = o.bandwidth;
  return Object.keys(out).length ? out : undefined;
}

/** Cart line identity: the same product with different picks is a separate line. */
export function lineKey(productId: string, options?: CartOptions): string {
  return options ? `${productId}|${JSON.stringify(options)}` : productId;
}

/** "from ₱x" price for a card — the cheapest hardware option, or the base price. */
export function startingPrice(product: CatalogProduct, applyPromo = true): number {
  const regular = product.hardwareOptions.length
    ? Math.min(...product.hardwareOptions.map((h) => h.price))
    : product.price;
  return applyPromo ? promotedPrice(regular, product.promoPercent) : regular;
}

export function promotedPrice(price: number, promoPercent = 0): number {
  return Math.round(price * (100 - promoPercent) / 100);
}

export function plansForPeriod(plans: readonly StorePlan[], period?: StorePlan["billing_period"]): readonly StorePlan[] {
  if (!period) return plans;
  if (period === "monthly") return plans.filter((plan) => plan.billing_period === "monthly");
  return plans.map((plan) => plan.billing_period === "yearly" ? { ...plan, yearly_discount: 0 } : {
    ...plan,
    billing_period: "yearly",
    price: promotedPrice(plan.price * 12, plan.yearly_discount),
  });
}

/** "month" / "year". */
export const periodWord = (months: number) => (months === 12 ? "year" : "month");
