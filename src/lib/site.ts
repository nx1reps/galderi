export const SITE_CONFIG = {
  name: "Galderi",
  legalName: "Maison Galderi Paris LLC",
  tagline: "Haute-Couture Botanical Skincare",
  description:
    "Formulated in small batches between Grasse and Paris, Galderi crafts tactile, bio-fermented skincare rituals designed to restore calm, luminosity, and quiet resilience to the skin.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://galderi.com").replace(/\/$/, ""),
  email: "concierge@galderi.com",
  instagram: "https://instagram.com/galderiparis",
  freeShippingThreshold: 250,
  complimentaryShippingLabel: "Complimentary Express Courier on orders over $250",
  currency: "USD",
} as const;

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: SITE_CONFIG.currency,
    maximumFractionDigits: 0,
  }).format(amount);
}
