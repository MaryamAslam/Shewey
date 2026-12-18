import { useEffect } from 'react'
import Logo from './Logo'
import type { PageId } from '../original/pages'

export type NavItemId = PageId

export interface NavItem {
  id: NavItemId
  label: string
  group: 'overview' | 'standards' | 'ai' | 'support'
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', group: 'overview' },
  { id: 'about', label: 'About', group: 'overview' },
  { id: 'standards-hub', label: 'Standards Hub', group: 'standards' },
  { id: 'standards', label: 'Standards Explorer', group: 'standards' },
  { id: 'misconceptions', label: 'Misconception Library', group: 'standards' },
  { id: 'scaffolds', label: 'Scaffold Workbench', group: 'standards' },
  { id: 'ai-hub', label: 'AI Hub', group: 'ai' },
  { id: 'ai-studio', label: 'Prompt Studio', group: 'ai' },
  { id: 'pathway', label: 'PD Pathway', group: 'support' },
  { id: 'resources', label: 'Resources', group: 'support' },
  { id: 'design', label: 'Design Standards', group: 'support' },
]

const GROUPS: { id: NavItem['group']; label: string }[] = [
  { id: 'overview', label: 'OVERVIEW' },
  { id: 'standards', label: 'STANDARDS HUB' },
  { id: 'ai', label: 'AI HUB' },
  { id: 'support', label: 'PATHWAY & RESEARCH' },
]

