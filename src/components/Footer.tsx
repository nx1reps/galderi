"use client";

import { useState } from "react";
import Link from "next/link";
import { GalderiLogo } from "@/components/GalderiLogo";
import { SITE_CONFIG } from "@/lib/site";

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
      <div className="mx-auto max-w-[1440px] px-6 py-20 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-4">
            <Link href="/" aria-label="Galderi Home" className="inline-block">
              <GalderiLogo className="h-9 w-auto" variant="gradient" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-alabaster/70">
              Small-batch botanical skincare formulated between Grasse and Paris.
              Tactile textures crafted for calm, resilient skin.
            </p>

            <div className="mt-8 max-w-sm">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-coral">
                Maison Dispatch
              </p>
              {subscribed ? (
                <p className="border border-alabaster/20 bg-alabaster/5 px-4 py-3 text-xs leading-relaxed text-alabaster/90">
                  Thank you. You are registered for seasonal batch releases and
                  atelier notes.
                </p>
              ) : (
                <form onSubmit={handleSubscribe} className="flex">
                  <label htmlFor="footer-newsletter" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-newsletter"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    className="flex-1 border border-alabaster/25 bg-transparent px-4 py-3 text-xs text-alabaster placeholder:text-alabaster/45 focus:border-coral focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="border border-l-0 border-alabaster/25 bg-alabaster px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink transition-colors hover:bg-coral hover:text-porcelain"
                  >
                    Sign Up
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* 4 Structured Footer Columns: Client Services, The Maison, Legal, Social */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-8">
            <div>
              <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-alabaster/50">
                Client Services
              </h3>
              <ul className="space-y-3 text-xs tracking-wide text-alabaster/80">
                <li>
                  <Link
                    href="/shipping-returns"
                    className="transition-colors hover:text-coral"
                  >
                    Shipping &amp; Returns
                  </Link>
                </li>
                <li>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="transition-colors hover:text-coral"
                  >
                    Contact Concierge
                  </a>
                </li>
                <li>
                  <Link
                    href="/products/coffret-rituel-maison"
                    className="transition-colors hover:text-coral"
                  >
                    Atelier Gifting
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-alabaster/50">
                The Maison
              </h3>
              <ul className="space-y-3 text-xs tracking-wide text-alabaster/80">
                <li>
                  <Link
                    href="/#new-arrivals"
                    className="transition-colors hover:text-coral"
                  >
                    New Arrivals
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#skincare"
                    className="transition-colors hover:text-coral"
                  >
                    Skincare
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#rituals"
                    className="transition-colors hover:text-coral"
                  >
                    Daily Rituals
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#maison"
                    className="transition-colors hover:text-coral"
                  >
                    Craft &amp; Provenance
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-alabaster/50">
                Legal
              </h3>
              <ul className="space-y-3 text-xs tracking-wide text-alabaster/80">
                <li>
                  <Link
                    href="/terms"
                    className="transition-colors hover:text-coral"
                  >
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy"
                    className="transition-colors hover:text-coral"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/skincare-disclaimer"
                    className="transition-colors hover:text-coral"
                  >
                    Skincare Disclaimer
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-alabaster/50">
                Social
              </h3>
              <ul className="space-y-3 text-xs tracking-wide text-alabaster/80">
                <li>
                  <a
                    href={SITE_CONFIG.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-coral"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <Link
                    href="/#journal"
                    className="transition-colors hover:text-coral"
                  >
                    Atelier Journal
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-alabaster/15 pt-8 text-[11px] uppercase tracking-[0.14em] text-alabaster/50 sm:flex-row sm:items-center">
          <p>© 2026 Maison Galderi. All rights reserved.</p>
          <p>Grasse, France</p>
        </div>
      </div>
    </footer>
  );
}
