"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { adminApi } from "@/lib/admin/api";
import { testimonials } from "@/lib/site";

export async function saveReviewPhoto(review: string, image: string | null): Promise<boolean> {
  if (!testimonials.some((entry) => entry.id === review)) return false;
  const response = await adminApi("/api/admin/review-photos/" + review, { method: "PUT", json: { image } });
  if (response.status === 401 || response.status === 403) redirect("/admin/login");
  if (!response.ok) return false;
  revalidatePath("/");
  return true;
}
