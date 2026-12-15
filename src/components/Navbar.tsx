"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, ShoppingBag, X } from "lucide-react";
import { GalderiLogo } from "@/components/GalderiLogo";
import { useBag } from "@/context/BagContext";

const NAV_LINKS = [
  { label: "Formulations", href: "/#collection" },
  { label: "The Ritual", href: "/#ritual" },
  { label: "Atelier", href: "/#maison" },
];

export function Navbar() {
  const { totalItems, openBag } = useBag();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-500 ${
          scrolled
            ? "border-b border-hairline bg-alabaster/90 backdrop-blur-md"
            : "border-b border-transparent bg-alabaster/70 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-12">
          {/* Left Navigation (Desktop) */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-8 md:flex"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/80 transition-colors hover:text-espresso"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="rounded-full p-2 text-ink transition-colors hover:bg-hairline/50 md:hidden"
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" strokeWidth={1.5} />
          </button>

          {/* Center Wordmark */}
          <Link
            href="/"
            className="transition-opacity hover:opacity-85"
            aria-label="Galderi Home"
          >
            <GalderiLogo className="h-8 w-auto sm:h-9" variant="gradient" />
          </Link>

          {/* Right Actions */}
          <div className="flex items-center gap-6">
            <Link
              href="/shipping-returns"
              className="hidden text-xs font-semibold uppercase tracking-[0.18em] text-ink/80 transition-colors hover:text-espresso md:inline-block"
            >
              Client Care
            </Link>
            <button
              type="button"
              onClick={openBag}
              className="group inline-flex items-center gap-2.5 rounded-full border border-hairline bg-porcelain px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-ink transition-all hover:border-terracotta/60 hover:shadow-sm"
              aria-label={`Open shopping bag (${totalItems} items)`}
            >
              <ShoppingBag
                className="h-3.5 w-3.5 text-espresso transition-transform duration-300 group-hover:-translate-y-0.5"
                strokeWidth={1.6}
              />
              <span>Bag</span>
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-alabaster px-1.5 text-[11px] font-semibold tabular-nums text-espresso">
                {totalItems}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-ink/35 backdrop-blur-xs md:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.nav
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              aria-label="Mobile Navigation"
              className="flex h-full w-80 flex-col justify-between bg-alabaster p-8 shadow-2xl"
            >
              <div>
                <div className="mb-12 flex items-center justify-between">
                  <GalderiLogo className="h-7 w-auto" variant="gradient" />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-full p-2 text-muted hover:text-ink"
                    aria-label="Close navigation menu"
                  >
                    <X className="h-5 w-5" strokeWidth={1.5} />
                  </button>
                </div>
                <ul className="space-y-6">
                  {NAV_LINKS.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="block font-serif text-2xl font-medium text-ink transition-colors hover:text-espresso"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      href="/shipping-returns"
                      onClick={() => setMobileOpen(false)}
                      className="block font-serif text-2xl font-medium text-ink transition-colors hover:text-espresso"
                    >
                      Client Care
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="border-t border-hairline pt-6 text-xs leading-relaxed text-muted">
                Maison Galderi · Paris &amp; Grasse
                <br />
                concierge@galderi.com
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
