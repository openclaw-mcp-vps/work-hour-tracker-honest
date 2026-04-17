import { Clock3, Focus, LineChart, Shield } from "lucide-react";

import { LandingActions } from "@/components/LandingActions";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const faqs = [
  {
    q: "Does this monitor my screen or record activity?",
    a: "No. The tracker stores your sessions locally in your browser by default. You choose what to log and what to sync.",
  },
  {
    q: "How is this different from normal time trackers?",
    a: "Most trackers measure time at keyboard. This one separates focused output from meetings, distractions, and administrative busywork.",
  },
  {
    q: "Who should use it?",
    a: "Freelancers, consultants, and remote builders who need realistic delivery planning and defensible billing.",
  },
];

export default async function HomePage({
  searchParams,
}: {
  searchParams?: Promise<{ paywall?: string }>;
}) {
  const resolvedSearchParams = await searchParams;
  const paywallHint = resolvedSearchParams?.paywall === "1";

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-10 md:py-16">
      {paywallHint ? (
        <div className="rounded-lg border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
          Your access cookie is missing. Complete checkout to unlock the tracker.
        </div>
      ) : null}

      <section className="grid gap-8 md:grid-cols-2 md:items-center">
        <div className="space-y-5">
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-200">
            <Focus className="size-4" />
            Honesty-first productivity analytics
          </p>
          <h1 className="text-4xl font-semibold leading-tight text-white md:text-5xl">
            Track actual productive work hours honestly
          </h1>
          <p className="text-base text-slate-300 md:text-lg">
            Most people overestimate focused output by 2x. Work Hour Tracker Honest shows where your hours really go, so pricing, estimates, and workload become realistic.
          </p>
          <LandingActions />
          <p className="text-sm text-slate-400">
            Cookie-based access after payment. No surveillance, no keystroke tracking.
          </p>
        </div>

        <Card className="bg-gradient-to-b from-[#11161e] to-[#0f141b]">
          <CardHeader>
            <CardTitle>Reality Snapshot</CardTitle>
            <CardDescription>What workers think vs what logs show</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-md border border-[#2a3441] bg-[#0d1117] p-3">
              <p className="text-sm text-slate-300">Claimed productive hours</p>
              <p className="text-2xl font-semibold text-white">7.5h/day</p>
            </div>
            <div className="rounded-md border border-[#2a3441] bg-[#0d1117] p-3">
              <p className="text-sm text-slate-300">Measured focused output</p>
              <p className="text-2xl font-semibold text-emerald-300">3.8h/day</p>
            </div>
            <div className="rounded-md border border-[#2a3441] bg-[#0d1117] p-3">
              <p className="text-sm text-slate-300">Hidden loss</p>
              <p className="text-2xl font-semibold text-rose-300">3.7h/day in meetings + context switching</p>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Clock3 className="size-4 text-emerald-300" /> Real-time session timer
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-300">
            Capture focused sessions and interruptions live. Hidden-tab time is tracked as distraction.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <LineChart className="size-4 text-emerald-300" /> Honest analytics
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-300">
            Compare productive minutes against meetings, busywork, and distractions across days.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Shield className="size-4 text-emerald-300" /> Privacy-first storage
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-300">
            Data stays in local storage by default, with optional sync endpoint if you want backups.
          </CardContent>
        </Card>
      </section>

      <section className="rounded-xl border border-[#2a3441] bg-[#11161e] p-6 md:p-8">
        <h2 className="text-2xl font-semibold text-white">Why this tool exists</h2>
        <p className="mt-3 max-w-3xl text-slate-300">
          Developers and consultants routinely plan around ideal days and then burn nights catching up. Honest tracking fixes this by showing real throughput. That means more reliable client pricing, cleaner sprint commitments, and less self-deception.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Pricing</CardTitle>
            <CardDescription>Simple and intentional</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-4xl font-semibold text-emerald-300">$8<span className="text-base text-slate-300">/month</span></p>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>Unlimited tracked sessions</li>
              <li>Focused vs non-productive split</li>
              <li>7-day productivity reports</li>
              <li>Lemon Squeezy-managed billing</li>
            </ul>
            <LandingActions />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>FAQ</CardTitle>
            <CardDescription>Common concerns</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {faqs.map((item) => (
              <div key={item.q}>
                <h3 className="font-medium text-white">{item.q}</h3>
                <p className="mt-1 text-sm text-slate-300">{item.a}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
