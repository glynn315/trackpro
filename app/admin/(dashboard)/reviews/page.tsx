import { PageHeader } from "@/components/admin/PageHeader";
import { adminGet } from "@/lib/admin/api";
import { testimonials } from "@/lib/site";
import type { PickedImage } from "@/components/admin/ImagePicker";
import { ReviewPhotoField } from "./ReviewPhotoField";

export default async function ReviewsPage() {
  const { data: photos } = await adminGet<{ data: Record<string, PickedImage> }>("/api/review-photos");
  return (
    <>
      <PageHeader title="Review photos" />
      <div className="grid max-w-5xl gap-4 p-5 lg:grid-cols-2 lg:p-8">
        {testimonials.map((review) => (
          <section key={review.id} className="flex items-start gap-4 rounded-xl border border-gray-200 bg-white p-5">
            <ReviewPhotoField review={review.id} initial={photos[review.id]} />
            <div>
              <h2 className="font-semibold">{review.author}</h2>
              <p className="mt-1 text-sm text-gray-600">{review.quote}</p>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
