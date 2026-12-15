"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { Product, ProductSizeOption } from "@/data/products";
import { SITE_CONFIG } from "@/lib/site";

export interface BagItem {
  productId: string;
  slug: string;
  name: string;
  subtitle: string;
  image: string;
  sku: string;
  volume: string;
  sizeLabel: string;
  unitPrice: number;
  quantity: number;
}

interface BagContextValue {
  items: BagItem[];
  savedSlugs: string[];
  isOpen: boolean;
  totalItems: number;
  subtotal: number;
  freeShippingRemaining: number;
  freeShippingProgress: number;
  toastMessage: string | null;
  openBag: () => void;
  closeBag: () => void;
  addItem: (product: Product, sizeOption: ProductSizeOption, quantity?: number) => void;
  updateQuantity: (sku: string, quantity: number) => void;
  removeItem: (sku: string) => void;
  clearBag: () => void;
  toggleSaved: (slug: string, name?: string) => void;
  showToast: (message: string) => void;
}

const BagContext = createContext<BagContextValue | undefined>(undefined);

const BAG_STORAGE_KEY = "galderi_bag_v1";
const SAVED_STORAGE_KEY = "galderi_saved_v1";
const BAG_CHANGE_EVENT = "galderi-bag-change";
const SAVED_CHANGE_EVENT = "galderi-saved-change";

const EMPTY_ITEMS: BagItem[] = [];
const EMPTY_SAVED: string[] = [];

let cachedBagRaw: string | null = null;
let cachedBagParsed: BagItem[] = EMPTY_ITEMS;

let cachedSavedRaw: string | null = null;
let cachedSavedParsed: string[] = EMPTY_SAVED;

function getBagSnapshot(): BagItem[] {
  if (typeof window === "undefined") return EMPTY_ITEMS;
  try {
    const raw = window.localStorage.getItem(BAG_STORAGE_KEY);
    if (raw === cachedBagRaw) return cachedBagParsed;
    cachedBagRaw = raw;
    if (!raw) {
      cachedBagParsed = EMPTY_ITEMS;
      return cachedBagParsed;
    }
    const parsed = JSON.parse(raw);
    cachedBagParsed = Array.isArray(parsed) ? (parsed as BagItem[]) : EMPTY_ITEMS;
    return cachedBagParsed;
  } catch {
    return EMPTY_ITEMS;
  }
}

function getServerBagSnapshot(): BagItem[] {
  return EMPTY_ITEMS;
}

function subscribeBag(callback: () => void): () => void {
  const onStorage = (e: StorageEvent) => {
    if (e.key === BAG_STORAGE_KEY) callback();
  };
  const onCustom = () => callback();
  window.addEventListener("storage", onStorage);
  window.addEventListener(BAG_CHANGE_EVENT, onCustom);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(BAG_CHANGE_EVENT, onCustom);
  };
}

function writeBagToStorage(nextItems: BagItem[]) {
  try {
    const serialized = JSON.stringify(nextItems);
    cachedBagRaw = serialized;
    cachedBagParsed = nextItems;
    window.localStorage.setItem(BAG_STORAGE_KEY, serialized);
    window.dispatchEvent(new Event(BAG_CHANGE_EVENT));
  } catch {
    // Ignore storage write errors
  }
}

function getSavedSnapshot(): string[] {
  if (typeof window === "undefined") return EMPTY_SAVED;
  try {
    const raw = window.localStorage.getItem(SAVED_STORAGE_KEY);
    if (raw === cachedSavedRaw) return cachedSavedParsed;
    cachedSavedRaw = raw;
    if (!raw) {
      cachedSavedParsed = EMPTY_SAVED;
      return cachedSavedParsed;
    }
    const parsed = JSON.parse(raw);
    cachedSavedParsed = Array.isArray(parsed) ? (parsed as string[]) : EMPTY_SAVED;
    return cachedSavedParsed;
  } catch {
    return EMPTY_SAVED;
  }
}

function getServerSavedSnapshot(): string[] {
  return EMPTY_SAVED;
}

