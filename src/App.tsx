import { useCallback, useEffect, useState } from 'react'
import Logo from './components/Logo'
import MathComposition from './components/MathComposition'
import OriginalPageView from './components/OriginalPageView'
import {
  AiHubArt,
  ContactConstellation,
  ResourcesSpiralArt,
  StandardsHubArt,
} from './components/SectionVisuals'
import Sidebar from './components/Sidebar'
import ToolkitPlot from './components/ToolkitPlot'
import {
  FILE_TO_PAGE,
  ORIGINAL_PAGES,
  type PageId,
} from './original/pages'

const wrap = 'mx-auto w-full max-w-[1160px] px-5 sm:px-8 lg:px-12'
const primary =
  'inline-flex min-h-12 items-center justify-center gap-3 rounded-md bg-teal px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#084b47]'
const secondary =
  'inline-flex min-h-12 items-center justify-center gap-3 rounded-md border border-[#9faaa6] px-5 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-[#e8ede7]'
const ghost =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-transparent px-4 py-2.5 text-sm font-bold text-teal transition-colors hover:bg-[#e5f1e9]'

function Arrow({
  diagonal = false,
  className = '',
}: {
  diagonal?: boolean
  className?: string
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d={diagonal ? 'M6 18 18 6M8 6h10v10' : 'M4 12h15m-6-6 6 6-6 6'}
      />
    </svg>
  )
}

function readPageFromLocation(): PageId {
  const params = new URLSearchParams(window.location.search)
  const p = params.get('page')
  if (p && p in ORIGINAL_PAGES) return p as PageId
  const pathFile = window.location.pathname.split('/').pop() || ''
  if (pathFile in FILE_TO_PAGE) return FILE_TO_PAGE[pathFile]
  return 'home'
}

export default function App() {
  const [pageId, setPageId] = useState<PageId>(() => readPageFromLocation())
  const [routeKey, setRouteKey] = useState(() => window.location.search)
  const [mobileOpen, setMobileOpen] = useState(false)

  const navigate = useCallback(
    (targetPage: PageId, query = '', hash = '') => {
      const params = new URLSearchParams(query)
      if (targetPage === 'home') {
        params.delete('page')
      } else {
        params.set('page', targetPage)
      }
      const searchStr = params.toString()
      const nextUrl =
        (searchStr ? `?${searchStr}` : window.location.pathname || '/') +
        (hash ? `#${hash}` : '')

      window.history.pushState({}, '', nextUrl)
      setPageId(targetPage)
      setRouteKey(`${targetPage}:${searchStr}:${Date.now()}`)
      setMobileOpen(false)

      window.requestAnimationFrame(() => {
        if (hash) {
          const el = document.getElementById(hash)
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' })
            return
          }
        }
        window.scrollTo({ top: 0, behavior: 'smooth' })
      })
    },
    [],
  )

  useEffect(() => {
    const onPopState = () => {
      setPageId(readPageFromLocation())
      setRouteKey(`${window.location.search}:${Date.now()}`)
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const currentPage = ORIGINAL_PAGES[pageId]

  useEffect(() => {
    document.title = currentPage.title
  }, [currentPage.title])

  const isStandardsFamily =
    pageId === 'standards-hub' ||
    pageId === 'standards' ||
    pageId === 'misconceptions' ||
    pageId === 'scaffolds'
  const isAiFamily = pageId === 'ai-hub' || pageId === 'ai-studio'

  return (
    <div className="min-h-screen bg-paper text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:font-bold focus:text-teal focus:shadow-lg"
      >
        Skip to content
      </a>

      <Sidebar
        activeId={pageId}
        mobileOpen={mobileOpen}
        onToggleMobile={() => setMobileOpen((prev) => !prev)}
        onCloseMobile={() => setMobileOpen(false)}
        onSelectNav={(id) => navigate(id)}
      />

      <div className="lg:pl-[264px]">
        <main id="main">
          {pageId === 'home' ? (
            <>
              {/* Figma-designed Hero with exact original SHEWEY homepage content */}
              <section
                id="home"
                aria-labelledby="hero-title"
                className={`${wrap} grid scroll-mt-20 items-center gap-10 pt-10 pb-10 sm:pt-14 sm:pb-12 lg:grid-cols-[1.08fr_1fr] lg:gap-10 lg:pt-[58px] lg:pb-[56px]`}
              >
                <div className="motion-safe:animate-[arrive_.55s_ease-out_both]">
                  <p className="mb-5 inline-flex min-h-8 items-center gap-2.5 rounded-full border border-[#cedfd5] bg-[#e8f1e9] px-3.5 py-1 text-xs font-extrabold tracking-[.12em] text-teal">
                    <span className="size-1.5 rounded-full bg-teal" />
                    Shewey Foundation project · Year 1 prototype
                  </p>
                  <h1
                    id="hero-title"
                    className="max-w-[640px] text-[clamp(2.2rem,4.1vw,3.55rem)] leading-[1.07] font-extrabold tracking-[-.045em]"
                  >
                    A toolkit for{' '}
                    <span className="text-teal">
                      Grade 8 math Teachers, Coaches and PD facilitators
                    </span>
                  </h1>
                  <p className="mt-5 max-w-[540px] text-base leading-[1.68] text-copy text-justify sm:text-[17px]">
                    This toolkit helps you work with Florida’s B.E.S.T. math
                    standards in the classroom. You can unpack what a benchmark
                    asks of students, find and address common misconceptions,
                    build scaffolds (with AI if you choose), and reflect on your
                    own goals.
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <button
                      type="button"
                      className={`${primary} cursor-pointer`}
                      onClick={() => navigate('standards-hub')}
                    >
                      Open the Standards Hub <Arrow />
                    </button>
                    <button
                      type="button"
                      className={`${secondary} cursor-pointer`}
                      onClick={() => navigate('scaffolds', '', 'workbench')}
                    >
                      Build a scaffold <Arrow diagonal />
                    </button>
                    <button
                      type="button"
                      className={`${ghost} cursor-pointer`}
                      onClick={() => navigate('pathway')}
                    >
                      Start the PD pathway
                    </button>
                  </div>
                </div>
                <MathComposition />
              </section>

              {/* Interactive 5-Point Toolkit Trajectory Plot */}
              <section className={`${wrap} pb-10`}>
                <ToolkitPlot onNavigate={(target) => navigate(target)} />
              </section>

              {/* Complete verbatim original homepage sections styled in the Figma theme */}
              <section className="border-t border-line bg-[#fdfcf8] py-10 sm:py-14">
                <div className={wrap}>
                  <OriginalPageView
                    pageId="home"
                    html={currentPage.afterHeroHtml}
                    routeKey={routeKey}
                    onNavigate={navigate}
                  />
                </div>
              </section>
            </>
          ) : (
            <>
              {/* Sleek Figma-styled context header with subtle animated mathematical accent */}
              <div className="relative overflow-hidden border-b border-line bg-[#fdfcf8]">
                <div
                  className={`${wrap} relative flex min-h-[76px] items-center justify-between gap-4 py-4`}
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold tracking-[.12em] text-copy">
                    <button
                      type="button"
                      onClick={() => navigate('home')}
                      className="cursor-pointer text-teal hover:underline"
                    >
                      HOME
                    </button>
                    <span aria-hidden="true">/</span>
                    <span className="font-mono text-ink uppercase">
                      {currentPage.label}
                    </span>
                  </div>
                  <div className="hidden items-center sm:flex">
                    {isStandardsFamily && (
                      <div className="relative h-12 w-28 overflow-hidden opacity-75">
                        <StandardsHubArt />
                      </div>
                    )}
                    {isAiFamily && (
                      <div className="relative h-12 w-28 overflow-hidden opacity-75">
                        <AiHubArt />
                      </div>
                    )}
                    {!isStandardsFamily && !isAiFamily && (
                      <div className="scale-75 origin-right opacity-85">
                        <ResourcesSpiralArt />
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Complete verbatim original page & interactive tools */}
              <section className={`${wrap} py-8 sm:py-12`}>
                <OriginalPageView
                  pageId={pageId}
                  html={currentPage.html}
                  routeKey={routeKey}
                  onNavigate={navigate}
                />
              </section>
            </>
          )}
        </main>

        {/* Figma-styled Footer preserving 100% of original attribution & contact details */}
        <footer className="relative isolate overflow-hidden border-t border-[#24434e] bg-[#112934] text-[#d6e7e3]">
          <ContactConstellation />
          <div className={`${wrap} relative py-10 sm:py-12`}>
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#264954] pb-6">
              <div className="rounded-lg bg-[#fdfcf8] px-3 py-1.5">
                <Logo
                  onClick={(event) => {
                    event?.preventDefault()
                    navigate('home')
                  }}
                />
              </div>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-md border border-[#325b65] bg-[#173642] px-3.5 text-xs font-bold text-[#a8dfcb] transition-colors hover:border-[#a8dfcb] hover:text-white"
              >
                Back to top <Arrow diagonal />
              </button>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              <div>
                <p className="font-mono text-[11px] font-bold tracking-[.14em] text-[#a8dfcb] uppercase">
                  Florida 8th-Grade Math PD Toolkit
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#c6dad6]">
                  Funded by the Shewey Endowment Foundation. Project:{' '}
                  <em>
                    Empowering Middle School Math Teachers: Co-Designing
                    Professional Development for Standards-Driven Success
                  </em>{' '}
                  (2025–2027), University of Florida, School of Teaching and
                  Learning.
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] font-bold tracking-[.14em] text-[#a8dfcb] uppercase">
                  Use of this site
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#c6dad6]">
                  Free to use and adapt by Florida districts, schools and
                  teacher educators with attribution. Student-identifiable data
                  must never be entered into any tool on this site.
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] font-bold tracking-[.14em] text-[#a8dfcb] uppercase">
                  Status
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#c6dad6]">
                  Year 1 prototype. Materials are co-designed with teachers and
                  instructional coaches and will be revised each cycle.
                </p>
              </div>
            </div>

            <p className="mt-8 border-t border-[#264954] pt-5 text-xs text-[#9ec4be]">
              <span>
                Contact: Dr. Daryn Dever (
                <a
                  href="mailto:ddever@ufl.edu"
                  className="font-semibold text-[#edc574] underline underline-offset-2 hover:text-white"
                >
                  ddever@ufl.edu
                </a>
                )
              </span>
            </p>
          </div>
        </footer>
      </div>
    </div>
  )
}
