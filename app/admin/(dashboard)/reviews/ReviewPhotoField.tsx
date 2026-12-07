"use client";

import { useState, useTransition } from "react";
import { ImagePicker, type PickedImage } from "@/components/admin/ImagePicker";
import { saveReviewPhoto } from "./actions";

export function ReviewPhotoField({ review, initial }: { review: string; initial?: PickedImage }) {
  const [photo, setPhoto] = useState(initial ?? { image: null, image_url: null });
  const [error, setError] = useState(false);
  const [pending, startTransition] = useTransition();

  function save(next: PickedImage) {
    setError(false);
    startTransition(async () => {
      if (await saveReviewPhoto(review, next.image)) setPhoto(next);
      else setError(true);
    });
  }

  return (
    <fieldset disabled={pending} className="shrink-0" aria-label="Review photo">
      <ImagePicker label="review photo" value={photo} onChange={save} />
      {pending && <p role="status" className="text-xs text-gray-500">Saving…</p>}
      {error && <p role="alert" className="max-w-24 text-xs text-red-600">Could not save photo.</p>}
    </fieldset>
  );
}
