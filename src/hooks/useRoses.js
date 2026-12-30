import { useSyncExternalStore } from 'react'
import { roseNotes } from '../data/secrets'

const KEY = 'golden-roses'
const listeners = new Set()

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY)) ?? []
    return Object.keys(roseNotes).filter((id) => saved.includes(id))
  } catch {
    return []
  }
}

let found = load()

function pick(id) {
  if (found.includes(id)) return
  found = [...found, id]
  try {
    localStorage.setItem(KEY, JSON.stringify(found))
  } catch {
    // Storage may be blocked; the roses then last for this visit only.
  }
  listeners.forEach((listener) => listener())
}

function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/** The golden roses found so far, remembered between visits. */
export function useRoses() {
  return { found: useSyncExternalStore(subscribe, () => found), pick }
}
