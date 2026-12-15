"use client";

import Image from "next/image";
import Link from "next/link";
import { Bookmark } from "lucide-react";
import { Product } from "@/data/products";
import { useBag } from "@/context/BagContext";
import { formatPrice } from "@/lib/site";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem, savedSlugs, toggleSaved } = useBag();
  const defaultSize = product.sizes[0];
  const isSaved = savedSlugs.includes(product.slug);

  return (
    <article className="group flex flex-col bg-porcelain">
      {/* Studio Image Surface */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-stone">
        <Link href={`/products/${product.slug}`} className="block h-full w-full">
          <Image
            src={product.images.primary}
            alt={product.images.alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </Link>

        <button
          type="button"
          onClick={() => toggleSaved(product.slug, product.name)}
          aria-label={isSaved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
          className="absolute right-4 top-4 p-2 text-ink/70 transition-colors hover:text-ink"
        >
          <Bookmark
            className="h-4 w-4"
            strokeWidth={1.5}
            fill={isSaved ? "currentColor" : "none"}
          />
        </button>
      </div>

      {/* Product Typography & Actions */}
      <div className="flex flex-1 flex-col justify-between border-x border-b border-hairline p-6">
        <div>
          <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
            <span>{product.category}</span>
            <span>{product.defaultVolume}</span>
          </div>

          <Link href={`/products/${product.slug}`} className="mt-2 block">
            <h3 className="font-serif text-2xl font-bold leading-snug text-ink transition-colors group-hover:text-espresso">
              {product.name}
            </h3>
          </Link>
          <p className="mt-1 text-xs text-muted">{product.subtitle}</p>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-hairline pt-4">
          <span className="text-sm font-bold tabular-nums text-ink">
            {formatPrice(product.price)}
          </span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => addItem(product, defaultSize, 1)}
              className="border border-ink px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-ink hover:text-porcelain"
            >
              Add to Bag
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
