import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

import { readJson, writeJson } from './storage'

const KEY = 'plinth:saved-projects'

type Saved = { saved: string[]; isSaved: (slug: string) => boolean; toggle: (slug: string) => boolean; clear: () => void }
const SavedContext = createContext<Saved | null>(null)

/** Projects the visitor has pinned, kept in localStorage across reloads. */
export function SavedProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState<string[]>(() => readJson<string[]>(KEY, []).filter((s) => typeof s === 'string'))
  useEffect(() => writeJson(KEY, saved), [saved])
  const toggle = useCallback(
    (slug: string) => {
      const added = !saved.includes(slug)
      setSaved((list) => (added ? [...list.filter((s) => s !== slug), slug] : list.filter((s) => s !== slug)))
      return added
    },
    [saved],
  )
  const value = useMemo<Saved>(
    () => ({ saved, isSaved: (slug) => saved.includes(slug), toggle, clear: () => setSaved([]) }),
    [saved, toggle],
  )
  return <SavedContext.Provider value={value}>{children}</SavedContext.Provider>
}

export function useSaved() {
  const ctx = useContext(SavedContext)
  if (!ctx) throw new Error('useSaved must be used inside SavedProvider')
  return ctx
}