function NavIcon({ id }: { id: NavItemId }) {
  const common = {
    width: 16,
    height: 16,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
  }
  switch (id) {
    case 'home':
      return (
        <svg {...common}>
          <path d="M3 10.5 12 3l9 7.5" />
          <path d="M5.5 9.5V20h13V9.5" />
          <path d="M9.5 20v-5.5h5V20" />
        </svg>
      )
    case 'about':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="m15.2 8.8-2.1 5.3-5.3 2.1 2.1-5.3 5.3-2.1Z" />
        </svg>
      )
    case 'standards-hub':
      return (
        <svg {...common}>
          <rect x="3.5" y="3.5" width="7" height="7" rx="1.2" />
          <rect x="13.5" y="3.5" width="7" height="7" rx="1.2" />
          <rect x="3.5" y="13.5" width="7" height="7" rx="1.2" />
          <path d="M13.5 17h7M17 13.5v7" />
        </svg>
      )
    case 'standards':
      return (
        <svg {...common}>
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="m15.5 15.5 5 5" />
          <path d="M8 10.5h5M10.5 8v5" />
        </svg>
      )
    case 'misconceptions':
      return (
        <svg {...common}>
          <path d="M4 19h16" />
          <path d="M6 15c2-6 5-10 8-6 1.8 2.4 3.2 2 5-3" />
          <circle cx="14" cy="9" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'scaffolds':
      return (
        <svg {...common}>
          <path d="M4 19h5v-4h5v-4h6V6" />
          <path d="M4 19V5" />
        </svg>
      )
    case 'ai-hub':
      return (
        <svg {...common}>
          <path d="M12 3c0 5.2 3.8 9 9 9-5.2 0-9 3.8-9 9 0-5.2-3.8-9-9-9 5.2 0 9-3.8 9-9Z" />
          <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'ai-studio':
      return (
        <svg {...common}>
          <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
          <path d="m8 10 3 2.5L8 15" />
          <path d="M13 15h3.5" />
        </svg>
      )
    case 'pathway':
      return (
        <svg {...common}>
          <circle cx="6.5" cy="7.5" r="2.5" />
          <circle cx="17.5" cy="7.5" r="2.5" />
          <circle cx="12" cy="17.5" r="2.5" />
          <path d="M8.8 8.7 15.2 8.7M7.8 9.7l3 5.5M16.2 9.7l-3 5.5" />
        </svg>
      )
    case 'resources':
      return (
        <svg {...common}>
          <path d="M4.5 5.5A2.5 2.5 0 0 1 7 3h12.5v16.5H7A2.5 2.5 0 0 0 4.5 22V5.5Z" />
          <path d="M4.5 19.5A2.5 2.5 0 0 1 7 17h12.5" />
          <path d="M9 7.5h6M9 11h4.5" />
        </svg>
      )
    case 'design':
      return (
        <svg {...common}>
          <path d="M4 20 20 4" />
          <path d="M5.5 7.5 8 5l11 11-2.5 2.5z" />
          <path d="M14 4h6v6" />
        </svg>
      )
  }
}

interface SidebarProps {
  activeId: NavItemId
  mobileOpen: boolean
  onToggleMobile: () => void
  onCloseMobile: () => void
  onSelectNav: (id: NavItemId) => void
}

export default function Sidebar({
  activeId,
  mobileOpen,
  onToggleMobile,
  onCloseMobile,
  onSelectNav,
}: SidebarProps) {
  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCloseMobile()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen, onCloseMobile])

  const navContent = (
    <div className="flex h-full flex-col justify-between px-3.5 py-4">
      <div>
        <div className="flex items-center justify-between px-1.5 pb-3">
          <Logo
            onClick={(event) => {
              event?.preventDefault()
              onSelectNav('home')
              onCloseMobile()
            }}
          />
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="grid size-10 cursor-pointer place-items-center rounded-md border border-line text-xl text-ink hover:bg-paper lg:hidden"
          >
            ×
          </button>
        </div>

        <nav aria-label="Main navigation" className="space-y-2.5">
          {GROUPS.map((group) => {
            const items = NAV_ITEMS.filter((item) => item.group === group.id)
            return (
              <div key={group.id}>
                <p className="px-2.5 pb-1 font-mono text-[9.5px] font-bold tracking-[.18em] text-copy/70">
                  {group.label}
                </p>
                <div className="space-y-0.5">
                  {items.map((item) => {
                    const isActive = activeId === item.id
                    const href = item.id === 'home' ? './' : `?page=${item.id}`
                    return (
                      <a
                        key={item.id}
                        href={href}
                        onClick={(event) => {
                          event.preventDefault()
                          onSelectNav(item.id)
                          onCloseMobile()
                        }}
                        aria-current={isActive ? 'page' : undefined}
                        className={`group relative flex min-h-10 items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-[13px] font-bold transition-all duration-150 lg:min-h-[32px] lg:py-1 ${
                          isActive
                            ? 'bg-[#e6f0ea] text-teal'
                            : 'text-copy hover:bg-[#f0f3ec] hover:text-ink'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute top-1.5 bottom-1.5 left-0 w-[3px] rounded-r-full transition-opacity ${
                            isActive
                              ? 'bg-teal opacity-100'
                              : 'bg-[#aa7c27] opacity-0 group-hover:opacity-45'
                          }`}
                        />
                        <span
                          className={`shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 ${
                            isActive
                              ? 'text-teal'
                              : 'text-[#5b6f75] group-hover:text-teal'
                          }`}
                        >
                          <NavIcon id={item.id} />
                        </span>
                        <span className="truncate">{item.label}</span>
                      </a>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </nav>
      </div>

      <div className="mt-3 border-t border-line pt-3">
        <a
          href="?page=standards-hub"
          onClick={(event) => {
            event.preventDefault()
            onSelectNav('standards-hub')
            onCloseMobile()
          }}
          className="inline-flex min-h-9 w-full items-center justify-center gap-2 rounded-md bg-teal px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#084b47]"
        >
          Open Standards Hub
          <svg
            aria-hidden="true"
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 18 18 6M8 6h10v10" />
          </svg>
        </a>
      </div>
    </div>
  )

  return (
    <>
      {/* Mobile & tablet sticky top header bar */}
      <header className="sticky top-0 z-30 border-b border-line bg-[#fdfcf8]/95 backdrop-blur-sm lg:hidden">
        <div className="mx-auto flex min-h-[70px] w-full max-w-[1304px] items-center justify-between gap-4 px-5 sm:px-8">
          <Logo
            onClick={(event) => {
              event?.preventDefault()
              onSelectNav('home')
            }}
          />
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-sidebar"
            onClick={onToggleMobile}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md border border-line bg-white px-3.5 text-sm font-bold text-ink transition-colors hover:border-teal/50 hover:text-teal"
          >
            <span>{mobileOpen ? 'Close' : 'Menu'}</span>
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <path
                d={mobileOpen ? 'm6 6 12 12M18 6 6 18' : 'M4 7h16M4 12h16M4 17h16'}
              />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile backdrop overlay */}
      <div
        aria-hidden="true"
        onClick={onCloseMobile}
        className={`fixed inset-0 z-40 bg-ink/45 backdrop-blur-[1px] transition-opacity duration-200 lg:hidden ${
          mobileOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      {/* Collapsible left drawer on smaller screens */}
      <aside
        id="mobile-sidebar"
        aria-label="Sidebar navigation"
        aria-hidden={!mobileOpen}
        className={`no-scrollbar fixed inset-y-0 left-0 z-50 w-[276px] max-w-[85vw] overflow-y-auto border-r border-line bg-[#fdfcf8] shadow-2xl transition-transform duration-200 ease-out lg:hidden ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {navContent}
      </aside>

      {/* Fixed vertical sidebar on desktop */}
      <aside
        aria-label="Primary sidebar navigation"
        className="no-scrollbar hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-[264px] lg:overflow-hidden lg:border-r lg:border-line lg:bg-[#fdfcf8]"
      >
        {navContent}
      </aside>
    </>
  )
}
