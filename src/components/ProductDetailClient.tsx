"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight, Minus, Plus, Sparkles } from "lucide-react";
import { Product } from "@/data/products";
import { useBag } from "@/context/BagContext";
import { SITE_CONFIG, formatPrice } from "@/lib/site";
import { ShareProductButton } from "@/components/ShareProductButton";
import { ProductCard } from "@/components/ProductCard";
import { LUXURY_EASE } from "@/components/MotionPrimitives";

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const { addItem } = useBag();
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

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 lg:px-12 lg:py-16">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-10 flex items-center gap-2 text-xs font-medium text-muted"
      >
        <Link href="/" className="transition-colors hover:text-ink">
          Maison
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href="/#collection" className="transition-colors hover:text-ink">
          {product.category}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-ink">{product.name}</span>
      </nav>

      {/* Main Product Showcase */}
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left: High-Resolution Studio Gallery */}
        <div className="lg:col-span-6">
          <motion.div
            key={currentSrc}
            initial={{ opacity: 0.7 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, ease: LUXURY_EASE }}
            className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-hairline bg-porcelain"
          >
            <Image
              src={currentSrc}
              alt={product.images.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 560px"
              className="object-cover"
            />
            {product.badge && (
              <span className="absolute left-5 top-5 rounded-full border border-hairline bg-porcelain/90 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-espresso backdrop-blur-sm">
                {product.badge}
              </span>
            )}
          </motion.div>

          {/* Gallery Thumbnails */}
          <div className="mt-4 grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => setActiveImage("primary")}
              className={`relative aspect-[4/3] overflow-hidden rounded-xl border transition-all ${
                activeImage === "primary"
                  ? "border-espresso ring-1 ring-espresso/30"
                  : "border-hairline opacity-75 hover:opacity-100"
              }`}
              aria-label="View studio vessel"
            >
              <Image
                src={product.images.primary}
                alt={`${product.name} studio vessel`}
                fill
                sizes="260px"
                className="object-cover"
              />
            </button>
            <button
              type="button"
              onClick={() => setActiveImage("secondary")}
              className={`relative aspect-[4/3] overflow-hidden rounded-xl border transition-all ${
                activeImage === "secondary"
                  ? "border-espresso ring-1 ring-espresso/30"
                  : "border-hairline opacity-75 hover:opacity-100"
              }`}
              aria-label="View editorial texture"
            >
              <Image
                src={product.images.secondary}
                alt={`${product.name} editorial texture`}
                fill
                sizes="260px"
                className="object-cover"
              />
            </button>
          </div>
        </div>

        {/* Right: Formulation Details & Purchase Controls */}
        <div className="lg:col-span-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-terracotta">
            {product.category} · {product.concern}
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-2 text-base font-medium text-muted">
            {product.subtitle}
          </p>

          <div className="mt-6 flex items-baseline gap-4">
            <span className="font-serif text-3xl font-semibold tabular-nums text-ink">
              {formatPrice(activeSize.price)}
            </span>
            <span className="text-xs font-medium uppercase tracking-[0.14em] text-muted">
              {activeSize.volume} · SKU {activeSize.sku}
            </span>
          </div>

          <p className="mt-6 text-base leading-relaxed text-ink/85">
            {product.editorialStory}
          </p>

          {/* Texture & Scent Sensory Box */}
          <div className="mt-7 grid gap-4 rounded-2xl border border-hairline bg-porcelain p-5 sm:grid-cols-2">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-terracotta">
                On the Skin
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-ink/85">
                {product.textureNote}
              </p>
            </div>
            <div>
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
              Select Format
            </p>
            <div className="flex flex-wrap gap-3">
              {product.sizes.map((size, idx) => {
                const selected = idx === selectedSizeIdx;
                return (
                  <button
                    key={size.sku}
                    type="button"
                    onClick={() => setSelectedSizeIdx(idx)}
                    className={`rounded-full border px-5 py-2.5 text-xs font-semibold transition-all ${
                      selected
                        ? "border-espresso bg-ink text-alabaster shadow-sm"
                        : "border-hairline bg-porcelain text-ink hover:border-terracotta"
                    }`}
                  >
                    {size.label} ({size.volume}) — {formatPrice(size.price)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity + Add to Bag + Share */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center rounded-full border border-hairline bg-porcelain px-3 py-2">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="p-1.5 text-muted transition-colors hover:text-ink"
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
                className="p-1.5 text-muted transition-colors hover:text-ink"
                aria-label="Increase quantity"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => addItem(product, activeSize, quantity)}
              className="galderi-gradient-bg flex-1 rounded-full px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-porcelain shadow-sm transition-opacity hover:opacity-95"
            >
              Add to Bag — {formatPrice(activeSize.price * quantity)}
            </button>

            <ShareProductButton
              slug={product.slug}
              name={product.name}
              subtitle={product.subtitle}
            />
          </div>

          <p className="mt-4 text-xs text-muted">
            {SITE_CONFIG.complimentaryShippingLabel}. Includes two complimentary
            botanical vial samples.
          </p>

          {/* Benefits, Usage Ritual & Key Ingredients */}
          <div className="mt-12 space-y-8 border-t border-hairline pt-8">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-ink">
                Skin Benefits
              </h2>
              <ul className="mt-3 space-y-2.5">
                {product.skinBenefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/85"
                  >
                    <Sparkles
                      className="mt-1 h-3.5 w-3.5 shrink-0 text-terracotta"
                      strokeWidth={1.6}
                    />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-ink">
                The Application Ritual
              </h2>
              <ol className="mt-3 space-y-2.5">
                {product.usageRitual.map((step, i) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 text-sm leading-relaxed text-ink/85"
                  >
                    <span className="font-serif text-base font-semibold text-terracotta">
                      0{i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-ink">
                Key Botanical &amp; Clinical Notes
              </h2>
              <div className="mt-4 grid gap-3">
                {product.keyIngredients.map((ing) => (
                  <div
                    key={ing.name}
                    className="rounded-xl border border-hairline bg-porcelain p-4"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-sm font-semibold text-ink">
                        {ing.name}
                      </h3>
                      <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-terracotta">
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

            {/* Full INCI Accordion */}
            <div className="border-t border-hairline pt-5">
              <button
                type="button"
                onClick={() => setInciOpen((prev) => !prev)}
                aria-expanded={inciOpen}
                className="flex w-full items-center justify-between text-left text-xs font-semibold uppercase tracking-[0.18em] text-ink"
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

      {/* Related Formulations */}
      <section className="mt-24 border-t border-hairline pt-16">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-terracotta">
              Complete the Ritual
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl">
              Companion Formulations
            </h2>
          </div>
          <Link
            href="/#collection"
            className="text-xs font-semibold uppercase tracking-[0.16em] text-espresso hover:text-ink"
          >
            View All →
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
