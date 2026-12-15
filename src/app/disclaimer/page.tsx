import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Skincare Disclaimer, Accessibility & Cookies",
  description:
    "Cosmetic formulation guidance, patch-test recommendations, digital accessibility commitment, and cookie disclosure for Maison Galderi.",
  alternates: { canonical: `${SITE_CONFIG.url}/disclaimer` },
};

export default function DisclaimerPage() {
  return (
    <LegalPageLayout
      eyebrow="Transparency & Care"
      title="Skincare, Accessibility & Cookie Notice"
      lastUpdated="December 2026"
      intro="We believe true luxury includes complete transparency around what goes onto your skin, how our digital boutique operates, and our commitment to welcoming every visitor."
      sections={[
        {
          heading: "1. Skincare & Cosmetic Disclaimer",
          body: [
            "Galderi formulations are cosmetic skincare products designed to nourish, hydrate, and support the visible appearance of the skin barrier. They are not intended to diagnose, treat, cure, or prevent any medical skin disease.",
            "While all formulas are dermatologically tested and free from synthetic fragrance, we recommend performing a 24-hour patch test on the inner forearm before introducing any new active botanical or bio-fermented formula—especially if you are pregnant, nursing, or under dermatological care.",
          ],
        },
        {
          heading: "2. Essential Cookies & Local Storage",
          body: [
            "We keep tracking to a minimum. Essential browser storage is used solely to remember the vessels in your shopping bag between visits. We do not deploy invasive third-party advertising trackers.",
          ],
        },
        {
          heading: "3. Digital Accessibility",
          body: [
            "Maison Galderi is committed to ensuring our digital boutique is accessible to all guests, guided by WCAG 2.1 AA standards—including high-contrast espresso-on-alabaster typography, keyboard-navigable drawers, and descriptive alt text on all studio imagery.",
            "If you encounter any barrier while browsing, please contact concierge@galderi.com and our team will assist you directly.",
          ],
        },
      ]}
    />
  );
}
