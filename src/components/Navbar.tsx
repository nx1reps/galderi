"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Bookmark, Menu, Search, ShoppingBag, X } from "lucide-react";
import { GalderiLogo } from "@/components/GalderiLogo";
import { useBag } from "@/context/BagContext";
import { PRODUCTS } from "@/data/products";
import { SITE_CONFIG, formatPrice } from "@/lib/site";

const NAV_LINKS = [
  { label: "New", href: "/#new-arrivals" },
  { label: "Skincare", href: "/#skincare" },
  { label: "Rituals", href: "/#rituals" },
  { label: "Maison", href: "/#maison" },
  { label: "Journal", href: "/#journal" },
];

const MAISON_EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

export function Navbar() {
  const { totalItems, savedSlugs, openBag, toggleSaved } = useBag();
  const [searchOpen, setSearchOpen] = useState(false);
  const [savedOpen, setSavedOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setSavedOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.concern.toLowerCase().includes(q)
    );
  }, [query]);

  const savedProducts = useMemo(
    () => PRODUCTS.filter((p) => savedSlugs.includes(p.slug)),
    [savedSlugs]
  );

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-porcelain">
        {/* Top Utility Bar */}
        <div className="border-b border-hairline bg-alabaster px-6 py-2 lg:px-12">
          <div className="mx-auto flex max-w-[1440px] items-center justify-between text-[11px] tracking-[0.12em] text-muted">
            <span className="uppercase">United States (USD)</span>
            <span className="hidden sm:inline">
              {SITE_CONFIG.complimentaryShippingLabel}
            </span>
            <Link
              href="/shipping-returns"
              className="uppercase underline-offset-4 transition-colors hover:text-ink hover:underline"
            >
              Client Services
            </Link>
          </div>
        </div>

        {/* Main Navigation Row */}
        <div className="border-b border-hairline bg-porcelain">
          <div className="mx-auto grid h-20 max-w-[1440px] grid-cols-3 items-center px-6 lg:px-12">
            {/* Left Navigation Links */}
            <nav
              aria-label="Primary"
              className="hidden items-center gap-7 lg:flex"
            >
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink transition-colors hover:text-terracotta"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <div className="flex items-center lg:hidden">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="p-2 -ml-2 text-ink"
                aria-label="Open navigation menu"
              >
                <Menu className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            {/* Center Galderi Wordmark */}
            <div className="flex justify-center">
              <Link
                href="/"
                className="transition-opacity hover:opacity-80"
                aria-label="Galderi Home"
              >
                <GalderiLogo className="h-8 w-auto sm:h-9" variant="gradient" />
              </Link>
            </div>

            {/* Right Utility Triggers: Search, Saved, Bag */}
            <div className="flex items-center justify-end gap-5 sm:gap-6">
              <button
                type="button"
                onClick={() => {
                  setSearchOpen((prev) => !prev);
                  setSavedOpen(false);
                }}
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:text-terracotta"
                aria-label="Search formulations"
                aria-expanded={searchOpen}
              >
                <Search className="h-4 w-4" strokeWidth={1.5} />
                <span className="hidden sm:inline">Search</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSavedOpen(true);
                  setSearchOpen(false);
                }}
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:text-terracotta"
                aria-label={`Saved items (${savedSlugs.length})`}
              >
                <Bookmark className="h-4 w-4" strokeWidth={1.5} />
                <span className="hidden sm:inline">
                  Saved ({savedSlugs.length})
                </span>
              </button>

              <button
                type="button"
                onClick={openBag}
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:text-terracotta"
                aria-label={`Open shopping bag (${totalItems} items)`}
              >
                <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
                <span>Bag ({totalItems})</span>
              </button>
            </div>
          </div>
        </div>

        {/* Slide-Down Search Panel */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: MAISON_EASE }}
              className="border-b border-hairline bg-porcelain px-6 py-8 lg:px-12"
            >
              <div className="mx-auto max-w-[1440px]">
                <div className="flex items-center gap-4 border-b border-ink pb-3">
                  <Search className="h-4 w-4 text-muted" strokeWidth={1.5} />
                  <input
                    type="search"
                    autoFocus
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search serums, barrier creams, sandalwood elixir..."
                    className="w-full bg-transparent text-sm text-ink placeholder:text-muted focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setSearchOpen(false)}
                    className="text-muted hover:text-ink"
                    aria-label="Close search"
                  >
                    <X className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                </div>

                <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {searchResults.map((product) => (
                    <Link
                      key={product.id}
                      href={`/products/${product.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className="group flex items-center gap-4 border border-hairline bg-alabaster p-3 transition-colors hover:border-ink"
                    >
                      <div className="relative h-16 w-14 shrink-0 bg-stone">
                        <Image
                          src={product.images.primary}
                          alt={product.name}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-serif text-base font-bold text-ink">
                          {product.name}
                        </p>
                        <p className="truncate text-xs text-muted">
                          {product.category}
                        </p>
                        <p className="mt-1 text-xs font-semibold tabular-nums text-ink">
                          {formatPrice(product.price)}
                        </p>
                      </div>
                    </Link>
                  ))}
                  {searchResults.length === 0 && (
                    <p className="col-span-full text-sm text-muted">
                      No formulations matched &ldquo;{query}&rdquo;.
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Saved / Account Drawer */}
      <AnimatePresence>
        {savedOpen && (
          <div
            className="fixed inset-0 z-50 flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-label="Saved Formulations"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: MAISON_EASE }}
              onClick={() => setSavedOpen(false)}
              className="fixed inset-0 bg-ink/35"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.32, ease: MAISON_EASE }}
              className="relative z-10 flex h-full w-full max-w-[400px] flex-col border-l border-hairline bg-porcelain text-ink"
            >
              <div className="flex items-center justify-between border-b border-hairline px-7 py-5">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-ink">
                    Saved Selection
                  </h2>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                    Client Wishlist
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSavedOpen(false)}
                  className="p-2 text-muted hover:text-ink"
                  aria-label="Close saved selection"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-7 py-6">
                {savedProducts.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center text-center">
                    <Bookmark
                      className="mb-4 h-7 w-7 text-muted/60"
                      strokeWidth={1.2}
                    />
                    <p className="font-serif text-xl font-bold text-ink">
                      No Saved Formulations
                    </p>
                    <p className="mt-2 max-w-xs text-sm text-muted">
                      Save any vessel while browsing to curate your personal
                      skincare ritual.
                    </p>
                  </div>
                ) : (
                  <ul className="divide-y divide-hairline">
                    {savedProducts.map((product) => (
                      <li
                        key={product.id}
                        className="flex gap-4 py-4 first:pt-0"
                      >
                        <Link
                          href={`/products/${product.slug}`}
                          onClick={() => setSavedOpen(false)}
                          className="relative h-20 w-16 shrink-0 bg-stone"
                        >
                          <Image
                            src={product.images.primary}
                            alt={product.name}
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </Link>
                        <div className="flex flex-1 flex-col justify-between">
                          <div>
                            <Link
                              href={`/products/${product.slug}`}
                              onClick={() => setSavedOpen(false)}
                              className="font-serif text-lg font-bold text-ink hover:text-espresso"
                            >
                              {product.name}
                            </Link>
                            <p className="text-xs text-muted">
                              {formatPrice(product.price)}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              toggleSaved(product.slug, product.name)
                            }
                            className="self-start text-[11px] font-semibold uppercase tracking-[0.14em] text-muted underline underline-offset-4 hover:text-ink"
                          >
                            Remove
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div
            className="fixed inset-0 z-50 flex lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: MAISON_EASE }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-ink/35"
            />
            <motion.nav
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.32, ease: MAISON_EASE }}
              className="relative z-10 flex h-full w-80 flex-col justify-between border-r border-hairline bg-porcelain p-8"
            >
              <div>
                <div className="mb-10 flex items-center justify-between border-b border-hairline pb-5">
                  <GalderiLogo className="h-7 w-auto" variant="gradient" />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    className="p-1 text-muted hover:text-ink"
                    aria-label="Close navigation menu"
                  >
                    <X className="h-5 w-5" strokeWidth={1.5} />
                  </button>
                </div>
                <ul className="space-y-5">
                  {NAV_LINKS.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="block font-serif text-2xl font-bold text-ink transition-colors hover:text-terracotta"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                  <li className="border-t border-hairline pt-5">
                    <Link
                      href="/shipping-returns"
                      onClick={() => setMobileOpen(false)}
                      className="block text-xs font-semibold uppercase tracking-[0.18em] text-muted hover:text-ink"
                    >
                      Client Services
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="border-t border-hairline pt-5 text-xs leading-relaxed text-muted">
                Maison Galderi Paris
                <br />
                {SITE_CONFIG.email}
              </div>
            </motion.nav>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
