import { useEffect, useRef, useState } from 'react'
import { runPageController } from '../original/controllers'
import { initOriginalData } from '../original/original-data'
import { FILE_TO_PAGE, type PageId } from '../original/pages'

interface OriginalPageViewProps {
  pageId: PageId
  html: string
  routeKey: string
  onNavigate: (page: PageId, query?: string, hash?: string) => void
}

export default function OriginalPageView({
  pageId,
  html,
  routeKey,
  onNavigate,
}: OriginalPageViewProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  const [rerenderCount, setRerenderCount] = useState(0)

  useEffect(() => {
    const onRerender = () => setRerenderCount((c) => c + 1)
    window.addEventListener('shewey:rerender', onRerender)
    return () => window.removeEventListener('shewey:rerender', onRerender)
  }, [])

  useEffect(() => {
    initOriginalData()
    const host = hostRef.current
    if (!host) return
    host.innerHTML = html
    runPageController(pageId)
  }, [pageId, html, routeKey, rerenderCount])

  function handleClick(event: React.MouseEvent<HTMLDivElement>) {
    const target = event.target as HTMLElement | null
    const anchor = target?.closest('a') as HTMLAnchorElement | null
    if (!anchor) return

    const rawHref = anchor.getAttribute('href')
    if (!rawHref) return

    // Let external links, mailto links, and download links behave normally
    if (
      rawHref.startsWith('http://') ||
      rawHref.startsWith('https://') ||
      rawHref.startsWith('mailto:') ||
      rawHref.startsWith('tel:') ||
      anchor.hasAttribute('download') ||
      anchor.getAttribute('target') === '_blank'
    ) {
      return
    }

    // Same-page hash link
    if (rawHref.startsWith('#')) {
      const id = rawHref.slice(1)
      const el = document.getElementById(id)
      if (el) {
        event.preventDefault()
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
      return
    }

    // Internal .html link (e.g. standards.html?std=MA.8.AR.2.1#top)
    const [pathAndQuery, hash = ''] = rawHref.split('#')
    const [filePart, query = ''] = pathAndQuery.split('?')
    const mapped = FILE_TO_PAGE[filePart]
    if (mapped) {
      event.preventDefault()
      onNavigate(mapped, query, hash)
    }
  }

  return (
    <div
      ref={hostRef}
      onClick={handleClick}
      className="shewey-orig"
    />
  )
}
