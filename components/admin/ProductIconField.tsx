"use client";

import { useEffect, useRef, useState } from "react";
import { ImagePicker, type PickedImage } from "@/components/admin/ImagePicker";

export function ProductIconField({
  icon = null,
  iconUrl = null,
}: {
  icon?: string | null;
  iconUrl?: string | null;
}) {
  const [value, setValue] = useState<PickedImage>({ image: icon, image_url: iconUrl });
  const [uploading, setUploading] = useState(false);
  const field = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!uploading) return;
    const form = field.current?.form;
    const preventSubmit = (event: Event) => event.preventDefault();
    form?.addEventListener("submit", preventSubmit);
    return () => form?.removeEventListener("submit", preventSubmit);
  }, [uploading]);

  return (
    <fieldset className="min-w-0">
      <legend className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-gray-500">
        Product icon (optional)
      </legend>
      <div className="flex items-start gap-3">
        <input ref={field} type="hidden" name="icon" value={value.image ?? ""} />
        <ImagePicker value={value} onChange={setValue} onUploadingChange={setUploading} label="product icon" />
        <p aria-live="polite" className="pt-1 text-xs text-gray-500">
          {uploading ? "Uploading icon. Wait for the upload before saving." : "Upload a JPG, PNG, WebP, or GIF."}
        </p>
      </div>
    </fieldset>
  );
}
