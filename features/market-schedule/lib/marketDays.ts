import { differenceInCalendarDays, addDays, startOfDay } from "date-fns"

export const CYCLE_DAYS = 4
export const MARKET_TIMEZONE = "Africa/Lagos"

export function toCalendarDay(date: Date): Date {
  return startOfDay(date)
}

export function isMarketDay(date: Date, referenceDate: Date): boolean {
  const d = toCalendarDay(date)
  const ref = toCalendarDay(referenceDate)
  const diff = differenceInCalendarDays(d, ref)
  const mod = ((diff % CYCLE_DAYS) + CYCLE_DAYS) % CYCLE_DAYS
  return mod === 0
}

export function daysUntilNextMarketDay(
  date: Date,
  referenceDate: Date
): number {
  const d = toCalendarDay(date)
  const ref = toCalendarDay(referenceDate)
  const diff = differenceInCalendarDays(d, ref)
  const mod = ((diff % CYCLE_DAYS) + CYCLE_DAYS) % CYCLE_DAYS
  return mod === 0 ? 0 : CYCLE_DAYS - mod
}

export function getNextMarketDay(date: Date, referenceDate: Date): Date {
  const d = toCalendarDay(date)
  const daysUntil = daysUntilNextMarketDay(d, referenceDate)
  const offset = daysUntil === 0 ? CYCLE_DAYS : daysUntil
  return addDays(d, offset)
}

export function getNextMarketDayInclusive(
  date: Date,
  referenceDate: Date
): Date {
  const d = toCalendarDay(date)
  const daysUntil = daysUntilNextMarketDay(d, referenceDate)
  return addDays(d, daysUntil)
}

export function getPreviousMarketDay(date: Date, referenceDate: Date): Date {
  const d = toCalendarDay(date)
  const daysUntilNext = daysUntilNextMarketDay(d, referenceDate)
  const daysSinceLast =
    daysUntilNext === 0 ? CYCLE_DAYS : CYCLE_DAYS - daysUntilNext
  return addDays(d, -daysSinceLast)
}

export function getUpcomingMarketDays(
  date: Date,
  referenceDate: Date,
  count: number
): Date[] {
  const result: Date[] = []
  let cursor = getNextMarketDay(date, referenceDate)
  for (let i = 0; i < count; i++) {
    result.push(cursor)
    cursor = addDays(cursor, CYCLE_DAYS)
  }
  return result
}

export function getMarketDaysInRange(
  rangeStart: Date,
  rangeEnd: Date,
  referenceDate: Date
): Date[] {
  const start = toCalendarDay(rangeStart)
  const end = toCalendarDay(rangeEnd)
  const days: Date[] = []
  let cursor = start
  while (cursor <= end) {
    if (isMarketDay(cursor, referenceDate)) {
      days.push(cursor)
    }
    cursor = addDays(cursor, 1)
  }
  return days
}

export interface MarketScheduleSnapshot {
  today: Date
  isTodayMarketDay: boolean
  daysUntilNext: number
  nextMarketDay: Date
  previousMarketDay: Date
  upcoming: Date[]
}

export function getScheduleSnapshot(
  today: Date,
  referenceDate: Date,
  upcomingCount = 10
): MarketScheduleSnapshot {
  const day = toCalendarDay(today)
  const isTodayMarketDay = isMarketDay(day, referenceDate)
  const daysUntilNext = daysUntilNextMarketDay(day, referenceDate)
  const nextMarketDay = getNextMarketDayInclusive(day, referenceDate)

  const previousMarketDay = getPreviousMarketDay(day, referenceDate)
  const upcoming = getUpcomingMarketDays(day, referenceDate, upcomingCount)

  return {
    today: day,
    isTodayMarketDay,
    daysUntilNext,
    nextMarketDay,
    previousMarketDay,
    upcoming,
  }
}