function subscribeSaved(callback: () => void): () => void {
  const onStorage = (e: StorageEvent) => {
    if (e.key === SAVED_STORAGE_KEY) callback();
  };
  const onCustom = () => callback();
  window.addEventListener("storage", onStorage);
  window.addEventListener(SAVED_CHANGE_EVENT, onCustom);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(SAVED_CHANGE_EVENT, onCustom);
  };
}

function writeSavedToStorage(nextSlugs: string[]) {
  try {
    const serialized = JSON.stringify(nextSlugs);
    cachedSavedRaw = serialized;
    cachedSavedParsed = nextSlugs;
    window.localStorage.setItem(SAVED_STORAGE_KEY, serialized);
    window.dispatchEvent(new Event(SAVED_CHANGE_EVENT));
  } catch {
    // Ignore storage write errors
  }
}

export function BagProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(
    subscribeBag,
    getBagSnapshot,
    getServerBagSnapshot
  );
  const savedSlugs = useSyncExternalStore(
    subscribeSaved,
    getSavedSnapshot,
    getServerSavedSnapshot
  );
  const [isOpen, setIsOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3000);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const openBag = useCallback(() => setIsOpen(true), []);
  const closeBag = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback(
    (product: Product, sizeOption: ProductSizeOption, quantity = 1) => {
      const current = getBagSnapshot();
      const existingIndex = current.findIndex(
        (item) => item.sku === sizeOption.sku
      );
      let next: BagItem[];
      if (existingIndex > -1) {
        next = [...current];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + quantity,
        };
      } else {
        next = [
          ...current,
          {
            productId: product.id,
            slug: product.slug,
            name: product.name,
            subtitle: product.subtitle,
            image: product.images.primary,
            sku: sizeOption.sku,
            volume: sizeOption.volume,
            sizeLabel: sizeOption.label,
            unitPrice: sizeOption.price,
            quantity,
          },
        ];
      }
      writeBagToStorage(next);
      setIsOpen(true);
      showToast(`${product.name} added to bag`);
    },
    [showToast]
  );

  const updateQuantity = useCallback((sku: string, quantity: number) => {
    const current = getBagSnapshot();
    const next =
      quantity <= 0
        ? current.filter((item) => item.sku !== sku)
        : current.map((item) =>
            item.sku === sku ? { ...item, quantity } : item
          );
    writeBagToStorage(next);
  }, []);

  const removeItem = useCallback((sku: string) => {
    const current = getBagSnapshot();
    writeBagToStorage(current.filter((item) => item.sku !== sku));
  }, []);

  const clearBag = useCallback(() => {
    writeBagToStorage([]);
  }, []);

  const toggleSaved = useCallback(
    (slug: string, name?: string) => {
      const current = getSavedSnapshot();
      const exists = current.includes(slug);
      const next = exists
        ? current.filter((s) => s !== slug)
        : [...current, slug];
      writeSavedToStorage(next);
      showToast(
        exists
          ? `${name ?? "Formulation"} removed from saved`
          : `${name ?? "Formulation"} saved to wishlist`
      );
    },
    [showToast]
  );

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [items]
  );

  const freeShippingRemaining = Math.max(
    0,
    SITE_CONFIG.freeShippingThreshold - subtotal
  );

  const freeShippingProgress = Math.min(
    100,
    (subtotal / SITE_CONFIG.freeShippingThreshold) * 100
  );

  const value = useMemo<BagContextValue>(
    () => ({
      items,
      savedSlugs,
      isOpen,
      totalItems,
      subtotal,
      freeShippingRemaining,
      freeShippingProgress,
      toastMessage,
      openBag,
      closeBag,
      addItem,
      updateQuantity,
      removeItem,
      clearBag,
      toggleSaved,
      showToast,
    }),
    [
      items,
      savedSlugs,
      isOpen,
      totalItems,
      subtotal,
      freeShippingRemaining,
      freeShippingProgress,
      toastMessage,
      openBag,
      closeBag,
      addItem,
      updateQuantity,
      removeItem,
      clearBag,
      toggleSaved,
      showToast,
    ]
  );

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>;
}

export function useBag(): BagContextValue {
  const ctx = useContext(BagContext);
  if (!ctx) {
    throw new Error("useBag must be used within a BagProvider");
  }
  return ctx;
}
