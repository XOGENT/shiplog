"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { cn } from "@/lib/utils";

interface ChartData {
  date: string;
  commits: number;
  prs: number;
  reviews: number;
}

interface ActivityChartProps {
  data: ChartData[];
  className?: string;
}

export function ActivityChart({ data, className }: ActivityChartProps) {
  return (
    <div className={cn("h-64 w-full", className)}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
          <defs>
            <linearGradient id="colorCommits" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="oklch(0.55 0.25 265)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="oklch(0.55 0.25 265)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorPRs" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="oklch(0.65 0.2 155)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="oklch(0.65 0.2 155)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorReviews" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="oklch(0.7 0.18 50)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="oklch(0.7 0.18 50)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" className="stroke-border/30" />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 10 }}
            className="text-muted-foreground"
            tickFormatter={(value) => {
              const d = new Date(value);
              return `${d.getMonth() + 1}/${d.getDate()}`;
            }}
          />
          <YAxis
            tick={{ fontSize: 10 }}
            className="text-muted-foreground"
            allowDecimals={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "oklch(0.15 0.025 265)",
              border: "1px solid oklch(0.25 0.03 265)",
              borderRadius: "0.5rem",
              fontSize: "0.75rem",
              color: "oklch(0.95 0.01 265)",
            }}
          />
          <Area
            type="monotone"
            dataKey="commits"
            stroke="oklch(0.55 0.25 265)"
            fill="url(#colorCommits)"
            strokeWidth={2}
          />
          <Area
            type="monotone"
            dataKey="prs"
            stroke="oklch(0.65 0.2 155)"
            fill="url(#colorPRs)"
            strokeWidth={2}
          />
          <Area
            type="monotone"
            dataKey="reviews"
            stroke="oklch(0.7 0.18 50)"
            fill="url(#colorReviews)"
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
