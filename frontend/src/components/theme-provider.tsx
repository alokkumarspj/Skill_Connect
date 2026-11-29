'use client'

import * as React from 'react'
import { createContext, useContext, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'

type Theme = 'dark' | 'light'

type ThemeState = {
  theme: Theme
  setTheme: (theme: Theme) => void
  toggle: () => void
}

const STORAGE_KEY = 'skillconnect-theme'

const ThemeContext = createContext<ThemeState | null>(null)

function readStored(storageKey: string, fallback: Theme): Theme {
  if (typeof window === 'undefined') return fallback
  try {
    const v = localStorage.getItem(storageKey)
    return v === 'light' || v === 'dark' ? v : fallback
  } catch {
    return fallback
  }
}

/**
 * SkillConnect Theme Provider. The choice is a `dark` class on
 * <html>, kept in localStorage.
 */
export function ThemeProvider({
  children,
  defaultTheme = 'dark',
  storageKey = STORAGE_KEY,
}: {
  children: React.ReactNode
  defaultTheme?: Theme
  storageKey?: string
}) {
  // The server cannot see localStorage, so start from the default and read
  // the stored choice after mount. ThemeScript has already set the class,
  // so nothing flashes in between.
  const [theme, setThemeState] = useState<Theme>(defaultTheme)

  useEffect(() => {
    setThemeState(readStored(storageKey, defaultTheme))
  }, [storageKey, defaultTheme])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.documentElement.style.colorScheme = theme
  }, [theme])

  const setTheme = useCallback(
    (next: Theme) => {
      try {
        localStorage.setItem(storageKey, next)
      } catch {
        // Private windows can refuse storage; the theme still applies.
      }
      setThemeState(next)
    },
    [storageKey],
  )

  const value = useMemo(
    () => ({ theme, setTheme, toggle: () => setTheme(theme === 'dark' ? 'light' : 'dark') }),
    [theme, setTheme],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used inside <ThemeProvider>')
  return ctx
}

/**
 * Sets the class before first paint. Put it in <head> (Next.js: in the root
 * layout, with `suppressHydrationWarning` on <html>). In a Vite app, the same
 * script can go straight into index.html.
 */
export function ThemeScript({ defaultTheme = 'dark', storageKey = STORAGE_KEY }: { defaultTheme?: Theme; storageKey?: string }) {
  const code = `(function(){try{var t=localStorage.getItem(${JSON.stringify(storageKey)});if(t!=='light'&&t!=='dark')t=${JSON.stringify(defaultTheme)};document.documentElement.classList.toggle('dark',t==='dark');document.documentElement.style.colorScheme=t}catch(e){}})()`
  return <script dangerouslySetInnerHTML={{ __html: code }} />
}
