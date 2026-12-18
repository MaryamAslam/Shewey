import { useEffect, useRef, useState } from 'react'
import type { PageId } from '../original/pages'

interface PlotPoint {
  step: number
  cx: number
  cy: number
  title: string
  body: string
  page: PageId
  cta: string
}

const PLOT_POINTS: PlotPoint[] = [
  {
    step: 1,
    cx: 85,
    cy: 178,
    title: 'Start with the standard',
    body: 'Read what the benchmark asks for before you plan a lesson. The Standards Explorer gives you the benchmark, the prerequisites to check, and a 60-second probe for every one of the 40 Grade 8 benchmarks.',
    page: 'standards',
    cta: 'Open Standards Explorer',
  },
  {
    step: 2,
    cx: 190,
    cy: 148,
    title: 'Listen for the misconception',
    body: "Wrong answers usually have a reason. The Misconception Library names the pattern, gives you a probe to confirm it, and suggests a move that addresses the student's thinking.",
    page: 'misconceptions',
    cta: 'Open Misconception Library',
  },
  {
    step: 3,
    cx: 330,
    cy: 104,
    title: 'Build a scaffold',
    body: 'The Scaffold Workbench builds a five-step plan for a 5-, 15- or 30-minute window. Students still work on the grade-level task; the plan only changes how they get started.',
    page: 'scaffolds',
    cta: 'Open Scaffold Workbench',
  },
  {
    step: 4,
    cx: 470,
    cy: 58,
    title: 'Plan with AI',
    body: 'The Prompt Studio builds a prompt from your benchmark and class details, then gives you checks to run on whatever the AI writes. Never enter student data.',
    page: 'ai-studio',
    cta: 'Open Prompt Studio',
  },
  {
    step: 5,
    cx: 590,
    cy: 30,
    title: 'Set goals and reflect',
    body: 'The PD Pathway walks you through the four co-design modules: set a goal, do the work, reflect on what changed. Your progress stays on your own device.',
    page: 'pathway',
    cta: 'Open PD Pathway',
  },
]

