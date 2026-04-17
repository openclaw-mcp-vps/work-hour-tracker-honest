"use client";

import { useEffect, useMemo, useState } from "react";

import { ProductivityChart } from "@/components/ProductivityChart";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getSummary } from "@/lib/analytics";
import { loadSessions } from "@/lib/session-storage";
import type { WorkSession } from "@/types/session";

export default function ReportsPage() {
  const [sessions, setSessions] = useState<WorkSession[]>([]);

  useEffect(() => {
    setSessions(loadSessions());
  }, []);

  const summary = useMemo(() => getSummary(sessions), [sessions]);

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8">
      <Card>
        <CardHeader>
          <CardTitle>Honest Productivity Report</CardTitle>
          <CardDescription>
            This report helps you estimate based on actual focused throughput, not calendar occupancy.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ProductivityChart sessions={sessions} />
        </CardContent>
      </Card>

      <section className="grid gap-4 md:grid-cols-2">
        <InsightCard
          title="Focused Output"
          value={`${summary.focusedMinutes} min`}
          detail="Minutes likely tied to meaningful deliverables"
          tone="good"
        />
        <InsightCard
          title="Non-Productive Time"
          value={`${Math.max(summary.totalMinutes - summary.focusedMinutes, 0)} min`}
          detail="Meetings, context switching, admin, and breaks"
          tone="bad"
        />
        <InsightCard
          title="Meetings"
          value={`${summary.meetingMinutes} min`}
          detail="Synchronous collaboration cost"
        />
        <InsightCard
          title="Busywork"
          value={`${summary.busyworkMinutes} min`}
          detail="Operational tasks that often feel productive but do not ship value"
        />
      </section>

      <Card>
        <CardHeader>
          <CardTitle>Planning Guidance</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-slate-300">
          <p>
            Base weekly commitments on focused minutes only. A common adjustment is multiplying raw estimates by {" "}
            <span className="font-semibold text-white">1.6 to 2.2</span> for realistic delivery.
          </p>
          <p>
            If productive ratio is below 50%, reduce meeting load before extending workday length.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

function InsightCard({
  title,
  value,
  detail,
  tone,
}: {
  title: string;
  value: string;
  detail: string;
  tone?: "good" | "bad";
}) {
  return (
    <Card>
      <CardContent className="p-5">
        <p className="text-sm text-slate-300">{title}</p>
        <p
          className={`mt-1 text-3xl font-semibold ${tone === "good" ? "text-emerald-300" : tone === "bad" ? "text-rose-300" : "text-white"}`}
        >
          {value}
        </p>
        <p className="mt-2 text-sm text-slate-400">{detail}</p>
      </CardContent>
    </Card>
  );
}
