"use client";

import Link from "next/link";
import { useMemo } from "react";
import toast from "react-hot-toast";

import { Button } from "@/components/ui/button";
import { getOverlayCheckoutUrl, openLemonOverlay } from "@/lib/lemonsqueezy";

export function LandingActions() {
  const checkoutUrl = useMemo(() => {
    if (typeof window === "undefined") {
      return null;
    }
    return getOverlayCheckoutUrl(window.location.origin);
  }, []);

  const onCheckout = () => {
    if (!checkoutUrl) {
      toast.error("Checkout is not configured. Set Lemon Squeezy env variables.");
      return;
    }
    openLemonOverlay(checkoutUrl);
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="lg" onClick={onCheckout}>
        Start for $8/month
      </Button>
      <Link
        href="/dashboard"
        className="inline-flex h-11 items-center justify-center rounded-md bg-[#1f2630] px-8 text-sm font-medium text-slate-100 transition-colors hover:bg-[#273140]"
      >
        Open App
      </Link>
    </div>
  );
}
