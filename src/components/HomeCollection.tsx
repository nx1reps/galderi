"use client";

import { useMemo, useState } from "react";
import {
  PRODUCT_CATEGORIES,
  PRODUCTS,
  ProductCategory,
} from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

export function HomeCollection() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>("All");

  const filteredProducts = useMemo(() => {
    if (activeCategory === "All") return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="skincare"
      className="mx-auto max-w-[1440px] px-6 py-24 lg:px-12 lg:py-28"
    >
      <div className="flex flex-col justify-between gap-8 border-b border-hairline pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-terracotta">
            The Skincare Collection
          </p>
          <h2 className="mt-2 font-serif text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Small-Batch Formulations
          </h2>
        </div>

        {/* Hairline Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter formulations by category"
          className="flex flex-wrap gap-6"
        >
          {PRODUCT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`border-b-2 pb-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors ${
                  isActive
                    ? "border-ink text-ink"
                    : "border-transparent text-muted hover:text-ink"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Multi-Column Maison Catalog Grid */}
      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
