import { format } from "date-fns";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

interface PrevNextCardsProps {
  previousMarketDay: Date;
  nextMarketDay: Date;
}

export function PrevNextCards({ previousMarketDay, nextMarketDay }: PrevNextCardsProps) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <Card>
        <CardHeader>
          <CardTitle>Previous</CardTitle>
        </CardHeader>
        <CardContent className="pt-2">
          <p className="font-display text-lg font-medium">
            {format(previousMarketDay, "d MMM")}
          </p>
          <p className="text-xs text-ink/50 dark:text-ink-dark/50">
            {format(previousMarketDay, "EEEE")}
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Next</CardTitle>
        </CardHeader>
        <CardContent className="pt-2">
          <p className="font-display text-lg font-medium">{format(nextMarketDay, "d MMM")}</p>
          <p className="text-xs text-ink/50 dark:text-ink-dark/50">
            {format(nextMarketDay, "EEEE")}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
