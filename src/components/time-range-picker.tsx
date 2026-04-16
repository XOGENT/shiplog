"use client";

import { cn } from "@/lib/utils";

type TimeRange = "day" | "week" | "month" | "quarter" | "year";

interface TimeRangePickerProps {
  value: TimeRange;
  onChange: (range: TimeRange) => void;
  className?: string;
}

const ranges: { value: TimeRange; label: string }[] = [
  { value: "day", label: "Today" },
  { value: "week", label: "This Week" },
  { value: "month", label: "This Month" },
  { value: "quarter", label: "90 Days" },
  { value: "year", label: "This Year" },
];

export function TimeRangePicker({
  value,
  onChange,
  className,
}: TimeRangePickerProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-lg bg-muted/50 p-1 gap-0.5",
        className
      )}
    >
      {ranges.map((range) => (
        <button
          key={range.value}
          onClick={() => onChange(range.value)}
          className={cn(
            "rounded-md px-3 py-1.5 text-xs font-medium transition-all duration-200",
            value === range.value
              ? "bg-background text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          {range.label}
        </button>
      ))}
    </div>
  );
}
