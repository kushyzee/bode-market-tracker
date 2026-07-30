import { format, differenceInCalendarDays } from "date-fns";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

interface UpcomingListProps {
  today: Date;
  upcoming: Date[];
}

export function UpcomingList({ today, upcoming }: UpcomingListProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Upcoming market days</CardTitle>
      </CardHeader>
      <CardContent className="pt-2">
        <ul className="divide-y divide-line dark:divide-line-dark">
          {upcoming.map((date) => {
            const daysAway = differenceInCalendarDays(date, today);
            return (
              <li key={date.toISOString()} className="flex items-center justify-between py-3">
                <div>
                  <p className="font-medium">{format(date, "EEEE, d MMMM")}</p>
                  <p className="text-xs text-ink/50 dark:text-ink-dark/50">
                    {format(date, "yyyy")}
                  </p>
                </div>
                <span className="font-mono text-xs text-indigo dark:text-indigo-dark">
                  in {daysAway}d
                </span>
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}
