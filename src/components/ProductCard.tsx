"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Eye, Plus } from "lucide-react";
import { Product } from "@/data/products";
import { useBag } from "@/context/BagContext";
import { formatPrice } from "@/lib/site";
import { LUXURY_EASE } from "@/components/MotionPrimitives";

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { addItem } = useBag();
  const defaultSize = product.sizes[0];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.55, ease: LUXURY_EASE }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-hairline bg-porcelain transition-shadow duration-500 hover:shadow-[0_18px_48px_-20px_rgba(36,25,21,0.14)]"
    >
      {/* Studio Image Frame */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-alabaster">
        <Link href={`/products/${product.slug}`} className="block h-full w-full">
          <Image
            src={product.images.primary}
            alt={product.images.alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </Link>

        {product.badge && (
          <span className="pointer-events-none absolute left-4 top-4 rounded-full border border-hairline/80 bg-porcelain/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-espresso backdrop-blur-sm">
            {product.badge}
          </span>
        )}

        {/* Tactile Hover Actions */}
        <div className="absolute inset-x-4 bottom-4 flex items-center gap-2 opacity-100 transition-all duration-500 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
          <button
            type="button"
            onClick={() => addItem(product, defaultSize, 1)}
            className="galderi-gradient-bg flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-porcelain shadow-sm transition-opacity hover:opacity-95"
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={1.8} />
            <span>Add to Bag</span>
          </button>
          {onQuickView && (
            <button
              type="button"
              onClick={() => onQuickView(product)}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-hairline bg-porcelain/95 text-ink shadow-sm backdrop-blur-sm transition-colors hover:border-terracotta hover:text-espresso"
              aria-label={`Quick view ${product.name}`}
            >
              <Eye className="h-3.5 w-3.5" strokeWidth={1.6} />
            </button>
          )}
        </div>
      </div>

      {/* Editorial Card Body */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-terracotta">
            <span>{product.category}</span>
            <span className="text-muted">{product.defaultVolume}</span>
          </div>

          <Link href={`/products/${product.slug}`} className="mt-2 block">
            <h3 className="font-serif text-2xl font-semibold leading-snug text-ink transition-colors group-hover:text-espresso">
              {product.name}
            </h3>
          </Link>
          <p className="mt-1 text-xs font-medium text-muted">
            {product.subtitle}
          </p>
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-ink/75">
            {product.shortDescription}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-hairline/70 pt-4">
          <span className="text-sm font-semibold tabular-nums text-ink">
            {formatPrice(product.price)}
          </span>
          <Link
            href={`/products/${product.slug}`}
            className="text-[11px] font-semibold uppercase tracking-[0.16em] text-espresso transition-colors hover:text-ink"
          >
            View Ritual →
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
