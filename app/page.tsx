"use client";

import { useMarketSchedule } from "@/features/market-schedule/hooks/useMarketSchedule";
import { StatusCard } from "@/features/market-schedule/components/StatusCard";
import { PrevNextCards } from "@/features/market-schedule/components/PrevNextCards";
import { UpcomingList } from "@/features/market-schedule/components/UpcomingList";

export default function DashboardPage() {
  const { snapshot, isLoading } = useMarketSchedule(10);

  if (isLoading || !snapshot) {
    return (
      <div className="flex min-h-[60svh] items-center justify-center">
        <p className="font-mono text-xs text-ink/40 dark:text-ink-dark/40">Loading…</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 px-4 pt-6">
      <StatusCard
        today={snapshot.today}
        isMarketDay={snapshot.isTodayMarketDay}
        daysUntilNext={snapshot.daysUntilNext}
      />
      <PrevNextCards
        previousMarketDay={snapshot.previousMarketDay}
        nextMarketDay={snapshot.nextMarketDay}
      />
      <UpcomingList today={snapshot.today} upcoming={snapshot.upcoming} />
    </div>
  );
}
