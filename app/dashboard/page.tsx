"use client";

import { useEffect, useMemo, useState } from "react";

import { ProductivityChart } from "@/components/ProductivityChart";
import { SessionLogger } from "@/components/SessionLogger";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getRecentSessionLabel, getSummary } from "@/lib/analytics";
import { loadSessions } from "@/lib/session-storage";
import type { WorkSession } from "@/types/session";

export default function DashboardPage() {
  const [sessions, setSessions] = useState<WorkSession[]>([]);

  useEffect(() => {
    setSessions(loadSessions());
  }, []);

  const summary = useMemo(() => getSummary(sessions), [sessions]);

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8">
      <section className="grid gap-4 md:grid-cols-4">
        <Metric title="Focused Minutes" value={summary.focusedMinutes} highlight />
        <Metric title="Total Logged" value={summary.totalMinutes} />
        <Metric title="Distraction Minutes" value={summary.distractionMinutes} tone="danger" />
        <Metric title="Productive Ratio" value={`${summary.productiveRatio}%`} />
      </section>

      <section className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Last 7 Days</CardTitle>
            <CardDescription>Focused minutes vs non-productive time</CardDescription>
          </CardHeader>
          <CardContent>
            <ProductivityChart sessions={sessions} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Sessions</CardTitle>
            <CardDescription>Most recent 6 entries</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {sessions.slice(0, 6).map((session) => (
              <div key={session.id} className="rounded-md border border-[#2a3441] bg-[#0d1117] p-3">
                <p className="text-sm font-medium text-white">{session.project}</p>
                <p className="text-xs text-slate-300">{getRecentSessionLabel(session)}</p>
                <p className="text-xs text-slate-400">
                  {session.category} • {session.focusedMinutes} focused / {session.durationMinutes} total min
                </p>
              </div>
            ))}
            {sessions.length === 0 ? (
              <p className="text-sm text-slate-400">No sessions yet. Start a timer or log one manually.</p>
            ) : null}
          </CardContent>
        </Card>
      </section>

      <SessionLogger onAdded={setSessions} />
    </div>
  );
}

function Metric({
  title,
  value,
  highlight,
  tone,
}: {
  title: string;
  value: number | string;
  highlight?: boolean;
  tone?: "danger";
}) {
  return (
    <Card>
      <CardContent className="p-5">
        <p className="text-sm text-slate-300">{title}</p>
        <p
          className={`mt-1 text-3xl font-semibold ${
            highlight
              ? "text-emerald-300"
              : tone === "danger"
                ? "text-rose-300"
                : "text-white"
          }`}
        >
          {value}
        </p>
      </CardContent>
    </Card>
  );
}
