import { API_BASE } from "@/lib/api-base";
import type { PickedImage } from "@/components/admin/ImagePicker";

export async function getReviewPhotos(): Promise<Record<string, PickedImage>> {
  try {
    const response = await fetch(API_BASE + "/api/review-photos", { next: { revalidate: 60 } });
    if (response.ok) return (await response.json()).data ?? {};
  } catch {
    // Reviews can still render when the photo service is unreachable.
  }
  return {};
}