export default function ToolkitPlot({
  onNavigate,
}: {
  onNavigate?: (page: PageId) => void
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const [inView, setInView] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mq.matches) {
      setInView(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const activePoint = activeIndex !== null ? PLOT_POINTS[activeIndex] : null

  return (
    <div
      ref={containerRef}
      className="mt-6 overflow-hidden rounded-2xl border border-[#24434e] bg-[#112934] p-5 text-white shadow-[0_24px_54px_-30px_#112934b8] sm:p-7"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="h-[2px] w-5 bg-[#edc574]" aria-hidden="true" />
          <p className="font-mono text-[11px] font-bold tracking-[.16em] text-[#a8dfcb]">
            FIG 02. TOOLKIT TRAJECTORY
          </p>
        </div>
        <div
          className="flex items-center gap-1.5"
          aria-label="Jump to toolkit step"
        >
          {PLOT_POINTS.map((point, index) => {
            const isOn = activeIndex === index
            return (
              <button
                key={point.step}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-pressed={isOn}
                className={`grid size-7 cursor-pointer place-items-center rounded-md font-mono text-xs font-bold transition-colors ${
                  isOn
                    ? 'bg-[#edc574] text-[#112934]'
                    : 'border border-[#2f5860] bg-[#173541] text-[#b9ddd4] hover:border-[#a8dfcb] hover:text-white'
                }`}
              >
                {point.step}
              </button>
            )
          })}
        </div>
      </div>

      <div className="rounded-xl border border-[#264b56] bg-white/[0.04] p-3.5 sm:p-5">
        <svg
          className="block h-auto w-full overflow-visible"
          viewBox="0 0 620 230"
          role="group"
          aria-label="Graph with five points rising from surface to deep understanding over time, one point for each main tool in the toolkit"
        >
          <defs>
            <linearGradient id="toolkit-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#edc574" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#14635a" stopOpacity="0" />
            </linearGradient>
          </defs>

          <g aria-hidden="true">
            {/* Subtle area wash beneath trajectory */}
            <path
              d="M85 178 L190 148 L330 104 L470 58 L590 30 L590 190 L85 190 Z"
              fill="url(#toolkit-area)"
              className="transition-opacity duration-700"
              style={{ opacity: inView ? 1 : 0 }}
            />

            {/* Coordinate gridlines */}
            <g stroke="#7ba7a7" strokeOpacity="0.16" strokeWidth="1">
              <line x1="60" y1="150" x2="600" y2="150" />
              <line x1="60" y1="110" x2="600" y2="110" />
              <line x1="60" y1="70" x2="600" y2="70" />
              <line x1="200" y1="20" x2="200" y2="190" />
              <line x1="340" y1="20" x2="340" y2="190" />
              <line x1="480" y1="20" x2="480" y2="190" />
            </g>

            {/* Main axes */}
            <g stroke="#8fc4bd" strokeOpacity="0.72" strokeWidth="1.25">
              <line x1="60" y1="190" x2="600" y2="190" />
              <line x1="60" y1="190" x2="60" y2="20" />
            </g>

            {/* Axis & tick labels */}
            <g
              fill="#b5dbd2"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              fontSize="10"
              fontWeight="600"
            >
              <text x="6" y="34">
                Deep
              </text>
              <text x="6" y="49">
                understanding
              </text>
              <text x="6" y="182">
                Surface
              </text>
              <text x="598" y="218" textAnchor="end">
                Practice over time
              </text>
            </g>

            {/* Rising trajectory line */}
            <path
              d="M85 178 L190 148 L330 104 L470 58 L590 30"
              fill="none"
              stroke="#edc574"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="620"
              strokeDashoffset={inView ? 0 : 620}
              style={{
                filter: 'drop-shadow(0 0 6px rgba(237, 197, 116, 0.55))',
                animation: inView
                  ? 'plot-draw 2.1s cubic-bezier(0.22, 1, 0.36, 1) forwards'
                  : 'none',
              }}
            />
          </g>

          {/* Five interactive nodes */}
          {PLOT_POINTS.map((point, index) => {
            const isOn = activeIndex === index
            return (
              <g key={point.step}>
                {isOn && (
                  <circle
                    cx={point.cx}
                    cy={point.cy}
                    r="16"
                    fill="none"
                    stroke="#edc574"
                    strokeOpacity="0.65"
                    strokeWidth="1.5"
                    style={{
                      transformOrigin: `${point.cx}px ${point.cy}px`,
                      animation: 'node-pulse 3.2s ease-in-out infinite',
                    }}
                  />
                )}
                <circle
                  cx={point.cx}
                  cy={point.cy}
                  r={isOn ? 11.5 : 8.5}
                  tabIndex={0}
                  role="button"
                  aria-label={`Step ${point.step}: ${point.title}`}
                  aria-pressed={isOn}
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  onClick={() => setActiveIndex(index)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      setActiveIndex(index)
                    }
                  }}
                  fill={isOn ? '#edc574' : '#112934'}
                  stroke={isOn ? '#ffffff' : '#a8dfcb'}
                  strokeWidth="3"
                  className="cursor-pointer transition-all duration-150 hover:stroke-white focus-visible:outline-none"
                />
                <text
                  x={point.cx}
                  y="206"
                  textAnchor="middle"
                  fill={isOn ? '#edc574' : '#9cc8c0'}
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                  fontSize="10.5"
                  fontWeight="700"
                >
                  {point.step}
                </text>
              </g>
            )
          })}
        </svg>

        <div
          aria-live="polite"
          className="mt-4 flex min-h-[5.6rem] flex-wrap items-start justify-between gap-4 border-t border-[#264b56] pt-4 text-[15px] leading-relaxed text-[#d7eae5]"
        >
          <div className="max-w-2xl flex-1">
            <strong className="mb-1 block text-[17px] font-extrabold tracking-[-.02em] text-white">
              {activePoint ? activePoint.title : 'Five points, five tools.'}
            </strong>
            {activePoint
              ? activePoint.body
              : 'Hover, tap or tab to a point to see which part of the toolkit it stands for.'}
          </div>
          {activePoint && onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate(activePoint.page)}
              className="inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-2 rounded-md bg-[#a8dfcb] px-3.5 py-2 text-xs font-extrabold text-[#112934] transition-colors hover:bg-[#c3ecd9]"
            >
              {activePoint.cta}
              <span aria-hidden="true">→</span>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
