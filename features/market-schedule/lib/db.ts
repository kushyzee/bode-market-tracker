import Dexie, { type EntityTable } from "dexie"

export interface ReferenceDateRecord {
  id?: number
  date: string
  setAt: number
  note?: string
}

export interface SettingsRecord {
  id: "settings"
  theme: "light" | "dark" | "system"
}

class BodeMarketDB extends Dexie {
  referenceDates!: EntityTable<ReferenceDateRecord, "id">
  settings!: EntityTable<SettingsRecord, "id">

  constructor() {
    super("bode-market-tracker")
    this.version(1).stores({
      referenceDates: "++id, setAt",
      settings: "id",
    })
  }
}

export const db = new BodeMarketDB()

export const DEFAULT_REFERENCE_DATE = "2026-07-28" // Tue, 28 Jul 2026

export async function ensureSeeded(): Promise<void> {
  const count = await db.referenceDates.count()
  if (count === 0) {
    await db.referenceDates.add({
      date: DEFAULT_REFERENCE_DATE,
      setAt: Date.now(),
      note: "Initial seed",
    })
  }
  const settings = await db.settings.get("settings")
  if (!settings) {
    await db.settings.put({ id: "settings", theme: "system" })
  }
}

/** Returns the currently active reference date record (most recently set). */
export async function getActiveReferenceDate(): Promise<ReferenceDateRecord> {
  await ensureSeeded()
  const latest = await db.referenceDates.orderBy("setAt").last()
  if (!latest) {
    throw new Error("No reference date found after seeding.")
  }
  return latest
}

export async function setReferenceDate(
  isoDate: string,
  note?: string
): Promise<void> {
  await db.referenceDates.add({
    date: isoDate,
    setAt: Date.now(),
    note,
  })
}
