"use client";

import { parseISO } from "date-fns";
import { useMarketSchedule } from "@/features/market-schedule/hooks/useMarketSchedule";
import { MarketCalendar } from "@/features/calendar/components/MarketCalendar";

export default function CalendarPage() {
  const { snapshot, referenceDate, isLoading } = useMarketSchedule();

  if (isLoading || !snapshot || !referenceDate) {
    return (
      <div className="flex min-h-[60svh] items-center justify-center">
        <p className="font-mono text-xs text-ink/40 dark:text-ink-dark/40">Loading…</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 px-4 pt-6">
      <h1 className="font-display text-xl font-semibold">Calendar</h1>
      <MarketCalendar today={snapshot.today} referenceDate={parseISO(referenceDate.date)} />
    </div>
  );
}
