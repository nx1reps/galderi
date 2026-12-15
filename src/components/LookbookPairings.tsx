"use client";

import Image from "next/image";
import Link from "next/link";
import { PRODUCTS } from "@/data/products";
import { useBag } from "@/context/BagContext";
import { formatPrice } from "@/lib/site";

export function LookbookPairings() {
  const { addItem } = useBag();
  const featuredPair = [PRODUCTS[0], PRODUCTS[1]];

  return (
    <section
      id="new-arrivals"
      className="border-b border-hairline bg-porcelain"
    >
      <div className="mx-auto grid max-w-[1440px] lg:grid-cols-12">
        {/* Left: Large Editorial Campaign Visual */}
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-stone lg:col-span-6 lg:aspect-auto lg:min-h-[680px]">
          <Image
            src="/images/ritual-texture.jpg"
            alt="Galderi whipped cashmere emulsion and amber botanical serum droplets on travertine stone"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        {/* Right: Curated Ritual Edit & Quick-Add */}
        <div className="flex flex-col justify-between px-6 py-14 sm:px-12 lg:col-span-6 lg:px-16 lg:py-20">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-terracotta">
              Autumn / Winter Edit
            </p>
            <h2 className="mt-3 font-serif text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
              The Morning Barrier Pairing
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
              Two foundational textures calibrated to layer seamlessly: our
              water-silk radiance serum followed by five skin-identical ceramides
              whipped into a breathable satin cream.
            </p>
          </div>

          <div className="mt-10 divide-y divide-hairline border-y border-hairline">
            {featuredPair.map((product) => (
              <div
                key={product.id}
                className="flex items-center gap-5 py-6"
              >
                <Link
                  href={`/products/${product.slug}`}
                  className="relative h-28 w-22 shrink-0 overflow-hidden bg-stone"
                >
                  <Image
                    src={product.images.primary}
                    alt={product.images.alt}
                    fill
                    sizes="88px"
                    className="object-cover"
                  />
                </Link>
                <div className="flex flex-1 flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                      {product.category}
                    </p>
                    <Link
                      href={`/products/${product.slug}`}
                      className="mt-1 block font-serif text-2xl font-bold text-ink hover:text-espresso"
                    >
                      {product.name}
                    </Link>
                    <p className="mt-0.5 text-xs text-muted">
                      {product.subtitle}
                    </p>
                    <p className="mt-2 text-sm font-bold tabular-nums text-ink">
                      {formatPrice(product.price)}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-col gap-2 sm:items-end">
                    <button
                      type="button"
                      onClick={() => addItem(product, product.sizes[0], 1)}
                      className="border border-ink bg-ink px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-porcelain transition-colors hover:bg-espresso"
                    >
                      Add to Bag
                    </button>
                    <Link
                      href={`/products/${product.slug}`}
                      className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted underline underline-offset-4 hover:text-ink"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
