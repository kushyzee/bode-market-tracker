"use client"

import { useLiveQuery } from "dexie-react-hooks"
import { createContext, useContext, useEffect } from "react"
import { db, ensureSeeded } from "@/features/market-schedule/lib/db"

type Theme = "light" | "dark" | "system"

interface ThemeContextValue {
  theme: Theme
  setTheme: (theme: Theme) => void
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "system",
  setTheme: () => {},
})

export function useTheme() {
  return useContext(ThemeContext)
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const settings = useLiveQuery(() => db.settings.get("settings"), [])
  const theme = settings?.theme ?? "system"

  useEffect(() => {
    void ensureSeeded()
  }, [])

  useEffect(() => {
    const root = document.documentElement
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)")

    function applyTheme(t: Theme) {
      const shouldBeDark =
        t === "dark" || (t === "system" && prefersDark.matches)
      root.classList.toggle("dark", shouldBeDark)
    }

    applyTheme(theme)

    if (theme === "system") {
      const listener = () => applyTheme("system")
      prefersDark.addEventListener("change", listener)
      return () => prefersDark.removeEventListener("change", listener)
    }
  }, [theme])

  async function setTheme(next: Theme) {
    await db.settings.put({ id: "settings", theme: next })
  }

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
