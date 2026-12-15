"use client";

import { useState } from "react";
import Link from "next/link";
import { GalderiLogo } from "@/components/GalderiLogo";
import { PRODUCTS } from "@/data/products";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="border-t border-hairline bg-ink text-alabaster">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12">
          {/* Brand & Newsletter Column */}
          <div className="lg:col-span-5">
            <Link href="/" aria-label="Galderi Home" className="inline-block">
              <GalderiLogo className="h-9 w-auto" variant="gradient" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-alabaster/75">
              Small-batch botanical skincare formulated between Grasse and Paris.
              Quietly potent textures crafted for daily skin resilience.
            </p>

            <div className="mt-8 max-w-sm">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-coral">
                The Atelier Dispatch
              </p>
              {subscribed ? (
                <p className="rounded-lg border border-alabaster/15 bg-alabaster/5 px-4 py-3 text-xs leading-relaxed text-alabaster/90">
                  Thank you. You are on the private list for seasonal batch
                  releases and atelier notes.
                </p>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <label htmlFor="footer-newsletter" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-newsletter"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 rounded-full border border-alabaster/20 bg-alabaster/5 px-4 py-2.5 text-xs text-alabaster placeholder:text-alabaster/45 focus:border-coral focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="galderi-gradient-bg rounded-full px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-porcelain transition-opacity hover:opacity-90"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-alabaster/55">
                Formulations
              </h3>
              <ul className="space-y-3 text-sm text-alabaster/80">
                {PRODUCTS.slice(0, 5).map((product) => (
                  <li key={product.slug}>
                    <Link
                      href={`/products/${product.slug}`}
                      className="transition-colors hover:text-coral"
                    >
                      {product.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-alabaster/55">
                The Maison
              </h3>
              <ul className="space-y-3 text-sm text-alabaster/80">
                <li>
                  <Link href="/#collection" className="transition-colors hover:text-coral">
                    All Formulations
                  </Link>
                </li>
                <li>
                  <Link href="/#ritual" className="transition-colors hover:text-coral">
                    Daily Ritual
                  </Link>
                </li>
                <li>
                  <Link href="/#maison" className="transition-colors hover:text-coral">
                    Craft &amp; Provenance
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products/coffret-rituel-maison"
                    className="transition-colors hover:text-coral"
                  >
                    Le Coffret Rituel
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-alabaster/55">
                Legal &amp; Care
              </h3>
              <ul className="space-y-3 text-sm text-alabaster/80">
                <li>
                  <Link
                    href="/shipping-returns"
                    className="transition-colors hover:text-coral"
                  >
                    Shipping &amp; Returns
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="transition-colors hover:text-coral">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="transition-colors hover:text-coral">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/disclaimer" className="transition-colors hover:text-coral">
                    Skincare &amp; Cookie Notice
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-alabaster/12 pt-8 text-xs text-alabaster/55 sm:flex-row sm:items-center">
          <p>© 2026 Maison Galderi. All rights reserved.</p>
          <p className="tracking-wide">
            Grasse · Paris · Dermatologically Tested · Cruelty-Free
          </p>
        </div>
      </div>
    </footer>
  );
}
