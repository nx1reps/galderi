"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Check, Gift, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useBag } from "@/context/BagContext";
import { SITE_CONFIG, formatPrice } from "@/lib/site";

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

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
      }, 400);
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
      {/* Editorial Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
            role="status"
            aria-live="polite"
            className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full border border-hairline bg-ink px-5 py-2.5 text-xs font-medium tracking-[0.14em] uppercase text-alabaster shadow-lg"
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Slide-Over Luxury Bag Drawer */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping Bag">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: LUXURY_EASE }}
              onClick={closeBag}
              className="fixed inset-0 bg-ink/35 backdrop-blur-[3px]"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.52, ease: LUXURY_EASE }}
              className="relative z-10 flex h-full w-full max-w-[460px] flex-col bg-alabaster text-ink shadow-2xl"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-hairline px-7 py-5">
                <div className="flex items-center gap-3">
                  {view === "checkout" && (
                    <button
                      type="button"
                      onClick={() => setView("bag")}
                      className="rounded-full p-1 text-muted transition-colors hover:text-ink"
                      aria-label="Return to bag"
                    >
                      <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                  )}
                  <div>
                    <h2 className="font-serif text-2xl font-semibold tracking-tight text-ink">
                      {view === "bag"
                        ? "Your Ritual Bag"
                        : view === "checkout"
                        ? "Atelier Checkout"
                        : "Reservation Confirmed"}
                    </h2>
                    <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
                      {view === "confirmed"
                        ? "Maison Galderi Concierge"
                        : `${totalItems} ${totalItems === 1 ? "Vessel" : "Vessels"}`}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={closeBag}
                  className="rounded-full p-2 text-muted transition-colors hover:bg-hairline/50 hover:text-ink"
                  aria-label="Close bag"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>

              {/* Complimentary Courier Progress Bar */}
              {view !== "confirmed" && (
                <div className="border-b border-hairline bg-porcelain/70 px-7 py-3.5">
                  <div className="mb-2 flex items-center justify-between text-xs text-muted">
                    <span>
                      {freeShippingRemaining === 0 ? (
                        <span className="font-medium text-espresso">
                          Complimentary Express Courier unlocked
                        </span>
                      ) : (
                        <>
                          Add{" "}
                          <span className="font-semibold text-ink">
                            {formatPrice(freeShippingRemaining)}
                          </span>{" "}
                          for complimentary express courier
                        </>
                      )}
                    </span>
                    <span className="text-[11px] font-medium uppercase tracking-[0.12em]">
                      {Math.round(freeShippingProgress)}%
                    </span>
                  </div>
                  <div className="h-1 w-full overflow-hidden rounded-full bg-hairline">
                    <motion.div
                      className="galderi-gradient-bg h-full rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${freeShippingProgress}%` }}
                      transition={{ duration: 0.6, ease: LUXURY_EASE }}
                    />
                  </div>
                </div>
              )}

              {/* Body */}
              <div className="flex-1 overflow-y-auto px-7 py-6">
                {view === "confirmed" ? (
                  <div className="flex h-full flex-col items-center justify-center text-center">
                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-terracotta/30 bg-porcelain text-espresso shadow-sm">
                      <Check className="h-6 w-6" strokeWidth={1.5} />
                    </div>
                    <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-terracotta">
                      Reference {orderRef}
                    </p>
                    <h3 className="mb-3 font-serif text-3xl font-semibold text-ink">
                      Prepared with Quiet Care
                    </h3>
                    <p className="mb-8 max-w-xs text-sm leading-relaxed text-muted">
                      Your editorial order preview has been registered
                      {clientEmail ? ` for ${clientEmail}` : ""}. In production,
                      this connects directly to Stripe or Shopify checkout.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setView("bag");
                        closeBag();
                      }}
                      className="galderi-gradient-bg rounded-full px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-porcelain transition-opacity hover:opacity-90"
                    >
                      Return to Maison
                    </button>
                  </div>
                ) : items.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center text-center">
                    <ShoppingBag
                      className="mb-5 h-9 w-9 text-muted/60"
                      strokeWidth={1.1}
                    />
                    <h3 className="mb-2 font-serif text-2xl font-medium text-ink">
                      Your bag is currently empty
                    </h3>
                    <p className="mb-8 max-w-xs text-sm leading-relaxed text-muted">
                      Explore our small-batch serums, cashmere barrier creams, and
                      overnight botanical elixirs.
                    </p>
                    <Link
                      href="/#collection"
                      onClick={closeBag}
                      className="rounded-full border border-ink px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-ink transition-colors hover:bg-ink hover:text-alabaster"
                    >
                      Discover Formulations
                    </Link>
                  </div>
                ) : view === "bag" ? (
                  <ul className="divide-y divide-hairline">
                    {items.map((item) => (
                      <li key={item.sku} className="flex gap-4 py-5 first:pt-0">
                        <Link
                          href={`/products/${item.slug}`}
                          onClick={closeBag}
                          className="relative h-24 w-20 shrink-0 overflow-hidden rounded-lg bg-porcelain"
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
                                className="font-serif text-lg font-semibold leading-snug text-ink hover:text-espresso"
                              >
                                {item.name}
                              </Link>
                              <p className="mt-0.5 text-xs text-muted">
                                {item.sizeLabel} · {item.volume}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeItem(item.sku)}
                              className="p-1 text-muted/70 transition-colors hover:text-ink"
                              aria-label={`Remove ${item.name}`}
                            >
                              <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-full border border-hairline bg-porcelain px-2 py-1">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(item.sku, item.quantity - 1)
                                }
                                className="p-1 text-muted transition-colors hover:text-ink"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-7 text-center text-xs font-semibold tabular-nums text-ink">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(item.sku, item.quantity + 1)
                                }
                                className="p-1 text-muted transition-colors hover:text-ink"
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
                  /* Editorial Checkout Preview */
                  <form
                    id="galderi-checkout-preview"
                    onSubmit={handleConfirmPreview}
                    className="space-y-6"
                  >
                    <div className="rounded-xl border border-hairline bg-porcelain p-4">
                      <div className="flex items-start gap-3">
                        <Gift
                          className="mt-0.5 h-4 w-4 shrink-0 text-terracotta"
                          strokeWidth={1.5}
                        />
                        <div className="flex-1">
                          <label className="flex cursor-pointer items-center justify-between gap-3">
                            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                              Signature Linen Coffret Wrap
                            </span>
                            <input
                              type="checkbox"
                              checked={giftWrap}
                              onChange={(e) => setGiftWrap(e.target.checked)}
                              className="h-4 w-4 accent-espresso"
                            />
                          </label>
                          <p className="mt-1 text-xs leading-relaxed text-muted">
                            Complimentary cotton-ribbon wrapping with two deluxe
                            botanical vial samples.
                          </p>
                        </div>
                      </div>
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
                        className="w-full rounded-lg border border-hairline bg-porcelain px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-terracotta"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="checkout-note"
                        className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-muted"
                      >
                        Handwritten Card Note (Optional)
                      </label>
                      <textarea
                        id="checkout-note"
                        rows={3}
                        value={giftNote}
                        onChange={(e) => setGiftNote(e.target.value)}
                        placeholder="A quiet note for your recipient or yourself..."
                        className="w-full resize-none rounded-lg border border-hairline bg-porcelain px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-terracotta"
                      />
                    </div>

                    <div className="space-y-2 border-t border-hairline pt-4 text-xs">
                      <div className="flex justify-between text-muted">
                        <span>Vessels Subtotal</span>
                        <span className="tabular-nums text-ink">
                          {formatPrice(subtotal)}
                        </span>
                      </div>
                      <div className="flex justify-between text-muted">
                        <span>Courier Delivery</span>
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

              {/* Drawer Footer */}
              {items.length > 0 && view !== "confirmed" && (
                <div className="border-t border-hairline bg-porcelain px-7 py-5">
                  {view === "bag" ? (
                    <>
                      <div className="mb-4 flex items-baseline justify-between">
                        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                          Subtotal
                        </span>
                        <span className="font-serif text-2xl font-semibold tabular-nums text-ink">
                          {formatPrice(subtotal)}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setView("checkout")}
                        className="galderi-gradient-bg w-full rounded-full py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-porcelain shadow-sm transition-opacity hover:opacity-95"
                      >
                        Editorial Checkout Preview
                      </button>
                      <p className="mt-3 text-center text-[11px] text-muted">
                        {SITE_CONFIG.complimentaryShippingLabel}
                      </p>
                    </>
                  ) : (
                    <button
                      type="submit"
                      form="galderi-checkout-preview"
                      className="galderi-gradient-bg w-full rounded-full py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-porcelain shadow-sm transition-opacity hover:opacity-95"
                    >
                      Confirm Preview Reservation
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
