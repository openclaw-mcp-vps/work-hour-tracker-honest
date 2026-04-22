import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock4, Focus, LineChart, Shield, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const faqs = [
  {
    question: "How is this different from a normal time tracker?",
    answer:
      "Normal trackers count every minute as productive. This app forces category-level honesty, so you can separate deep work from meetings, busywork, and distractions before planning your next week."
  },
  {
    question: "Will this monitor my screen or keystrokes?",
    answer:
      "No. It is not surveillance software. You log your own sessions and keep data local by default. Cloud sync is optional."
  },
  {
    question: "Can freelancers use this for billing decisions?",
    answer:
      "Yes. You can compare billable-looking desk time vs actual focused output and price projects with realistic capacity."
  },
  {
    question: "How do I unlock the paid app after checkout?",
    answer:
      "Use the same email you used at Stripe checkout in the unlock form. The webhook marks that email as paid and grants your access cookie."
  }
];

export default function LandingPage() {
  return (
    <main className="min-h-screen">
      <section className="mx-auto max-w-6xl px-4 pb-20 pt-8 sm:px-6 sm:pt-12">
        <header className="mb-12 flex items-center justify-between gap-3">
          <p className="text-sm font-semibold tracking-tight">Work Hour Tracker Honest</p>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm">
              <Link href="/dashboard">Open App</Link>
            </Button>
            <Button asChild size="sm">
              <a href={process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK!} target="_blank" rel="noopener noreferrer">
                Buy $8/mo
              </a>
            </Button>
          </div>
        </header>

        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="inline-flex items-center rounded-full border border-[#1f6feb]/40 bg-[#1f6feb]/15 px-3 py-1 text-xs uppercase tracking-[0.14em] text-[#9ecbff]">
              Productivity tools for honest planning
            </p>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">
              Track actual productive work hours honestly
            </h1>
            <p className="mt-5 max-w-xl text-lg text-[var(--muted)]">
              Stop confusing desk time with output. Log focused sessions, distractions, and busywork separately so your weekly plan reflects
              reality, not wishful thinking.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <a href={process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK!} target="_blank" rel="noopener noreferrer">
                  Start Honest Tracking
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="/dashboard">See The Dashboard</Link>
              </Button>
            </div>

            <div className="mt-8 grid max-w-xl gap-3 text-sm text-[var(--muted)] sm:grid-cols-3">
              <p className="rounded-lg border border-[var(--border)] bg-[#0f141c] px-3 py-2">Local-first privacy</p>
              <p className="rounded-lg border border-[var(--border)] bg-[#0f141c] px-3 py-2">Category-level time clarity</p>
              <p className="rounded-lg border border-[var(--border)] bg-[#0f141c] px-3 py-2">Weekly honesty reports</p>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Typical Week Reality Gap</CardTitle>
              <CardDescription>What most people think they worked vs what the log actually shows.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div className="rounded-lg border border-[var(--border)] bg-[#0f141c] p-4">
                <p className="text-[var(--muted)]">Assumed productive time</p>
                <p className="mt-1 text-2xl font-semibold">38h</p>
              </div>
              <div className="rounded-lg border border-[var(--border)] bg-[#0f141c] p-4">
                <p className="text-[var(--muted)]">Actually focused work</p>
                <p className="mt-1 text-2xl font-semibold text-[var(--accent)]">19h 40m</p>
              </div>
              <div className="rounded-lg border border-[var(--border)] bg-[#0f141c] p-4">
                <p className="text-[var(--muted)]">Meetings + context switching + distractions</p>
                <p className="mt-1 text-2xl font-semibold text-[var(--danger)]">18h 20m</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="border-y border-[var(--border)] bg-[#0f141c]/60">
        <div className="mx-auto grid max-w-6xl gap-4 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          <Card>
            <CardHeader>
              <Clock4 className="h-5 w-5 text-[#79c0ff]" />
              <CardTitle className="mt-2">Live Focus Timer</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-[var(--muted)]">
              Start sessions in one tap and classify them while you work.
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Focus className="h-5 w-5 text-[var(--accent)]" />
              <CardTitle className="mt-2">Honest Categories</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-[var(--muted)]">
              Distinguish deep work from meetings, admin, and distractions.
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <LineChart className="h-5 w-5 text-[#d29922]" />
              <CardTitle className="mt-2">Weekly Analytics</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-[var(--muted)]">
              See productive ratio trends and where your hours truly go.
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Shield className="h-5 w-5 text-[#f85149]" />
              <CardTitle className="mt-2">Privacy First</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-[var(--muted)]">
              Local storage by default. Cloud sync only if you choose it.
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">Simple Pricing</h2>
            <p className="mt-2 text-[var(--muted)]">For freelancers, consultants, and remote builders who want realistic output planning.</p>
          </div>
        </div>

        <Card className="max-w-xl border-[#1f6feb]/40">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl">
              <Wallet className="h-5 w-5 text-[#79c0ff]" />
              Honest Plan
            </CardTitle>
            <CardDescription>Everything included, no tiers, no hidden tracking.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-semibold tracking-tight">$8<span className="text-lg text-[var(--muted)]">/month</span></p>
            <ul className="mt-5 space-y-3 text-sm text-[var(--muted)]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-[var(--accent)]" />
                Unlimited time sessions and manual logging
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-[var(--accent)]" />
                Productivity ratio and category analytics
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-[var(--accent)]" />
                Weekly comparison report for better planning
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-[var(--accent)]" />
                Optional cloud sync with local-first default
              </li>
            </ul>
            <div className="mt-6 flex gap-3">
              <Button asChild size="lg">
                <a href={process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK!} target="_blank" rel="noopener noreferrer">
                  Get Access
                </a>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="/dashboard">Open App</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <h2 className="text-3xl font-semibold tracking-tight">FAQ</h2>
        <div className="mt-6 grid gap-4">
          {faqs.map((faq) => (
            <Card key={faq.question}>
              <CardHeader>
                <CardTitle className="text-base">{faq.question}</CardTitle>
              </CardHeader>
              <CardContent className="pt-0 text-sm text-[var(--muted)]">{faq.answer}</CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
