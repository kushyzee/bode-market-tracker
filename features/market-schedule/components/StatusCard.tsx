import { format } from "date-fns";
import { CycleIndicator } from "./CycleIndicator";
import { cn } from "@/lib/utils";

interface StatusCardProps {
  today: Date;
  isMarketDay: boolean;
  daysUntilNext: number;
}

export function StatusCard({ today, isMarketDay, daysUntilNext }: StatusCardProps) {
  return (
    <div
      className={cn(
        "rounded-card p-6",
        isMarketDay
          ? "bg-ochre text-paper dark:bg-ochre-dark dark:text-paper-dark"
          : "bg-indigo text-paper dark:bg-indigo-dark dark:text-paper-dark"
      )}
    >
      <p className="font-mono text-xs uppercase tracking-[0.15em] opacity-80">
        {format(today, "EEEE, d MMMM yyyy")}
      </p>

      <p className="mt-3 font-display text-3xl font-semibold leading-tight">
        {isMarketDay ? "Today is Market Day" : "Not market day today"}
      </p>

      <div className="mt-5 flex items-center justify-between">
        <CycleIndicator daysUntilNext={daysUntilNext} />
        {!isMarketDay && (
          <span className="font-mono text-sm opacity-90">
            {daysUntilNext} {daysUntilNext === 1 ? "day" : "days"} to go
          </span>
        )}
      </div>
    </div>
  );
}
