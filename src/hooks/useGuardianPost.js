import { createContext, useContext } from 'react'

const LUCK = 0.45
const PERCHES = { '/': 'terrace', '/about': 'rail', '/projects': 'shelf', '/academy': 'balcony' }

/** Where the cat lies on this visit to a page: usually nowhere. */
export function choosePerch(pathname) {
  if (Math.random() > LUCK) return null
  const own = PERCHES[pathname]
  return own && Math.random() < 0.6 ? own : 'footer'
}

export const GuardianPost = createContext(null)
export const useGuardianPost = () => useContext(GuardianPost)
