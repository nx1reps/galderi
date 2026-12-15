"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { Product } from "@/data/products";
import { useBag } from "@/context/BagContext";
import { formatPrice } from "@/lib/site";
import { LUXURY_EASE } from "@/components/MotionPrimitives";

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

function QuickViewContent({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const { addItem } = useBag();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeSize = product.sizes[selectedIdx] ?? product.sizes[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 16, scale: 0.98 }}
      transition={{ duration: 0.45, ease: LUXURY_EASE }}
      className="relative z-10 grid w-full max-w-3xl overflow-hidden rounded-2xl border border-hairline bg-alabaster shadow-2xl md:grid-cols-12"
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 z-20 rounded-full bg-porcelain/90 p-2 text-muted transition-colors hover:text-ink"
        aria-label="Close quick view"
      >
        <X className="h-4 w-4" strokeWidth={1.5} />
      </button>

      <div className="relative aspect-[4/3] bg-porcelain md:col-span-6 md:aspect-auto md:min-h-[440px]">
        <Image
          src={product.images.primary}
          alt={product.images.alt}
          fill
          sizes="(max-width: 768px) 100vw, 380px"
          className="object-cover"
        />
      </div>

      <div className="flex flex-col justify-between p-7 sm:p-8 md:col-span-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta">
            {product.category} · {product.concern}
          </p>
          <h3 className="mt-2 font-serif text-3xl font-semibold leading-tight text-ink">
            {product.name}
          </h3>
          <p className="mt-1 text-sm text-muted">{product.subtitle}</p>
          <p className="mt-4 text-sm leading-relaxed text-ink/85">
            {product.shortDescription}
          </p>

          <div className="mt-5 rounded-xl border border-hairline bg-porcelain/70 p-3.5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
              Texture Note
            </p>
            <p className="mt-1 text-xs leading-relaxed text-ink/85">
              {product.textureNote}
            </p>
          </div>

          <div className="mt-5">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
              Format
            </p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size, idx) => (
                <button
                  key={size.sku}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    idx === selectedIdx
                      ? "border-espresso bg-ink text-alabaster"
                      : "border-hairline bg-porcelain text-ink hover:border-terracotta"
                  }`}
                >
                  {size.volume} · {formatPrice(size.price)}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-7 space-y-3">
          <button
            type="button"
            onClick={() => {
              addItem(product, activeSize, 1);
              onClose();
            }}
            className="galderi-gradient-bg w-full rounded-full py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-porcelain shadow-sm transition-opacity hover:opacity-95"
          >
            Add to Bag — {formatPrice(activeSize.price)}
          </button>
          <Link
            href={`/products/${product.slug}`}
            onClick={onClose}
            className="inline-flex w-full items-center justify-center gap-2 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-espresso transition-colors hover:text-ink"
          >
            <span>Explore Full Formulation</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (product) {
      window.addEventListener("keydown", onKey);
    }
    return () => window.removeEventListener("keydown", onKey);
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Quick view ${product.name}`}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
            onClick={onClose}
            className="fixed inset-0 bg-ink/40 backdrop-blur-[3px]"
          />

          <QuickViewContent
            key={product.id}
            product={product}
            onClose={onClose}
          />
        </div>
      )}
    </AnimatePresence>
  );
}
