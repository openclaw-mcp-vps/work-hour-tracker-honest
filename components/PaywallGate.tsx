"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Lock, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface PaywallGateProps {
  title: string;
  description: string;
}

export function PaywallGate({ title, description }: PaywallGateProps) {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  async function claimAccess() {
    setSubmitting(true);
    setError(null);
    setMessage(null);

    try {
      const response = await fetch("/api/access/claim", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email })
      });

      const payload = (await response.json()) as { error?: string };

      if (!response.ok) {
        setError(payload.error ?? "Unable to verify purchase right now.");
        return;
      }

      setMessage("Access unlocked. Loading your workspace...");
      router.refresh();
    } catch {
      setError("Network error while verifying purchase. Try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="mx-auto flex min-h-[calc(100vh-64px)] w-full max-w-4xl items-center px-4 py-10 sm:px-6">
      <Card className="w-full">
        <CardHeader>
          <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1f6feb]/20 text-[#79c0ff]">
            <Lock className="h-5 w-5" />
          </div>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-3 text-sm text-[var(--muted)] sm:grid-cols-3">
            <div className="rounded-lg border border-[var(--border)] bg-[#0f141c] p-3">
              <CheckCircle2 className="mb-2 h-4 w-4 text-[var(--accent)]" />
              Honest productive-hours analytics
            </div>
            <div className="rounded-lg border border-[var(--border)] bg-[#0f141c] p-3">
              <CheckCircle2 className="mb-2 h-4 w-4 text-[var(--accent)]" />
              Local-first privacy with optional sync
            </div>
            <div className="rounded-lg border border-[var(--border)] bg-[#0f141c] p-3">
              <ShieldCheck className="mb-2 h-4 w-4 text-[var(--accent)]" />
              One monthly plan, cancel anytime
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button asChild size="lg" className="sm:w-auto">
              <a href={process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK!} target="_blank" rel="noopener noreferrer">
                Buy Access - $8/mo
              </a>
            </Button>
            <p className="text-sm text-[var(--muted)]">
              After checkout, return here and verify with the same email.
            </p>
          </div>

          <div className="space-y-3 rounded-lg border border-[var(--border)] bg-[#0f141c] p-4">
            <Label htmlFor="claim-email">Email used at checkout</Label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Input
                id="claim-email"
                type="email"
                value={email}
                placeholder="you@company.com"
                onChange={(event) => setEmail(event.target.value)}
              />
              <Button
                type="button"
                variant="secondary"
                onClick={claimAccess}
                disabled={submitting || email.trim().length === 0}
              >
                {submitting ? "Verifying..." : "Unlock My Access"}
              </Button>
            </div>
            {message ? <p className="text-sm text-[var(--accent)]">{message}</p> : null}
            {error ? <p className="text-sm text-[var(--danger)]">{error}</p> : null}
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
