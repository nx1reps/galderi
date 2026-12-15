import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Shipping & Returns Policy",
  description:
    "Complimentary express courier details, protective packaging standards, and our 30-day return policy at Maison Galderi.",
  alternates: { canonical: `${SITE_CONFIG.url}/shipping-returns` },
};

export default function ShippingReturnsPage() {
  return (
    <LegalPageLayout
      eyebrow="Client Care"
      title="Shipping & Returns"
      lastUpdated="December 2026"
      intro="Every Galderi parcel is hand-packed in temperature-buffered recyclable linen paper and dispatched with two complimentary botanical vial samples so you can test before breaking a seal."
      sections={[
        {
          heading: "1. Processing & Courier Dispatch",
          body: [
            "Orders placed Monday through Friday before 2:00 PM EST are prepared and dispatched within 24 hours. Express courier delivery typically arrives within 2 to 4 business days.",
            "Orders of $250 or more qualify automatically for Complimentary Express Courier delivery. Orders under $250 ship at a flat $20 courier rate.",
          ],
        },
        {
          heading: "2. 30-Day Atelier Return Privilege",
          body: [
            "If a formulation does not suit your skin, you may return unopened or gently sampled vessels within 30 days of delivery for a full refund to your original payment method.",
            "To initiate a complimentary return label, email concierge@galderi.com with your order reference number.",
          ],
        },
        {
          heading: "3. Damaged or Missing Vessels",
          body: [
            "Because our vessels are crafted from heavyweight frosted glass, we pack each piece in molded pulp cradles. In the rare event a bottle arrives compromised, please photograph the parcel within 48 hours of receipt and we will dispatch a replacement immediately.",
          ],
        },
      ]}
    />
  );
}
