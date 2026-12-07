import { LegalPage, legalMetadata } from "@/components/legal/LegalPage";
import { returnAndRefundPolicy } from "@/lib/legal";

export const metadata = legalMetadata(returnAndRefundPolicy);

export default function Page() {
  return <LegalPage doc={returnAndRefundPolicy} />;
}
