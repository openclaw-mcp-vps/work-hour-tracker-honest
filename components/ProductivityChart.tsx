"use client";

import { useMemo } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { buildDailyProductiveSeries, categoryLabels, summarizeSessions } from "@/lib/session-tracker";
import { useSessionStore } from "@/lib/use-session-store";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const chartColors = ["#3fb950", "#1f6feb", "#d29922", "#f85149", "#8957e5", "#2ea043", "#7d8590"];

export function ProductivityChart() {
  const sessions = useSessionStore((state) => state.sessions);

  const summary = useMemo(() => summarizeSessions(sessions), [sessions]);
  const dailySeries = useMemo(() => buildDailyProductiveSeries(sessions, 7), [sessions]);

  const pieData = summary.categoryBreakdown.map((item) => ({
    name: categoryLabels[item.category],
    value: item.minutes
  }));

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Where Your Time Actually Went</CardTitle>
          <CardDescription>
            Category split based on tracked sessions. Useful for billing and planning conversations.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {pieData.length === 0 ? (
            <p className="text-sm text-[var(--muted)]">No data yet. Start a session or add one manually.</p>
          ) : (
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} dataKey="value" nameKey="name" innerRadius={65} outerRadius={100} paddingAngle={2}>
                    {pieData.map((entry, index) => (
                      <Cell key={entry.name} fill={chartColors[index % chartColors.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      borderRadius: 8,
                      border: "1px solid #30363d",
                      background: "#161b22",
                      color: "#e6edf3"
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
          <div className="mt-4 grid gap-2 text-sm text-[var(--muted)]">
            {summary.categoryBreakdown.map((item, index) => (
              <div key={item.category} className="flex items-center justify-between rounded-md bg-[#0f141c] px-3 py-2">
                <div className="flex items-center gap-2">
                  <span
                    className="inline-block h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: chartColors[index % chartColors.length] }}
                  />
                  <span>{categoryLabels[item.category]}</span>
                </div>
                <span>{item.minutes}m</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>7-Day Productive Trend</CardTitle>
          <CardDescription>Deep work trend versus total logged minutes per day.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dailySeries}>
                <CartesianGrid strokeDasharray="3 3" stroke="#21262d" />
                <XAxis dataKey="day" stroke="#8b949e" />
                <YAxis stroke="#8b949e" />
                <Tooltip
                  contentStyle={{
                    borderRadius: 8,
                    border: "1px solid #30363d",
                    background: "#161b22",
                    color: "#e6edf3"
                  }}
                />
                <Bar dataKey="productiveMinutes" name="Productive" fill="#3fb950" radius={[6, 6, 0, 0]} />
                <Bar dataKey="totalMinutes" name="Total" fill="#1f6feb" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
