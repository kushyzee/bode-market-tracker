"use client"

import { useState } from "react"
import { format, parseISO } from "date-fns"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

interface ReferenceDateFormProps {
  currentDate: string
  onUpdate: (isoDate: string) => Promise<void>
}

export function ReferenceDateForm({
  currentDate,
  onUpdate,
}: ReferenceDateFormProps) {
  const [draft, setDraft] = useState(currentDate)
  const [status, setStatus] = useState<"idle" | "saving" | "saved">("idle")

  const isDirty = draft !== currentDate

  async function handleSave() {
    if (!draft) return
    setStatus("saving")
    await onUpdate(draft)
    setStatus("saved")
    setTimeout(() => setStatus("idle"), 1800)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Reference market day</CardTitle>
      </CardHeader>
      <CardContent className="pt-2">
        <p className="text-sm text-ink/70 dark:text-ink-dark/70">
          Currently anchored to{" "}
          <span className="font-medium text-ink dark:text-ink-dark">
            {format(parseISO(currentDate), "EEEE, d MMMM yyyy")}
          </span>
          . Every past and future market day is calculated from this date.
        </p>

        <div className="mt-4 flex items-center gap-2">
          <Input
            type="date"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            aria-label="Reference market day"
          />
          <Button
            onClick={handleSave}
            disabled={!isDirty || status === "saving"}
            variant="ochre"
          >
            {status === "saved" ? "Saved" : "Update"}
          </Button>
        </div>

        {isDirty && (
          <p className="mt-3 text-xs text-ink/50 dark:text-ink-dark/50">
            Updating re-anchors the entire schedule. Every market day, past and
            future, will be recalculated from this new date.
          </p>
        )}
      </CardContent>
    </Card>
  )
}
