import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Maison Galderi collects, safeguards, and respects your personal data and privacy preferences.",
  alternates: { canonical: `${SITE_CONFIG.url}/privacy` },
};

export default function PrivacyPage() {
  return (
    <LegalPageLayout
      eyebrow="Maison Galderi Legal"
      title="Privacy Policy"
      lastUpdated="December 2026"
      intro="Your privacy is treated with the same quiet discretion as our clientelier consultations. Maison Galderi collects only what is necessary to prepare, deliver, and support your skincare ritual."
      sections={[
        {
          heading: "1. Information We Collect",
          body: [
            "When you place an order, subscribe to The Atelier Dispatch, or contact our concierge, we collect the contact details you provide, such as your name, email address, shipping address, and gift note preferences.",
            "Your shopping bag selection is stored locally in your browser (localStorage) so your chosen vessels remain waiting for you if you step away.",
          ],
        },
        {
          heading: "2. How We Use Your Information",
          body: [
            "We use your information exclusively to fulfill orders, arrange courier delivery, send batch release invitations when you opt in, and respond to client care inquiries.",
            "Maison Galderi never sells, rents, or trades client lists or personal data with third-party data brokers.",
          ],
        },
        {
          heading: "3. Data Security & Retention",
          body: [
            "All traffic to galderi.com is encrypted via TLS/HTTPS. Payment processing, when enabled in production, is handled directly by PCI-DSS compliant partners; Galderi never stores full payment card numbers on its servers.",
          ],
        },
        {
          heading: "4. Your Rights",
          body: [
            "Depending on your jurisdiction (including GDPR in the EU and CCPA/CPRA in California), you may request access to, correction of, or deletion of your personal data at any time by emailing concierge@galderi.com.",
          ],
        },
      ]}
    />
  );
}
