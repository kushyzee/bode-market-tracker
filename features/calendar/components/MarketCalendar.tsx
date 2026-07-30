"use client";

import { useMemo, useState } from "react";
import { format, addMonths, subMonths, isSameMonth, isSameDay } from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { buildMonthGrid } from "@/features/calendar/lib/calendarUtils";
import { isMarketDay } from "@/features/market-schedule/lib/marketDays";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface MarketCalendarProps {
  today: Date;
  referenceDate: Date;
}

const WEEKDAY_LABELS = ["S", "M", "T", "W", "T", "F", "S"];

export function MarketCalendar({ today, referenceDate }: MarketCalendarProps) {
  const [visibleMonth, setVisibleMonth] = useState(today);

  const days = useMemo(() => buildMonthGrid(visibleMonth), [visibleMonth]);

  return (
    <div className="rounded-card border border-line p-4 dark:border-line-dark">
      <div className="flex items-center justify-between px-1 pb-3">
        <Button
          variant="ghost"
          size="icon"
          aria-label="Previous month"
          onClick={() => setVisibleMonth((m) => subMonths(m, 1))}
        >
          <ChevronLeft className="size-4" />
        </Button>
        <p className="font-display text-base font-medium">{format(visibleMonth, "MMMM yyyy")}</p>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Next month"
          onClick={() => setVisibleMonth((m) => addMonths(m, 1))}
        >
          <ChevronRight className="size-4" />
        </Button>
      </div>

      <div className="grid grid-cols-7 gap-y-1 text-center">
        {WEEKDAY_LABELS.map((label, i) => (
          <span
            key={i}
            className="pb-2 font-mono text-[10px] uppercase tracking-wider text-ink/40 dark:text-ink-dark/40"
          >
            {label}
          </span>
        ))}

        {days.map((day) => {
          const inMonth = isSameMonth(day, visibleMonth);
          const marketDay = isMarketDay(day, referenceDate);
          const isToday = isSameDay(day, today);

          return (
            <div key={day.toISOString()} className="flex items-center justify-center py-1">
              <span
                className={cn(
                  "flex size-9 items-center justify-center rounded-full text-sm",
                  !inMonth && "text-ink/25 dark:text-ink-dark/25",
                  inMonth && !marketDay && "text-ink dark:text-ink-dark",
                  marketDay && inMonth && "bg-ochre-soft font-medium text-ink dark:bg-ochre-dark/30 dark:text-ink-dark",
                  isToday && "ring-2 ring-indigo dark:ring-indigo-dark"
                )}
              >
                {format(day, "d")}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
