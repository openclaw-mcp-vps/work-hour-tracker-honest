"use client";

import { useMemo } from "react";
import { ArrowDownRight, ArrowUpRight, Target, TimerIcon } from "lucide-react";
import { buildCurrentWeekComparison, formatMinutes } from "@/lib/session-tracker";
import { useSessionStore } from "@/lib/use-session-store";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

function deltaLabel(current: number, previous: number): string {
  if (previous === 0 && current === 0) {
    return "No change";
  }
  if (previous === 0) {
    return "New tracking baseline";
  }

  const delta = ((current - previous) / previous) * 100;
  const direction = delta >= 0 ? "+" : "";
  return `${direction}${delta.toFixed(1)}% vs last week`;
}

export function WeeklyReport() {
  const sessions = useSessionStore((state) => state.sessions);

  const comparison = useMemo(() => buildCurrentWeekComparison(sessions), [sessions]);
  const thisWeek = comparison.thisWeek;
  const lastWeek = comparison.lastWeek;

  const ratioUp = thisWeek.productiveRatio >= lastWeek.productiveRatio;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Weekly Honesty Report</CardTitle>
        <CardDescription>
          Compare this week to last week with no vanity metrics. These numbers are based only on sessions you tracked.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg border border-[var(--border)] bg-[#0f141c] p-4">
            <p className="text-xs uppercase tracking-[0.12em] text-[var(--muted)]">Total Logged</p>
            <p className="mt-2 text-2xl font-semibold">{formatMinutes(thisWeek.totalMinutes)}</p>
            <p className="mt-1 text-xs text-[var(--muted)]">
              {deltaLabel(thisWeek.totalMinutes, lastWeek.totalMinutes)}
            </p>
          </div>

          <div className="rounded-lg border border-[var(--border)] bg-[#0f141c] p-4">
            <p className="text-xs uppercase tracking-[0.12em] text-[var(--muted)]">Productive Time</p>
            <p className="mt-2 text-2xl font-semibold text-[var(--accent)]">{formatMinutes(thisWeek.productiveMinutes)}</p>
            <p className="mt-1 text-xs text-[var(--muted)]">
              {deltaLabel(thisWeek.productiveMinutes, lastWeek.productiveMinutes)}
            </p>
          </div>

          <div className="rounded-lg border border-[var(--border)] bg-[#0f141c] p-4">
            <p className="text-xs uppercase tracking-[0.12em] text-[var(--muted)]">Productive Ratio</p>
            <div className="mt-2 flex items-center gap-2">
              <p className="text-2xl font-semibold">{thisWeek.productiveRatio.toFixed(1)}%</p>
              {ratioUp ? (
                <ArrowUpRight className="h-4 w-4 text-[var(--accent)]" />
              ) : (
                <ArrowDownRight className="h-4 w-4 text-[var(--danger)]" />
              )}
            </div>
            <p className="mt-1 text-xs text-[var(--muted)]">{deltaLabel(thisWeek.productiveRatio, lastWeek.productiveRatio)}</p>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-[var(--border)] bg-[#0f141c] p-4 text-sm text-[var(--muted)]">
            <p className="mb-2 flex items-center gap-2 font-medium text-[var(--foreground)]">
              <Target className="h-4 w-4 text-[var(--accent)]" />
              Interpretation
            </p>
            {thisWeek.productiveRatio >= 60
              ? "You are protecting enough focused time to sustain output. Keep meetings and busywork tightly bounded."
              : "Your productive ratio is below 60%. That usually means your week is being consumed by meetings, ad hoc requests, or context switching."}
          </div>

          <div className="rounded-lg border border-[var(--border)] bg-[#0f141c] p-4 text-sm text-[var(--muted)]">
            <p className="mb-2 flex items-center gap-2 font-medium text-[var(--foreground)]">
              <TimerIcon className="h-4 w-4 text-[#79c0ff]" />
              Planning Tip
            </p>
            Plan next week based on productive hours, not total desk time. If you logged 18 productive hours, estimate with 18,
            not 40.
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
