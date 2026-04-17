"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { WorkSession } from "@/types/session";
import { getDailySeries } from "@/lib/analytics";

interface ProductivityChartProps {
  sessions: WorkSession[];
}

export function ProductivityChart({ sessions }: ProductivityChartProps) {
  const data = getDailySeries(sessions, 7);

  return (
    <div className="h-[280px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2a3441" />
          <XAxis dataKey="day" stroke="#9fb0c2" tickLine={false} axisLine={false} />
          <YAxis stroke="#9fb0c2" tickLine={false} axisLine={false} />
          <Tooltip
            cursor={{ fill: "#11161e" }}
            contentStyle={{
              background: "#0d1117",
              border: "1px solid #2a3441",
              borderRadius: "10px",
            }}
          />
          <Bar dataKey="focused" stackId="a" fill="#34d399" radius={[8, 8, 0, 0]} />
          <Bar dataKey="nonProductive" stackId="a" fill="#fb7185" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
