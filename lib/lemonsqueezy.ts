import { createHmac, timingSafeEqual } from "crypto";

import { lemonSqueezySetup } from "@lemonsqueezy/lemonsqueezy.js";

let initialized = false;

export function initLemonClient() {
  if (initialized) return;
  lemonSqueezySetup({
    onError: (error) => {
      console.error("Lemon client error", error);
    },
  });
  initialized = true;
}

export function getOverlayCheckoutUrl(origin: string) {
  const productId = process.env.NEXT_PUBLIC_LEMON_SQUEEZY_PRODUCT_ID;
  const storeId = process.env.NEXT_PUBLIC_LEMON_SQUEEZY_STORE_ID;

  if (!productId || !storeId) {
    return null;
  }

  const base = `https://checkout.lemonsqueezy.com/buy/${productId}`;
  const url = new URL(base);
  url.searchParams.set("checkout[embed]", "1");
  url.searchParams.set("checkout[media]", "0");
  url.searchParams.set("checkout[logo]", "0");
  url.searchParams.set("checkout[desc]", "1");
  url.searchParams.set(
    "checkout[success_url]",
    `${origin}/api/sessions?unlock=1&source=lemonsqueezy`,
  );
  return url.toString();
}

export function openLemonOverlay(url: string) {
  initLemonClient();

  const maybeWindow = window as Window & {
    LemonSqueezy?: {
      Url: {
        Open: (value: string) => void;
      };
    };
  };

  maybeWindow.LemonSqueezy?.Url.Open(url);
}

export function verifyWebhookSignature(rawBody: string, signatureHeader: string | null) {
  const secret = process.env.LEMON_SQUEEZY_WEBHOOK_SECRET;
  if (!secret || !signatureHeader) {
    return false;
  }

  const digest = createHmac("sha256", secret).update(rawBody).digest("hex");
  const known = Buffer.from(digest, "utf8");
  const provided = Buffer.from(signatureHeader, "utf8");

  if (known.length !== provided.length) {
    return false;
  }

  return timingSafeEqual(known, provided);
}
