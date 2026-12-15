import Link from "next/link";
import { ArrowRight, Droplets, Leaf, ShieldCheck, Sparkles } from "lucide-react";
import { HomeCollection } from "@/components/HomeCollection";
import {
  EditorialReveal,
  ParallaxEditorialImage,
} from "@/components/MotionPrimitives";

const RITUAL_STEPS = [
  {
    step: "01",
    name: "Prepare with Dew",
    product: "Essence Botanique du Matin",
    slug: "essence-botanique-matin",
    note: "Press cool fermented birch sap onto freshly cleansed skin so active serums drink in evenly.",
  },
  {
    step: "02",
    name: "Illuminate & Calm",
    product: "Sérum Éclat Cellulaire",
    slug: "serum-eclat-cellulaire",
    note: "Two drops of bio-fermented niacinamide and Damask rose hydrosol quiet surface redness.",
  },
  {
    step: "03",
    name: "Seal in Cashmere",
    product: "Crème Velours Barrière",
    slug: "creme-velours-barriere",
    note: "Five skin-identical ceramides wrap the barrier in a breathable, soft-focus satin veil.",
  },
];

const CRAFT_PILLARS = [
  {
    icon: Leaf,
    title: "Grasse Botanicals",
    description:
      "Cold-distilled rose hydrosols and orange blossom harvested at dawn in small seasonal lots.",
  },
  {
    icon: Droplets,
    title: "Bio-Fermented Actives",
    description:
      "Slow fermentation refines molecular weight so potent niacinamide and ectoin never sting.",
  },
  {
    icon: ShieldCheck,
    title: "Barrier-First Philosophy",
    description:
      "Zero stripping alcohols, zero synthetic fragrance, and zero silicones that mask rather than mend.",
  },
  {
    icon: Sparkles,
    title: "Refillable Glassware",
    description:
      "Heavyweight frosted glass and brushed bronze closures built to live permanently on your vanity.",
  },
];

export default function HomePage() {
  return (
    <div className="overflow-hidden">
      {/* 1. HAUTE-COUTURE EDITORIAL HERO */}
      <section className="relative border-b border-hairline bg-alabaster">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-12 lg:gap-14 lg:px-12 lg:py-24">
          <div className="lg:col-span-6">
            <EditorialReveal>
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-terracotta">
                Maison Galderi · Paris &amp; Grasse
              </p>
              <h1 className="mt-5 font-serif text-5xl font-semibold leading-[1.04] tracking-tight text-ink sm:text-6xl lg:text-[4.25rem]">
                Quiet Alchemy for{" "}
                <span className="galderi-gradient-text italic font-medium">
                  Luminous
                </span>{" "}
                Skin.
              </h1>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
                Formulated in small batches between Grasse and Paris, Galderi
                pairs cold-pressed botanicals with bio-fermented clinical
                actives—textures that melt like silk and restore calm, resilient
                radiance.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href="#collection"
                  className="galderi-gradient-bg inline-flex items-center gap-3 rounded-full px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-porcelain shadow-sm transition-opacity hover:opacity-95"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/products/coffret-rituel-maison"
                  className="inline-flex items-center gap-2 rounded-full border border-hairline bg-porcelain px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-ink transition-colors hover:border-terracotta/70 hover:text-espresso"
                >
                  <span>The Atelier Coffret</span>
                </Link>
              </div>
            </EditorialReveal>
          </div>

          <div className="lg:col-span-6">
            <EditorialReveal delay={0.12}>
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-hairline bg-porcelain shadow-[0_24px_64px_-24px_rgba(36,25,21,0.18)] lg:aspect-[5/4]">
                <ParallaxEditorialImage
                  src="/images/hero-atelier.jpg"
                  alt="Galderi haute-couture skincare bottles on warm travertine plinths in morning light"
                  className="h-full w-full"
                  priority
                  sizes="(max-width: 1024px) 100vw, 600px"
                />
              </div>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL COLLECTION WITH INTERACTIVE CATEGORY FILTERS */}
      <HomeCollection />

      {/* 3. TEXTURE & RITUAL HIGHLIGHT SECTION */}
      <section
        id="ritual"
        className="border-y border-hairline bg-porcelain py-24 lg:py-32"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-6">
            <EditorialReveal>
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-hairline bg-alabaster">
                <ParallaxEditorialImage
                  src="/images/ritual-texture.jpg"
                  alt="Silky ivory-rose cream emulsion and amber botanical serum droplets on travertine stone"
                  className="h-full w-full"
                  sizes="(max-width: 1024px) 100vw, 560px"
                />
              </div>
            </EditorialReveal>
          </div>

          <div className="lg:col-span-6">
            <EditorialReveal delay={0.1}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-terracotta">
                The Daily Gesture
              </p>
              <h2 className="mt-3 font-serif text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
                Three Unhurried Steps from Dawn to Rest
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted">
                We believe skincare should feel like a quiet pause rather than a
                ten-step chore. Every Galderi texture is calibrated to layer
                without pilling, leaving skin cushioned, calm, and unmistakably
                alive.
              </p>

              <div className="mt-10 divide-y divide-hairline border-y border-hairline">
                {RITUAL_STEPS.map((item) => (
                  <Link
                    key={item.step}
                    href={`/products/${item.slug}`}
                    className="group flex items-start gap-5 py-5 transition-colors hover:bg-alabaster/60"
                  >
                    <span className="font-serif text-2xl font-semibold text-terracotta">
                      {item.step}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-serif text-xl font-semibold text-ink group-hover:text-espresso">
                          {item.name}
                        </h3>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted group-hover:text-espresso">
                          {item.product} →
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {item.note}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* 4. MAISON PROVENANCE & CRAFT PILLARS */}
      <section id="maison" className="mx-auto max-w-7xl px-6 py-24 lg:px-12 lg:py-32">
        <EditorialReveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-terracotta">
              The Atelier Standard
            </p>
            <h2 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
              Restraint, Provenance, and Tactile Proof
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Each batch is numbered, dermatologically tested on sensitive skin,
              and poured into UV-shielded glass vessels designed to age with grace.
            </p>
          </div>
        </EditorialReveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CRAFT_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <EditorialReveal key={pillar.title} delay={idx * 0.06}>
                <div className="flex h-full flex-col rounded-2xl border border-hairline bg-porcelain p-7">
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-alabaster text-espresso">
                    <Icon className="h-5 w-5" strokeWidth={1.4} />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {pillar.description}
                  </p>
                </div>
              </EditorialReveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}
