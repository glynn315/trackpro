import { API_BASE } from "@/lib/api-base";

const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";

export type InquiryResult = { ok: true } | { ok: false; message: string };

export async function submitInquiry(data: FormData, subject: string): Promise<InquiryResult> {
  data.set("subject", subject);
  if (WEB3FORMS_KEY) {
    data.set("access_key", WEB3FORMS_KEY);
    data.set("from_name", "TrackPro Website");
  }

  try {
    const res = await fetch(WEB3FORMS_KEY ? "https://api.web3forms.com/submit" : API_BASE + "/api/inquiries", {
      method: "POST",
      headers: { Accept: "application/json" },
      body: data,
    });
    const json = await res.json().catch(() => ({}));
    if (res.ok && json.success) return { ok: true };
    const fieldError = json.errors && Object.values(json.errors).flat()[0];
    return { ok: false, message: fieldError || json.message || "Could not send your message. Please try again." };
  } catch {
    return { ok: false, message: "Could not connect. Please try again or contact TrackPro directly." };
  }
}
