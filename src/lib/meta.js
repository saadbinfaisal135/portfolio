import { useEffect } from 'react'

export function usePageMeta(title, description) {
  useEffect(() => {
    if (title) document.title = title
    const m = document.querySelector('meta[name="description"]')
    if (m && description) m.setAttribute('content', description)
    const og = document.querySelector('meta[property="og:title"]')
    if (og && title) og.setAttribute('content', title)
  }, [title, description])
}
