import Link from "next/link";
import { PageHeader } from "@/components/admin/PageHeader";
import { MediaField } from "@/components/admin/MediaField";
import { ProductIconField } from "@/components/admin/ProductIconField";
import { CartOptionsField } from "@/components/admin/CartOptionsField";
import { adminGet } from "@/lib/admin/api";
import type { AdminAddOn, AdminBandwidthPackage } from "@/lib/admin/types";
import { createProduct } from "../actions";

export default async function NewProductPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const [{ data: addOns }, { data: bandwidthPackages }] = await Promise.all([
    adminGet<{ data: AdminAddOn[] }>("/api/admin/add-ons"),
    adminGet<{ data: AdminBandwidthPackage[] }>("/api/admin/bandwidth-packages"),
  ]);

  return (
    <>
      <PageHeader title="Add Product">
        <Link
          href="/admin/products"
          className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
        >
          ← Back
        </Link>
      </PageHeader>

      <div className="p-5 lg:p-8">
        {error && (
          <div className="mb-5 max-w-2xl rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            Could not add the product — {error !== "1" ? error : "check the fields and try again."}
          </div>
        )}
        <form
          action={createProduct}
          className="max-w-2xl space-y-5 rounded-2xl border border-gray-200 bg-white p-7"
        >
          <div className="border-b border-gray-100 pb-4">
            <h2 className="text-2xl font-extrabold">New product</h2>
            <p className="mt-1 text-sm text-gray-600">
              Add an item to inventory. It appears in the storefront when set to <span className="font-semibold">Active</span>.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field className="sm:col-span-2" name="name" label="Name" placeholder="TrackPro 4G Multi-functional GPS" required />
            <Field name="model" label="Device type" placeholder="Anti-Jammer GPS Tracker" required />
            <Field name="category" label="Category" placeholder="Vehicle / Asset / Dashcam / OBD" required />
            <Field className="sm:col-span-2" name="slug" label="Slug (optional — auto-generated)" placeholder="trackpro-4g-multi-functional" mono />
            <Field name="price" label="Price (₱)" type="number" defaultValue="0" required />
            <Field name="subscription" label="Subscription (₱/mo)" type="number" defaultValue="0" required />
            <Field name="stock" label="Stock" type="number" defaultValue="0" required />
            <Field name="promo_percent" label="Hardware promo (%)" type="number" defaultValue="0" max={100} required />
            <ProductIconField />
            <Field className="sm:col-span-2" name="tagline" label="Tagline" placeholder="Powerful 4G real-time vehicle tracker…" required />

            <div className="sm:col-span-2">
              <Label>Description (optional)</Label>
              <textarea name="description" rows={3} className={inputCls} />
            </div>
            <div className="sm:col-span-2">
              <Label>Highlights (one per line)</Label>
              <textarea
                name="highlights"
                rows={4}
                placeholder={"Real-Time GPS Tracking\nRemote Engine Cut-Off\nAnti-Theft Alarm System"}
                className={inputCls}
              />
            </div>

            <div className="sm:col-span-2">
              <Label>Photos &amp; video clips</Label>
              <MediaField />
            </div>

            <div className="sm:col-span-2">
              <Label>Add to cart options</Label>
              <CartOptionsField
                initial={{
                  hardware_options: [],
                  use_default_hardware_options: true,
                  add_on_slugs: addOns.filter((a) => a.is_active).map((a) => a.slug),
                  offers_bandwidth: true,
                  bandwidth_options: [],
                  requires_plan: true,
                }}
                addOns={addOns}
                defaultBandwidth={bandwidthPackages.filter((p) => p.is_active)}
              />
            </div>

            <div>
              <Label>Featured</Label>
              <select name="featured" className={inputCls} defaultValue="0">
                <option value="0">No</option>
                <option value="1">Yes — Flagship</option>
              </select>
            </div>
            <div>
              <Label>Visibility</Label>
              <select name="is_active" className={inputCls} defaultValue="1">
                <option value="1">Active — visible in catalog</option>
                <option value="0">Inactive — hidden</option>
              </select>
            </div>
          </div>

          <button className="rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white hover:bg-brand-dark">
            Add to Inventory
          </button>
        </form>
      </div>
    </>
  );
}

const inputCls =
  "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20";

function Label({ children }: { children: React.ReactNode }) {
  return <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-500">{children}</label>;
}

function Field({
  name,
  label,
  type = "text",
  placeholder,
  defaultValue,
  required,
  max,
  mono,
  className = "",
}: {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  defaultValue?: string;
  required?: boolean;
  max?: number;
  mono?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      <Label>{label}</Label>
      <input
        name={name}
        type={type}
        min={type === "number" ? 0 : undefined}
        max={max}
        placeholder={placeholder}
        defaultValue={defaultValue}
        required={required}
        className={`${inputCls} ${mono ? "font-mono text-xs" : ""}`}
      />
    </div>
  );
}
