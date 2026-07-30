"use client"

import { useMarketSchedule } from "@/features/market-schedule/hooks/useMarketSchedule"
import { ReferenceDateForm } from "@/features/market-schedule/components/ReferenceDateForm"
import { useTheme } from "@/components/ThemeProvider"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const THEME_OPTIONS = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
] as const

export default function SettingsPage() {
  const { referenceDate, isLoading, updateReferenceDate } = useMarketSchedule()
  const { theme, setTheme } = useTheme()

  return (
    <div className="flex flex-col gap-4 px-4 pt-6">
      <h1 className="font-display text-xl font-semibold">Settings</h1>

      {!isLoading && referenceDate && (
        <ReferenceDateForm
          currentDate={referenceDate.date}
          onUpdate={(isoDate) => updateReferenceDate(isoDate)}
        />
      )}

      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
        </CardHeader>
        <CardContent className="pt-2">
          <div className="flex gap-2">
            {THEME_OPTIONS.map((opt) => (
              <Button
                key={opt.value}
                variant={theme === opt.value ? "default" : "outline"}
                size="sm"
                onClick={() => setTheme(opt.value)}
                className={cn("flex-1")}
              >
                {opt.label}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>About</CardTitle>
        </CardHeader>
        <CardContent className="pt-2 text-sm text-ink/60 dark:text-ink-dark/60">
          <p>
            Bode Market runs on a 4-day cycle. This app works fully offline once
            installed; nothing here needs a network connection.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
