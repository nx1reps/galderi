import Image from "next/image";
import Link from "next/link";
import { HomeCollection } from "@/components/HomeCollection";
import { LookbookPairings } from "@/components/LookbookPairings";
import { EditorialReveal } from "@/components/MotionPrimitives";

const RITUAL_CHAPTERS = [
  {
    step: "01",
    title: "Prepare with Dew",
    product: "Essence Botanique du Matin",
    slug: "essence-botanique-matin",
    description:
      "Press cool fermented birch sap and orange blossom distillate onto freshly cleansed skin so active serums absorb evenly.",
  },
  {
    step: "02",
    title: "Restore Clarity",
    product: "Sérum Éclat Cellulaire",
    slug: "serum-eclat-cellulaire",
    description:
      "Two drops of bio-fermented niacinamide and Damask rose hydrosol quiet surface redness and refine texture.",
  },
  {
    step: "03",
    title: "Seal in Cashmere",
    product: "Crème Velours Barrière",
    slug: "creme-velours-barriere",
    description:
      "Five biomimetic ceramides wrap the skin barrier in a breathable, soft-focus satin veil.",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* 1. FULL-BLEED EDITORIAL HERO */}
      <section className="relative flex min-h-[78vh] w-full items-end overflow-hidden bg-ink lg:min-h-[85vh]">
        <Image
          src="/images/hero-atelier.jpg"
          alt="Galderi haute-couture skincare vessels arranged on warm travertine stone plinths"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/25 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-16 pt-32 lg:px-12 lg:pb-24">
          <EditorialReveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-alabaster/80">
              Maison Galderi Paris
            </p>
            <h1 className="mt-4 max-w-2xl font-serif text-5xl font-bold leading-[1.02] tracking-tight text-porcelain sm:text-6xl lg:text-7xl">
              Quiet Alchemy for Luminous Skin
            </h1>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-alabaster/85 sm:text-base">
              Small-batch botanical formulations crafted between Grasse and
              Paris. Tactile textures calibrated for barrier strength and
              unhurried radiance.
            </p>
            <div className="mt-8">
              <Link
                href="#skincare"
                className="inline-block border border-porcelain bg-porcelain px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-ink transition-colors hover:bg-transparent hover:text-porcelain"
              >
                Discover the Collection
              </Link>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* 2. ASYMMETRIC LOOKBOOK & PRODUCT PAIRING */}
      <LookbookPairings />

      {/* 3. MAISON CATALOG GRID WITH HAIRLINE CATEGORY FILTERS */}
      <HomeCollection />

      {/* 4. FULL-BLEED CAMPAIGN CHAPTER BANNER */}
      <section
        id="rituals"
        className="relative flex min-h-[64vh] w-full items-center overflow-hidden border-y border-hairline bg-ink"
      >
        <Image
          src="/images/product-ritual-coffret.jpg"
          alt="Le Coffret Rituel de la Maison three-piece skincare wardrobe"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-80"
        />
        <div className="absolute inset-0 bg-ink/50" />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 py-24 lg:px-12">
          <EditorialReveal>
            <div className="max-w-xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-coral">
                The Atelier Wardrobe
              </p>
              <h2 className="mt-3 font-serif text-4xl font-bold leading-tight text-porcelain sm:text-5xl">
                Le Coffret Rituel de la Maison
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-alabaster/85 sm:text-base">
                Our three full-size signature vessels housed in an architectural
                ivory linen keepsake box with a brushed bronze dosing spatula.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/products/coffret-rituel-maison"
                  className="border border-porcelain bg-porcelain px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink transition-colors hover:bg-transparent hover:text-porcelain"
                >
                  Explore the Coffret
                </Link>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* 5. THE MAISON & DAILY RITUAL EDITORIAL CHAPTER */}
      <section
        id="maison"
        className="mx-auto max-w-[1440px] px-6 py-24 lg:px-12 lg:py-32"
      >
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5" id="journal">
            <EditorialReveal>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-terracotta">
                Atelier Journal
              </p>
              <h2 className="mt-3 font-serif text-4xl font-bold leading-tight text-ink sm:text-5xl">
                Three Gestures from Dawn to Rest
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
                Between Grasse and Paris, our chemists work with slow
                fermentation and cold-pressed botanicals rather than harsh
                stripping agents. Every formula is dermatologically tested on
                sensitive skin and poured into UV-shielded glass.
              </p>
            </EditorialReveal>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-hairline border-y border-hairline">
              {RITUAL_CHAPTERS.map((chapter) => (
                <Link
                  key={chapter.step}
                  href={`/products/${chapter.slug}`}
                  className="group grid gap-4 py-7 transition-colors hover:bg-porcelain sm:grid-cols-12 sm:items-baseline sm:px-4"
                >
                  <span className="font-serif text-2xl font-bold text-terracotta sm:col-span-2">
                    {chapter.step}
                  </span>
                  <div className="sm:col-span-6">
                    <h3 className="font-serif text-2xl font-bold text-ink group-hover:text-espresso">
                      {chapter.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {chapter.description}
                    </p>
                  </div>
                  <div className="sm:col-span-4 sm:text-right">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink underline underline-offset-4 group-hover:text-terracotta">
                      {chapter.product}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
