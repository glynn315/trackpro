"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { adminApi } from "@/lib/admin/api";
import { parseMediaInput } from "@/lib/admin/media";

function toInt(value: FormDataEntryValue | null): number {
  const n = parseInt(String(value ?? ""), 10);
  return Number.isFinite(n) ? Math.max(0, n) : 0;
}

function str(value: FormDataEntryValue | null): string {
  return String(value ?? "").trim();
}

function lines(value: FormDataEntryValue | null): string[] {
  return str(value)
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
}

/** Bail out to the login page when the admin token is no longer good. */
function guard(status: number) {
  if (status === 401 || status === 403) redirect("/admin/login");
}

/** The products page caches add-ons; refresh it along with the admin list. */
function refresh() {
  revalidatePath("/admin/add-ons");
  revalidatePath("/products");
}

export type BandwidthPackageInput = { slug?: string; name: string; category?: string; description: string; price: number; is_active: boolean };

/** Replace the video bandwidth package list (offered in the add-to-cart options). */
export async function saveBandwidthPackages(packages: BandwidthPackageInput[]): Promise<{ ok: true; packages: BandwidthPackageInput[] } | { ok: false; message: string }> {
  const res = await adminApi("/api/admin/bandwidth-packages", { method: "PUT", json: { packages } });
  guard(res.status);
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    const first = body?.errors ? (Object.values(body.errors).flat()[0] as string | undefined) : undefined;
    return { ok: false, message: first ?? body?.message ?? `Could not save (${res.status}).` };
  }
  revalidatePath("/admin/add-ons");
  revalidatePath("/", "layout");
  const { data } = await res.json() as { data: BandwidthPackageInput[] };
  return { ok: true, packages: data };
}

export async function saveAddOn(formData: FormData) {
  const id = toInt(formData.get("id"));

  const json = {
    name: str(formData.get("name")),
    // Blank = generate it from the name.
    slug: str(formData.get("slug")) || null,
    subtitle: str(formData.get("subtitle")) || null,
    price: toInt(formData.get("price")),
    // Blank / 0 = installation isn't offered for this add-on.
    installation_price: toInt(formData.get("installation_price")) || null,
    monthly_subscription_price: toInt(formData.get("monthly_subscription_price")) || null,
    icon: str(formData.get("icon")) || null,
    description: str(formData.get("description")) || null,
    features: lines(formData.get("features")),
    devices: lines(formData.get("devices")),
    media: parseMediaInput(formData.get("media")),
    warranty: str(formData.get("warranty")) || null,
    // Blank = keep the current position (or go last when creating).
    sort_order: str(formData.get("sort_order")) === "" ? null : toInt(formData.get("sort_order")),
    is_active: formData.get("is_active") === "on",
  };

  const res = id
    ? await adminApi(`/api/admin/add-ons/${id}`, { method: "PATCH", json })
    : await adminApi("/api/admin/add-ons", { method: "POST", json });
  guard(res.status);

  if (!res.ok) {
    const message = await res
      .json()
      .then((b) => b?.message ?? "Could not save the add-on.")
      .catch(() => "Could not save the add-on.");
    redirect(`/admin/add-ons?error=${encodeURIComponent(message)}`);
  }

  refresh();
  redirect(`/admin/add-ons?saved=${id ? "Add-on+updated" : "Add-on+created"}`);
}

export async function deleteAddOn(id: number): Promise<{ ok: boolean; message?: string }> {
  const res = await adminApi(`/api/admin/add-ons/${id}`, { method: "DELETE" });
  guard(res.status);
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    return { ok: false, message: body?.message ?? `Could not delete the add-on (${res.status}).` };
  }
  refresh();
  return { ok: true, message: body?.message };
}
