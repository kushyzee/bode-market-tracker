import { CYCLE_DAYS } from "@/features/market-schedule/lib/marketDays"
import { cn } from "@/lib/utils"

interface CycleIndicatorProps {
  daysUntilNext: number // 0..CYCLE_DAYS-1
  className?: string
}

export function CycleIndicator({
  daysUntilNext,
  className,
}: CycleIndicatorProps) {
  const daysSinceLast = (CYCLE_DAYS - daysUntilNext) % CYCLE_DAYS

  return (
    <div
      className={cn("flex items-center gap-2.5", className)}
      role="img"
      aria-label={`Day ${daysSinceLast + 1} of the ${CYCLE_DAYS}-day market cycle`}
    >
      {Array.from({ length: CYCLE_DAYS }).map((_, i) => {
        const isToday = i === daysSinceLast
        const isPast = i < daysSinceLast
        return (
          <span
            key={i}
            className={cn(
              "size-2.5 rounded-full border transition-colors",
              isToday &&
                "scale-125 border-ochre bg-ochre dark:border-ochre-dark dark:bg-ochre-dark",
              isPast && !isToday && "border-indigo-soft bg-indigo-soft",
              !isToday &&
                !isPast &&
                "border-line bg-transparent dark:border-line-dark"
            )}
          />
        )
      })}
    </div>
  )
}
