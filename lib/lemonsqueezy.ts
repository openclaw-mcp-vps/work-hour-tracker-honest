import { createHmac, timingSafeEqual } from "node:crypto";

interface StripeWebhookEvent<TData = Record<string, unknown>> {
  id: string;
  type: string;
  data: {
    object: TData;
  };
}

interface StripeCheckoutObject {
  customer_email?: string;
  customer_details?: {
    email?: string;
  };
}

function parseSignatureHeader(signatureHeader: string): {
  timestamp: string;
  signatures: string[];
} {
  const parts = signatureHeader.split(",").map((part) => part.trim());
  const timestamp = parts.find((part) => part.startsWith("t="))?.slice(2) ?? "";
  const signatures = parts
    .filter((part) => part.startsWith("v1="))
    .map((part) => part.slice(3));

  return { timestamp, signatures };
}

export function verifyStripeSignature(payload: string, signatureHeader: string, secret: string): boolean {
  const { timestamp, signatures } = parseSignatureHeader(signatureHeader);
  if (!timestamp || signatures.length === 0) {
    return false;
  }

  const signedPayload = `${timestamp}.${payload}`;
  const expected = createHmac("sha256", secret).update(signedPayload, "utf8").digest("hex");
  const expectedBuffer = Buffer.from(expected, "hex");

  return signatures.some((signature) => {
    try {
      const signatureBuffer = Buffer.from(signature, "hex");
      if (signatureBuffer.length !== expectedBuffer.length) {
        return false;
      }
      return timingSafeEqual(signatureBuffer, expectedBuffer);
    } catch {
      return false;
    }
  });
}

export function parseStripeEvent(payload: string): StripeWebhookEvent {
  return JSON.parse(payload) as StripeWebhookEvent;
}

export function getCheckoutEmail(event: StripeWebhookEvent): string | null {
  const object = event.data.object as StripeCheckoutObject;
  return object.customer_details?.email ?? object.customer_email ?? null;
}
