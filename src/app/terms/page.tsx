import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms and conditions governing purchases, intellectual property, and use of the Maison Galderi digital boutique.",
  alternates: { canonical: `${SITE_CONFIG.url}/terms` },
};

export default function TermsPage() {
  return (
    <LegalPageLayout
      eyebrow="Maison Galderi Legal"
      title="Terms of Service"
      lastUpdated="December 2026"
      intro="Welcome to Maison Galderi. By accessing our digital boutique or placing an order for our formulations, you agree to the terms outlined below, written with clarity and mutual respect."
      sections={[
        {
          heading: "1. Atelier Formulations & Availability",
          body: [
            "All Galderi skincare formulations are produced in small, numbered batches between Grasse and Paris. While we make every effort to keep signature vessels in stock, seasonal botanical harvests may occasionally limit quantities.",
            "We reserve the right to limit sales quantities per household or refuse orders that appear to be placed by unauthorized resellers.",
          ],
        },
        {
          heading: "2. Pricing & Currency",
          body: [
            "Prices are displayed in United States Dollars (USD) unless otherwise noted and exclude applicable state or local sales taxes, which are calculated prior to final order confirmation.",
            "Promotional privileges, including complimentary express courier delivery on orders over $250, apply automatically to qualifying subtotals.",
          ],
        },
        {
          heading: "3. Intellectual Property",
          body: [
            "The Galderi wordmark, custom typography, bottle designs, photography, and editorial copy are the exclusive intellectual property of Maison Galderi Paris LLC. No portion may be reproduced or used commercially without prior written consent.",
          ],
        },
        {
          heading: "4. Limitation of Liability",
          body: [
            "To the fullest extent permitted by law, Maison Galderi shall not be liable for any indirect, incidental, or consequential damages arising from the use of this website or any delay in courier transit beyond our reasonable control.",
          ],
        },
        {
          heading: "5. Governing Law & Contact",
          body: [
            "These Terms of Service are governed by applicable commercial law. For any inquiry regarding an order or these terms, please write to concierge@galderi.com.",
          ],
        },
      ]}
    />
  );
}
