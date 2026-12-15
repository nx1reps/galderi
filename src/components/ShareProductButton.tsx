"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";
import { useBag } from "@/context/BagContext";
import { SITE_CONFIG } from "@/lib/site";

interface ShareProductButtonProps {
  slug: string;
  name: string;
  subtitle: string;
}

export function ShareProductButton({
  slug,
  name,
  subtitle,
}: ShareProductButtonProps) {
  const { showToast } = useBag();
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const origin =
      typeof window !== "undefined" ? window.location.origin : SITE_CONFIG.url;
    const shareUrl = `${origin}/products/${slug}`;

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: `${name} — Galderi`,
          text: `${name}: ${subtitle}`,
          url: shareUrl,
        });
        return;
      } catch (err) {
        // User cancelled or share failed; fall back to clipboard copy
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      showToast("Product link copied to clipboard");
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      showToast("Unable to copy link");
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className="inline-flex items-center justify-center gap-2 rounded-full border border-hairline bg-porcelain px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:border-terracotta/60 hover:bg-alabaster"
      aria-label={`Share ${name}`}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-espresso" strokeWidth={1.7} />
          <span>Link Copied</span>
        </>
      ) : (
        <>
          <Share2 className="h-3.5 w-3.5 text-espresso" strokeWidth={1.6} />
          <span>Share</span>
        </>
      )}
    </button>
  );
}
