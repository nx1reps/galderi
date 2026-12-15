"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Bookmark, ChevronRight, Minus, Plus } from "lucide-react";
import { Product } from "@/data/products";
import { useBag } from "@/context/BagContext";
import { SITE_CONFIG, formatPrice } from "@/lib/site";
import { ShareProductButton } from "@/components/ShareProductButton";
import { ProductCard } from "@/components/ProductCard";

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const { addItem, savedSlugs, toggleSaved } = useBag();
  const [selectedSizeIdx, setSelectedSizeIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState<"primary" | "secondary">(
    "primary"
  );
  const [inciOpen, setInciOpen] = useState(false);

  const activeSize = product.sizes[selectedSizeIdx] ?? product.sizes[0];
  const currentSrc =
    activeImage === "primary"
      ? product.images.primary
      : product.images.secondary;
  const isSaved = savedSlugs.includes(product.slug);

  return (
    <div className="mx-auto max-w-[1440px] px-6 py-10 lg:px-12 lg:py-16">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-10 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted"
      >
        <Link href="/" className="transition-colors hover:text-ink">
          Maison
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href="/#skincare" className="transition-colors hover:text-ink">
          {product.category}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-ink">{product.name}</span>
      </nav>

      {/* Main Product Grid */}
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left: Studio Gallery */}
        <div className="lg:col-span-6">
          <div className="relative aspect-[3/4] w-full overflow-hidden bg-stone">
            <Image
              src={currentSrc}
              alt={product.images.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 600px"
              className="object-cover"
            />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => setActiveImage("primary")}
              className={`relative aspect-[4/3] overflow-hidden border transition-opacity ${
                activeImage === "primary"
                  ? "border-ink opacity-100"
                  : "border-hairline opacity-65 hover:opacity-100"
              }`}
              aria-label="View studio vessel"
            >
              <Image
                src={product.images.primary}
                alt={`${product.name} studio vessel`}
                fill
                sizes="280px"
                className="object-cover"
              />
            </button>
            <button
              type="button"
              onClick={() => setActiveImage("secondary")}
              className={`relative aspect-[4/3] overflow-hidden border transition-opacity ${
                activeImage === "secondary"
                  ? "border-ink opacity-100"
                  : "border-hairline opacity-65 hover:opacity-100"
              }`}
              aria-label="View editorial texture"
            >
              <Image
                src={product.images.secondary}
                alt={`${product.name} editorial texture`}
                fill
                sizes="280px"
                className="object-cover"
              />
            </button>
          </div>
        </div>

        {/* Right: Formulation Details */}
        <div className="lg:col-span-6">
          <div className="flex items-center justify-between border-b border-hairline pb-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-terracotta">
              {product.category} / {product.concern}
            </p>
            <button
              type="button"
              onClick={() => toggleSaved(product.slug, product.name)}
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink"
              aria-label={isSaved ? "Remove from saved" : "Save formulation"}
            >
              <Bookmark
                className="h-3.5 w-3.5"
                strokeWidth={1.5}
                fill={isSaved ? "currentColor" : "none"}
              />
              <span>{isSaved ? "Saved" : "Save"}</span>
            </button>
          </div>

          <h1 className="mt-6 font-serif text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-2 text-sm font-medium text-muted">
            {product.subtitle}
          </p>

          <div className="mt-6 flex items-baseline gap-4">
            <span className="font-serif text-3xl font-bold tabular-nums text-ink">
              {formatPrice(activeSize.price)}
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
              {activeSize.volume} / {activeSize.sku}
            </span>
          </div>

          <p className="mt-6 text-sm leading-relaxed text-ink/85 sm:text-base">
            {product.editorialStory}
          </p>

          {/* Texture & Aromatic Notes */}
          <div className="mt-7 grid gap-px border border-hairline bg-hairline sm:grid-cols-2">
            <div className="bg-porcelain p-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-terracotta">
                Texture
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-ink/85">
                {product.textureNote}
              </p>
            </div>
            <div className="bg-porcelain p-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-terracotta">
                Aromatic Profile
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-ink/85">
                {product.scentProfile}
              </p>
            </div>
          </div>

          {/* Size Selection */}
          <div className="mt-8">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
              Format
            </p>
            <div className="flex flex-wrap gap-3">
              {product.sizes.map((size, idx) => {
                const selected = idx === selectedSizeIdx;
                return (
                  <button
                    key={size.sku}
                    type="button"
                    onClick={() => setSelectedSizeIdx(idx)}
                    className={`border px-5 py-3 text-xs font-semibold transition-colors ${
                      selected
                        ? "border-ink bg-ink text-porcelain"
                        : "border-hairline bg-porcelain text-ink hover:border-ink"
                    }`}
                  >
                    {size.label} ({size.volume}) {formatPrice(size.price)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity + Add to Bag + Share */}
          <div className="mt-8 flex flex-wrap items-stretch gap-3">
            <div className="inline-flex items-center border border-hairline bg-porcelain">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-3.5 py-4 text-muted transition-colors hover:bg-alabaster hover:text-ink"
                aria-label="Decrease quantity"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-9 text-center text-sm font-semibold tabular-nums text-ink">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="px-3.5 py-4 text-muted transition-colors hover:bg-alabaster hover:text-ink"
                aria-label="Increase quantity"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => addItem(product, activeSize, quantity)}
              className="flex-1 bg-ink px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-porcelain transition-colors hover:bg-espresso"
            >
              Add to Bag ({formatPrice(activeSize.price * quantity)})
            </button>

            <ShareProductButton
              slug={product.slug}
              name={product.name}
              subtitle={product.subtitle}
            />
          </div>

          <p className="mt-4 text-xs text-muted">
            {SITE_CONFIG.complimentaryShippingLabel}. Two botanical vial samples
            included with every order.
          </p>

          {/* Editorial Specifications */}
          <div className="mt-12 divide-y divide-hairline border-y border-hairline">
            <div className="py-7">
              <h2 className="font-serif text-2xl font-bold text-ink">
                Skin Benefits
              </h2>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink/85">
                {product.skinBenefits.map((benefit) => (
                  <li key={benefit}>{benefit}</li>
                ))}
              </ul>
            </div>

            <div className="py-7">
              <h2 className="font-serif text-2xl font-bold text-ink">
                Application Ritual
              </h2>
              <ol className="mt-3 space-y-2.5">
                {product.usageRitual.map((step, i) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 text-sm leading-relaxed text-ink/85"
                  >
                    <span className="font-serif text-base font-bold text-terracotta">
                      0{i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="py-7">
              <h2 className="font-serif text-2xl font-bold text-ink">
                Key Botanical &amp; Clinical Notes
              </h2>
              <div className="mt-4 divide-y divide-hairline border border-hairline bg-porcelain">
                {product.keyIngredients.map((ing) => (
                  <div key={ing.name} className="p-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-sm font-semibold text-ink">
                        {ing.name}
                      </h3>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-terracotta">
                        {ing.origin}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {ing.role}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="py-5">
              <button
                type="button"
                onClick={() => setInciOpen((prev) => !prev)}
                aria-expanded={inciOpen}
                className="flex w-full items-center justify-between text-left text-[11px] font-semibold uppercase tracking-[0.18em] text-ink"
              >
                <span>Full INCI Ingredient Disclosure</span>
                <span className="text-base font-normal text-muted">
                  {inciOpen ? "−" : "+"}
                </span>
              </button>
              {inciOpen && (
                <p className="mt-3 text-xs leading-relaxed text-muted">
                  {product.fullIngredientsList}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Companion Formulations */}
      <section className="mt-24 border-t border-hairline pt-16">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-terracotta">
              Complete the Ritual
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-ink sm:text-4xl">
              Companion Formulations
            </h2>
          </div>
          <Link
            href="/#skincare"
            className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink underline underline-offset-4 hover:text-terracotta"
          >
            View All
          </Link>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {relatedProducts.map((rel) => (
            <ProductCard key={rel.id} product={rel} />
          ))}
        </div>
      </section>
    </div>
  );
}
