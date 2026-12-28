import { useEffect } from 'react'

const SITE_URL = 'https://kethartiventures.com'

function setMetaTag(selector, attrName, attrValue, content) {
  let el = document.querySelector(selector)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attrName, attrValue)
    document.head.appendChild(el)
  }
  const prev = el.getAttribute('content')
  el.setAttribute('content', content)
  return { el, prev }
}

export function useSeo({ title, description, path = '/', noindex = false }) {
  useEffect(() => {
    const prevTitle = document.title
    if (title) document.title = title

    const updates = []
    if (description) {
      updates.push(setMetaTag('meta[name="description"]', 'name', 'description', description))
      updates.push(setMetaTag('meta[property="og:description"]', 'property', 'og:description', description))
      updates.push(setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description))
    }
    if (title) {
      updates.push(setMetaTag('meta[property="og:title"]', 'property', 'og:title', title))
      updates.push(setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title))
    }
    updates.push(
      setMetaTag(
        'meta[name="robots"]',
        'name',
        'robots',
        noindex ? 'noindex, nofollow' : 'index, follow'
      )
    )

    const canonicalUrl = `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    const prevCanonical = canonical.getAttribute('href')
    canonical.setAttribute('href', canonicalUrl)

    const ogUrl = setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl)
    updates.push(ogUrl)

    return () => {
      document.title = prevTitle
      updates.forEach(({ el, prev }) => {
        if (prev !== null) el.setAttribute('content', prev)
      })
      if (prevCanonical !== null) canonical.setAttribute('href', prevCanonical)
    }
  }, [title, description, path, noindex])
}
