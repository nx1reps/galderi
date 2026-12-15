"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Check, Minus, Plus, ShoppingBag, X } from "lucide-react";
import { useBag } from "@/context/BagContext";
import { SITE_CONFIG, formatPrice } from "@/lib/site";

const MAISON_EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

export function BagDrawer() {
  const {
    items,
    isOpen,
    subtotal,
    totalItems,
    freeShippingRemaining,
    freeShippingProgress,
    toastMessage,
    closeBag,
    updateQuantity,
    removeItem,
    clearBag,
  } = useBag();

  const [view, setView] = useState<"bag" | "checkout" | "confirmed">("bag");
  const [giftWrap, setGiftWrap] = useState(true);
  const [giftNote, setGiftNote] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [orderRef, setOrderRef] = useState("");

  useEffect(() => {
    if (!isOpen) {
      const resetTimer = window.setTimeout(() => {
        if (view === "confirmed") {
          setView("bag");
        }
      }, 350);
      return () => window.clearTimeout(resetTimer);
    }
  }, [isOpen, view]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        closeBag();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeBag]);

  const handleConfirmPreview = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = `GAL-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderRef(randomCode);
    clearBag();
    setView("confirmed");
  };

  return (
    <>
      {/* Sharp Editorial Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.25, ease: MAISON_EASE }}
            role="status"
            aria-live="polite"
            className="fixed bottom-6 right-6 z-50 border border-ink bg-ink px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-porcelain"
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Slide-Over Maison Bag Drawer */}
      <AnimatePresence>
        {isOpen && (
          <div
            className="fixed inset-0 z-50 flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping Bag"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, ease: MAISON_EASE }}
              onClick={closeBag}
              className="fixed inset-0 bg-ink/35"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.34, ease: MAISON_EASE }}
              className="relative z-10 flex h-full w-full max-w-[440px] flex-col border-l border-hairline bg-porcelain text-ink"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-hairline px-7 py-5">
                <div className="flex items-center gap-3">
                  {view === "checkout" && (
                    <button
                      type="button"
                      onClick={() => setView("bag")}
                      className="p-1 text-muted transition-colors hover:text-ink"
                      aria-label="Return to bag"
                    >
                      <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                  )}
                  <div>
                    <h2 className="font-serif text-2xl font-bold tracking-tight text-ink">
                      {view === "bag"
                        ? "Shopping Bag"
                        : view === "checkout"
                        ? "Checkout"
                        : "Order Reference"}
                    </h2>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                      {view === "confirmed"
                        ? "Maison Galderi"
                        : `${totalItems} ${totalItems === 1 ? "Item" : "Items"}`}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={closeBag}
                  className="p-2 text-muted transition-colors hover:text-ink"
                  aria-label="Close bag"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>

              {/* Complimentary Delivery Threshold */}
              {view !== "confirmed" && (
                <div className="border-b border-hairline bg-alabaster px-7 py-3.5">
                  <div className="mb-2 flex items-center justify-between text-[11px] uppercase tracking-[0.12em] text-muted">
                    <span>
                      {freeShippingRemaining === 0 ? (
                        <span className="font-semibold text-espresso">
                          Complimentary Express Delivery Unlocked
                        </span>
                      ) : (
                        <>
                          Add{" "}
                          <span className="font-semibold text-ink">
                            {formatPrice(freeShippingRemaining)}
                          </span>{" "}
                          for complimentary delivery
                        </>
                      )}
                    </span>
                    <span className="font-semibold tabular-nums text-ink">
                      {Math.round(freeShippingProgress)}%
                    </span>
                  </div>
                  <div className="h-[2px] w-full bg-hairline">
                    <div
                      className="h-full bg-espresso transition-all duration-300"
                      style={{ width: `${freeShippingProgress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Content */}
              <div className="flex-1 overflow-y-auto px-7 py-6">
                {view === "confirmed" ? (
                  <div className="flex h-full flex-col items-start justify-center">
                    <div className="mb-5 flex h-10 w-10 items-center justify-center border border-ink text-ink">
                      <Check className="h-5 w-5" strokeWidth={1.5} />
                    </div>
                    <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta">
                      Reference {orderRef}
                    </p>
                    <h3 className="mb-3 font-serif text-3xl font-bold text-ink">
                      Your Selection Is Reserved
                    </h3>
                    <p className="mb-8 text-sm leading-relaxed text-muted">
                      Your order preview has been recorded
                      {clientEmail ? ` for ${clientEmail}` : ""}. Connect your
                      commerce provider in production to process live payment.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setView("bag");
                        closeBag();
                      }}
                      className="w-full bg-ink py-4 text-xs font-semibold uppercase tracking-[0.2em] text-porcelain transition-colors hover:bg-espresso"
                    >
                      Continue Exploring
                    </button>
                  </div>
                ) : items.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center text-center">
                    <ShoppingBag
                      className="mb-5 h-8 w-8 text-muted/60"
                      strokeWidth={1.1}
                    />
                    <h3 className="mb-2 font-serif text-2xl font-bold text-ink">
                      Your Bag Is Empty
                    </h3>
                    <p className="mb-8 max-w-xs text-sm leading-relaxed text-muted">
                      Explore our small-batch serums, barrier creams, and
                      botanical night elixirs.
                    </p>
                    <Link
                      href="/#skincare"
                      onClick={closeBag}
                      className="border border-ink px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-ink transition-colors hover:bg-ink hover:text-porcelain"
                    >
                      Discover Skincare
                    </Link>
                  </div>
                ) : view === "bag" ? (
                  <ul className="divide-y divide-hairline">
                    {items.map((item) => (
                      <li key={item.sku} className="flex gap-4 py-5 first:pt-0">
                        <Link
                          href={`/products/${item.slug}`}
                          onClick={closeBag}
                          className="relative h-24 w-20 shrink-0 overflow-hidden bg-stone"
                        >
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            sizes="80px"
                            className="object-cover"
                          />
                        </Link>
                        <div className="flex flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <Link
                                href={`/products/${item.slug}`}
                                onClick={closeBag}
                                className="font-serif text-lg font-bold leading-snug text-ink hover:text-espresso"
                              >
                                {item.name}
                              </Link>
                              <p className="mt-0.5 text-xs text-muted">
                                {item.sizeLabel}, {item.volume}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeItem(item.sku)}
                              className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted underline underline-offset-4 transition-colors hover:text-ink"
                              aria-label={`Remove ${item.name}`}
                            >
                              Remove
                            </button>
                          </div>

                          <div className="mt-4 flex items-center justify-between">
                            <div className="inline-flex items-center border border-hairline">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(item.sku, item.quantity - 1)
                                }
                                className="px-2.5 py-1.5 text-muted transition-colors hover:bg-alabaster hover:text-ink"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-8 text-center text-xs font-semibold tabular-nums text-ink">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(item.sku, item.quantity + 1)
                                }
                                className="px-2.5 py-1.5 text-muted transition-colors hover:bg-alabaster hover:text-ink"
                                aria-label="Increase quantity"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <span className="text-sm font-semibold tabular-nums text-ink">
                              {formatPrice(item.unitPrice * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <form
                    id="galderi-checkout-preview"
                    onSubmit={handleConfirmPreview}
                    className="space-y-6"
                  >
                    <div className="border border-hairline bg-alabaster p-4">
                      <label className="flex cursor-pointer items-center justify-between gap-3">
                        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                          Signature Linen Coffret Wrap
                        </span>
                        <input
                          type="checkbox"
                          checked={giftWrap}
                          onChange={(e) => setGiftWrap(e.target.checked)}
                          className="h-4 w-4 accent-ink"
                        />
                      </label>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted">
                        Complimentary cotton-ribbon presentation with two
                        botanical vial samples.
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="checkout-email"
                        className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-muted"
                      >
                        Client Email
                      </label>
                      <input
                        id="checkout-email"
                        type="email"
                        required
                        value={clientEmail}
                        onChange={(e) => setClientEmail(e.target.value)}
                        placeholder="camille@atelier.fr"
                        className="w-full border border-hairline bg-porcelain px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-ink"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="checkout-note"
                        className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-muted"
                      >
                        Enclosure Card Note (Optional)
                      </label>
                      <textarea
                        id="checkout-note"
                        rows={3}
                        value={giftNote}
                        onChange={(e) => setGiftNote(e.target.value)}
                        placeholder="Add a personal message..."
                        className="w-full resize-none border border-hairline bg-porcelain px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-ink"
                      />
                    </div>

                    <div className="space-y-2 border-t border-hairline pt-4 text-xs">
                      <div className="flex justify-between text-muted">
                        <span>Subtotal</span>
                        <span className="tabular-nums text-ink">
                          {formatPrice(subtotal)}
                        </span>
                      </div>
                      <div className="flex justify-between text-muted">
                        <span>Express Delivery</span>
                        <span className="text-ink">
                          {freeShippingRemaining === 0 ? "Complimentary" : "$20"}
                        </span>
                      </div>
                      <div className="flex justify-between border-t border-hairline pt-2 text-sm font-semibold text-ink">
                        <span>Estimated Total</span>
                        <span className="tabular-nums">
                          {formatPrice(
                            subtotal + (freeShippingRemaining === 0 ? 0 : 20)
                          )}
                        </span>
                      </div>
                    </div>
                  </form>
                )}
              </div>

              {/* Footer */}
              {items.length > 0 && view !== "confirmed" && (
                <div className="border-t border-hairline bg-alabaster px-7 py-5">
                  {view === "bag" ? (
                    <>
                      <div className="mb-4 flex items-baseline justify-between">
                        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                          Subtotal
                        </span>
                        <span className="font-serif text-2xl font-bold tabular-nums text-ink">
                          {formatPrice(subtotal)}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setView("checkout")}
                        className="w-full bg-ink py-4 text-xs font-semibold uppercase tracking-[0.2em] text-porcelain transition-colors hover:bg-espresso"
                      >
                        Proceed to Checkout
                      </button>
                      <p className="mt-3 text-center text-[11px] text-muted">
                        {SITE_CONFIG.complimentaryShippingLabel}
                      </p>
                    </>
                  ) : (
                    <button
                      type="submit"
                      form="galderi-checkout-preview"
                      className="w-full bg-ink py-4 text-xs font-semibold uppercase tracking-[0.2em] text-porcelain transition-colors hover:bg-espresso"
                    >
                      Confirm Order Preview
                    </button>
                  )}
                </div>
              )}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
