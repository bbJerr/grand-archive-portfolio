import { useEffect } from 'react'
import { site } from '../data/site'

/** Sets the document title and, when given, the meta description. */
export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | House Javier` : site.name
    if (description) {
      document
        .querySelector('meta[name="description"]')
        ?.setAttribute('content', description)
    }
  }, [title, description])
}
