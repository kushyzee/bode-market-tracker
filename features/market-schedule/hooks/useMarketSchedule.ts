"use client"

import { useLiveQuery } from "dexie-react-hooks"
import { useEffect, useMemo, useState } from "react"
import { parseISO } from "date-fns"
import {
  db,
  ensureSeeded,
  setReferenceDate as persistReferenceDate,
} from "@/features/market-schedule/lib/db"
import {
  getScheduleSnapshot,
  toCalendarDay,
} from "@/features/market-schedule/lib/marketDays"

function useToday(): Date {
  const [today, setToday] = useState(() => toCalendarDay(new Date()))

  useEffect(() => {
    const msUntilMidnight =
      new Date(
        today.getFullYear(),
        today.getMonth(),
        today.getDate() + 1
      ).getTime() - Date.now()
    const timer = setTimeout(
      () => setToday(toCalendarDay(new Date())),
      msUntilMidnight + 1000
    )
    return () => clearTimeout(timer)
  }, [today])

  return today
}

export function useMarketSchedule(upcomingCount = 10) {
  useEffect(() => {
    void ensureSeeded()
  }, [])

  const today = useToday()

  const activeReference = useLiveQuery(
    () => db.referenceDates.orderBy("setAt").last(),
    []
  )

  const snapshot = useMemo(() => {
    if (!activeReference) return null
    const referenceDate = parseISO(activeReference.date)
    return getScheduleSnapshot(today, referenceDate, upcomingCount)
  }, [today, activeReference, upcomingCount])

  return {
    isLoading: activeReference === undefined,
    referenceDate: activeReference ?? null,
    snapshot,
    updateReferenceDate: persistReferenceDate,
  }
}
