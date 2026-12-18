import { useEffect, useState } from 'react'

function useReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return reduced
}

/**
 * Card 01 — Standards Hub: Animated proportional slope & similar-triangle diagram
 * Distinct animation: breathing similar triangle scaling from origin + marching rise/run steps
 */
export function StandardsHubArt() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 160 144"
      className="pointer-events-none absolute right-2 bottom-1 w-28 opacity-85 transition-transform duration-500 group-hover:scale-[1.04] sm:right-4 sm:w-36"
    >
      {/* Subtle coordinate lattice */}
      <g stroke="#346c60" strokeWidth="1" opacity=".24">
        <path d="M16 118h128M26 16v112m20-108v104m20-104v104m20-104v104m20-104v104m20-104v104M18 38h122M18 58h122M18 78h122M18 98h122" />
      </g>

      {/* Outer proportional reference triangle */}
      <path
        d="M26 118 126 38v80Z"
        fill="#b9dbcd"
        fillOpacity=".35"
        stroke="#346c60"
        strokeWidth="1.2"
      />

      {/* Breathing inner similar triangle anchored at (26, 118) */}
      <g
        className="origin-[26px_118px]"
        style={{ animation: 'slope-scale 6.4s ease-in-out infinite' }}
      >
        <path
          d="M26 118 86 70v48Z"
          fill="#8cc9b3"
          fillOpacity=".48"
          stroke="#14635a"
          strokeWidth="1.4"
        />
        <rect
          x="78"
          y="110"
          width="8"
          height="8"
          fill="none"
          stroke="#14635a"
          strokeWidth="1"
        />
      </g>

      {/* Animated proportional ray & rise/run steps */}
      <path
        d="M26 118 136 30"
        stroke="#14635a"
        strokeWidth="1.5"
        strokeDasharray="4 5"
        style={{ animation: 'dash-drift 8s linear infinite' }}
      />
      <path
        d="M86 118V70h40V38"
        fill="none"
        stroke="#aa7c27"
        strokeWidth="1.3"
        strokeDasharray="3 4"
        style={{ animation: 'dash-drift 7s linear infinite reverse' }}
      />

      {/* Pulsing ratio vertices */}
      <circle cx="26" cy="118" r="3.4" fill="#14635a" />
      <circle cx="86" cy="70" r="3.5" fill="#aa7c27" />
      <circle
        cx="126"
        cy="38"
        r="7"
        fill="none"
        stroke="#14635a"
        strokeOpacity=".45"
        className="origin-[126px_38px]"
        style={{ animation: 'node-pulse 4.5s ease-in-out infinite' }}
      />
      <circle cx="126" cy="38" r="3.4" fill="#14635a" />

      {/* Floating ratio notation */}
      <text
        x="48"
        y="34"
        fill="#14635a"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
        fontSize="10.5"
        fontWeight="700"
        style={{ animation: 'float-a 6.2s ease-in-out infinite' }}
      >
        y = kx
      </text>
    </svg>
  )
}

/**
 * Card 02 — AI Hub: Counter-rotating astroid & orbital prompt constellation
 * Distinct animation: opposite-direction orbital rotation + breathing astroid core
 */
export function AiHubArt() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 160 144"
      className="pointer-events-none absolute right-2 bottom-1 w-28 opacity-85 transition-transform duration-500 group-hover:scale-[1.04] sm:right-4 sm:w-36"
    >
      {/* Outer clockwise rotating orbital ring */}
      <g
        className="origin-[84px_76px]"
        style={{ animation: 'orbit-cw 38s linear infinite' }}
      >
        <circle
          cx="84"
          cy="76"
          r="50"
          fill="none"
          stroke="#68538a"
          strokeOpacity=".58"
          strokeWidth="1.15"
          strokeDasharray="3 5"
        />
        <circle cx="84" cy="26" r="3.2" fill="#68538a" />
        <circle cx="134" cy="76" r="2.8" fill="#aa7c27" />
        <circle cx="34" cy="76" r="2.6" fill="#68538a" />
      </g>

      {/* Counter-rotating inner geometric rhombus & axes */}
      <g
        className="origin-[84px_76px]"
        style={{ animation: 'orbit-ccw 28s linear infinite' }}
      >
        <rect
          x="56"
          y="48"
          width="56"
          height="56"
          rx="4"
          transform="rotate(45 84 76)"
          fill="none"
          stroke="#7e67a3"
          strokeOpacity=".42"
          strokeWidth="1"
        />
        <path
          d="M84 36v80M44 76h80"
          stroke="#68538a"
          strokeOpacity=".28"
          strokeWidth="1"
        />
      </g>

      {/* Breathing four-cusp astroid */}
      <g
        className="origin-[84px_76px]"
        style={{ animation: 'breathe-scale 5.4s ease-in-out infinite' }}
      >
        <path
          d="M84 34c0 27 15 42 42 42-27 0-42 15-42 42 0-27-15-42-42-42 27 0 42-15 42-42Z"
          fill="#d7c9eb"
          fillOpacity=".7"
          stroke="#574173"
          strokeWidth="1.25"
        />
        <circle
          cx="84"
          cy="76"
          r="12"
          fill="#efe9f5"
          stroke="#574173"
          strokeWidth="1.15"
        />
        <circle cx="84" cy="76" r="3" fill="#aa7c27" />
      </g>

      {/* Floating expression */}
      <text
        x="22"
        y="34"
        fill="#574173"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
        fontSize="10.5"
        fontWeight="700"
        style={{ animation: 'float-c 6.8s ease-in-out infinite' }}
      >
        f(x) → g(x)
      </text>
    </svg>
  )
}

/**
 * Our Approach (#about): Interactive Connected-Concept Mathematical Network
 * Distinct animation: flowing Bézier signal packets + responsive harmonic wave synced with the 4 pillars
 */
const PILLAR_NODES = [
  { id: 0, short: '01', label: 'Thinking', x: 76, y: 66, expr: 'f(x)' },
  { id: 1, short: '02', label: 'Strategies', x: 244, y: 66, expr: 'a : b' },
  { id: 2, short: '03', label: 'Learning', x: 244, y: 174, expr: '∑ n' },
  { id: 3, short: '04', label: 'Research', x: 76, y: 174, expr: 'Δy/Δx' },
] as const

const WAVE_SHAPES = [
  'M30 120 Q72 86 114 120 T198 120 T290 120',
  'M30 120 Q60 152 104 120 T190 120 T290 120',
  'M30 120 Q84 74 140 120 T250 120 L290 120',
  'M30 120 C78 70 112 168 160 120 C208 72 242 166 290 120',
]

export function ApproachDiagram({
  activeIndex,
  onSelectPillar,
}: {
  activeIndex: number
  onSelectPillar: (index: number) => void
}) {
  const reduced = useReducedMotion()
  const activeNode = PILLAR_NODES[activeIndex] ?? PILLAR_NODES[0]

  return (
    <div className="mt-7 rounded-xl border border-line bg-[#fdfcf8] p-4 shadow-[0_12px_30px_-24px_#12293355]">
      <div className="mb-2 flex items-center justify-between gap-2">
        <p className="font-mono text-[11px] font-bold tracking-[.14em] text-teal">
          INTERACTIVE MODEL · 0{activeIndex + 1}
        </p>
        <p className="font-mono text-[11px] text-copy">
          Select a node to inspect
        </p>
      </div>

      <svg
        viewBox="0 0 320 226"
        className="block w-full overflow-visible"
        role="group"
        aria-label="Interactive mathematical connections diagram linking the four SHEWEY pillars"
      >
        <defs>
          <pattern
            id="approach-dots"
            width="16"
            height="16"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="0.85" fill="#9fb6b0" fillOpacity="0.45" />
          </pattern>
        </defs>

        <rect
          x="6"
          y="6"
          width="308"
          height="214"
          rx="8"
          fill="url(#approach-dots)"
        />

        {/* Live oscillating harmonic wave responding to selected pillar */}
        <g style={{ animation: 'wave-shift 7s ease-in-out infinite' }}>
          <path
            d={WAVE_SHAPES[activeIndex] ?? WAVE_SHAPES[0]}
            fill="none"
            stroke="#14635a"
            strokeOpacity="0.22"
            strokeWidth="2"
            className="transition-all duration-500"
          />
          <path
            d={WAVE_SHAPES[activeIndex] ?? WAVE_SHAPES[0]}
            fill="none"
            stroke="#aa7c27"
            strokeOpacity="0.6"
            strokeWidth="1.6"
            strokeDasharray="18 102"
            className="transition-all duration-500"
            style={{ animation: 'packet-flow 4.5s linear infinite' }}
          />
        </g>

        {/* Connected concept perimeter & diagonal chords */}
        <g stroke="#14635a" strokeOpacity="0.28" strokeWidth="1.2" fill="none">
          <path d="M76 66 Q160 36 244 66" />
          <path d="M244 66 Q272 120 244 174" />
          <path d="M244 174 Q160 204 76 174" />
          <path d="M76 174 Q48 120 76 66" />
          <line x1="76" y1="66" x2="244" y2="174" strokeDasharray="3 4" />
          <line x1="244" y1="66" x2="76" y2="174" strokeDasharray="3 4" />
        </g>

        {/* Animated signal packets flowing along outer curves */}
        <g
          fill="none"
          stroke="#14635a"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeDasharray="16 104"
          style={{ animation: 'packet-flow 5.5s linear infinite' }}
        >
          <path d="M76 66 Q160 36 244 66" />
          <path d="M244 174 Q160 204 76 174" />
        </g>

        {/* Central synthesis diamond gently breathing */}
        <g
          className="origin-[160px_120px]"
          style={{ animation: 'gentle-tilt 8s ease-in-out infinite' }}
        >
          <polygon
            points="160,96 184,120 160,144 136,120"
            fill="#e5f1e9"
            stroke="#14635a"
            strokeOpacity="0.65"
            strokeWidth="1.2"
          />
          <circle cx="160" cy="120" r="4" fill="#aa7c27" />
        </g>

        {/* Active ray from central synthesis diamond to selected node */}
        <line
          x1="160"
          y1="120"
          x2={activeNode.x}
          y2={activeNode.y}
          stroke="#14635a"
          strokeWidth="2"
          strokeOpacity="0.7"
          className="transition-all duration-300"
        />

        {/* 4 interactive pillar nodes */}
        {PILLAR_NODES.map((node) => {
          const isSelected = node.id === activeIndex
          return (
            <g
              key={node.id}
              role="button"
              tabIndex={0}
              aria-label={`Inspect pillar ${node.short}: ${node.label}`}
              aria-pressed={isSelected}
              onClick={() => onSelectPillar(node.id)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  onSelectPillar(node.id)
                }
              }}
              className="cursor-pointer focus:outline-none"
            >
              {isSelected && !reduced && (
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="22"
                  fill="none"
                  stroke="#14635a"
                  strokeOpacity="0.45"
                  className="origin-center"
                  style={{
                    transformOrigin: `${node.x}px ${node.y}px`,
                    animation: 'node-pulse 3.6s ease-in-out infinite',
                  }}
                />
              )}
              <circle
                cx={node.x}
                cy={node.y}
                r="17"
                fill={isSelected ? '#112934' : '#ffffff'}
                stroke={isSelected ? '#14635a' : '#8da39d'}
                strokeWidth={isSelected ? '2' : '1.3'}
                className="transition-colors duration-200"
              />
              <text
                x={node.x}
                y={node.y + 4}
                textAnchor="middle"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                fontSize="11"
                fontWeight="700"
                fill={isSelected ? '#a8dfcb' : '#122933'}
              >
                {node.short}
              </text>
              <text
                x={node.x}
                y={node.y < 120 ? node.y - 23 : node.y + 32}
                textAnchor="middle"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                fontSize="10"
                fontWeight="700"
                fill={isSelected ? '#14635a' : '#53686f'}
              >
                {node.expr}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}

/**
 * Resources Section (#resources): Animated Golden Ratio / Fibonacci Spiral & Floating Expressions
 * Distinct animation: continuous stroke-dashoffset drawing of golden spiral arcs across nested proportions
 */
export function ResourcesSpiralArt() {
  return (
    <div
      aria-hidden="true"
      className="relative hidden items-center gap-4 lg:flex"
    >
      <svg viewBox="0 0 216 118" className="w-[216px] shrink-0 overflow-visible">
        {/* Golden rectangle nested grid */}
        <g fill="none" stroke="#b9c6bf" strokeWidth="1">
          <rect x="10" y="10" width="160" height="98" rx="3" />
          <line x1="108" y1="10" x2="108" y2="108" />
          <line x1="108" y1="70" x2="170" y2="70" />
          <line x1="132" y1="70" x2="132" y2="108" />
          <line x1="108" y1="84" x2="132" y2="84" />
        </g>

        {/* Soft tinted proportion cells */}
        <rect
          x="108"
          y="10"
          width="62"
          height="60"
          fill="#e5f1e9"
          fillOpacity="0.65"
        />
        <rect
          x="132"
          y="70"
          width="38"
          height="38"
          fill="#efe9f5"
          fillOpacity="0.7"
        />

        {/* Base ghost spiral */}
        <path
          d="M10 108 A98 98 0 0 1 108 10 A60 60 0 0 1 170 70 A38 38 0 0 1 132 108 A24 24 0 0 1 108 84 A14 14 0 0 1 122 70"
          fill="none"
          stroke="#14635a"
          strokeOpacity="0.22"
          strokeWidth="1.5"
        />

        {/* Animated continuously drawing golden spiral */}
        <path
          d="M10 108 A98 98 0 0 1 108 10 A60 60 0 0 1 170 70 A38 38 0 0 1 132 108 A24 24 0 0 1 108 84 A14 14 0 0 1 122 70"
          fill="none"
          stroke="#14635a"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeDasharray="340"
          style={{ animation: 'spiral-draw 8.5s ease-in-out infinite' }}
        />

        {/* Ratio anchor dots */}
        <circle cx="108" cy="10" r="2.6" fill="#aa7c27" />
        <circle cx="170" cy="70" r="2.6" fill="#574173" />
        <circle cx="122" cy="70" r="2.8" fill="#14635a" />

        {/* Floating golden ratio annotation */}
        <text
          x="180"
          y="36"
          fill="#14635a"
          fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          fontSize="11"
          fontWeight="700"
          style={{ animation: 'float-a 6s ease-in-out infinite' }}
        >
          φ ≈ 1.618
        </text>
        <text
          x="180"
          y="96"
          fill="#574173"
          fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          fontSize="10.5"
          fontWeight="700"
          style={{ animation: 'float-b 7.2s ease-in-out infinite' }}
        >
          a/b = (a+b)/a
        </text>
      </svg>
    </div>
  )
}

/**
 * Distinct animated micro-emblems for each Resources row
 */
export function ResourceRowEmblem({
  variant,
}: {
  variant: 'standards' | 'prompt' | 'plc'
}) {
  if (variant === 'standards') {
    return (
      <svg
        aria-hidden="true"
        width="40"
        height="40"
        viewBox="0 0 40 40"
        className="shrink-0"
      >
        <rect
          x="2"
          y="2"
          width="36"
          height="36"
          rx="8"
          fill="#e5f1e9"
          stroke="#c8dcd1"
        />
        <g
          className="origin-[20px_20px]"
          style={{ animation: 'orbit-cw 28s linear infinite' }}
        >
          <rect
            x="11"
            y="11"
            width="18"
            height="18"
            rx="2"
            fill="none"
            stroke="#14635a"
            strokeWidth="1.35"
          />
        </g>
        <rect
          x="15"
          y="15"
          width="10"
          height="10"
          rx="1.5"
          fill="#14635a"
          fillOpacity="0.18"
          stroke="#aa7c27"
          strokeWidth="1.2"
        />
      </svg>
    )
  }
  if (variant === 'prompt') {
    return (
      <svg
        aria-hidden="true"
        width="40"
        height="40"
        viewBox="0 0 40 40"
        className="shrink-0"
      >
        <rect
          x="2"
          y="2"
          width="36"
          height="36"
          rx="8"
          fill="#efe9f5"
          stroke="#dcd0e8"
        />
        <g
          className="origin-[20px_20px]"
          style={{ animation: 'breathe-scale 4.6s ease-in-out infinite' }}
        >
          <path
            d="M20 9c0 6.5 4.5 11 11 11-6.5 0-11 4.5-11 11 0-6.5-4.5-11-11-11 6.5 0 11-4.5 11-11Z"
            fill="#d7c9eb"
            stroke="#574173"
            strokeWidth="1.3"
          />
        </g>
        <circle cx="20" cy="20" r="2.2" fill="#aa7c27" />
      </svg>
    )
  }
  return (
    <svg
      aria-hidden="true"
      width="40"
      height="40"
      viewBox="0 0 40 40"
      className="shrink-0"
    >
      <rect
        x="2"
        y="2"
        width="36"
        height="36"
        rx="8"
        fill="#f5eedf"
        stroke="#e4d5b7"
      />
      <g
        className="origin-[20px_20px]"
        style={{ animation: 'orbit-ccw 24s linear infinite' }}
      >
        <circle
          cx="20"
          cy="20"
          r="10"
          fill="none"
          stroke="#8d641d"
          strokeOpacity="0.45"
          strokeDasharray="2 3"
        />
        <circle cx="20" cy="10" r="2.5" fill="#14635a" />
        <circle cx="28.6" cy="25" r="2.5" fill="#8d641d" />
        <circle cx="11.4" cy="25" r="2.5" fill="#574173" />
      </g>
    </svg>
  )
}

/**
 * Contact Section (#contact): Drifting Collaborative Node Constellation & Isometric Wireframe
 * Distinct animation: concentric radar ripples + slowly rotating isometric hexagon wireframe + floating math notes
 */
export function ContactConstellation() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 560 320"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
    >
      {/* Subtle isometric wireframe rotating gently */}
      <g
        className="origin-[435px_96px]"
        style={{ animation: 'orbit-cw 72s linear infinite' }}
        fill="none"
        stroke="#3e7c7a"
        strokeOpacity="0.45"
        strokeWidth="1"
      >
        <polygon points="435,34 488,65 488,127 435,158 382,127 382,65" />
        <polygon
          points="435,54 471,75 471,117 435,138 399,117 399,75"
          strokeDasharray="3 4"
        />
        <path d="M435 34v124M382 65l106 62M488 65L382 127" opacity="0.45" />
      </g>

      {/* Concentric collaborative signal ripples from lower-left hub node */}
      <g>
        <circle
          cx="118"
          cy="252"
          r="34"
          fill="none"
          stroke="#a8dfcb"
          strokeOpacity="0.4"
          className="origin-[118px_252px]"
          style={{ animation: 'ripple-out 5.6s ease-out infinite' }}
        />
        <circle
          cx="118"
          cy="252"
          r="34"
          fill="none"
          stroke="#edc574"
          strokeOpacity="0.35"
          className="origin-[118px_252px]"
          style={{ animation: 'ripple-out 5.6s ease-out 2.8s infinite' }}
        />
        <circle cx="118" cy="252" r="3.8" fill="#edc574" />
      </g>

      {/* Interconnected network edges with flowing dash drift */}
      <g
        fill="none"
        stroke="#7eb9b0"
        strokeOpacity="0.32"
        strokeWidth="1"
        strokeDasharray="4 6"
        style={{ animation: 'dash-drift 14s linear infinite' }}
      >
        <path d="M118 252 L248 210 L435 96" />
        <path d="M118 252 L276 284 L488 127" />
      </g>

      {/* Floating collaboration vertices & symbols */}
      <g style={{ animation: 'float-a 7.5s ease-in-out infinite' }}>
        <circle cx="248" cy="210" r="3.2" fill="#a8dfcb" />
        <text
          x="258"
          y="204"
          fill="#a8dfcb"
          fillOpacity="0.55"
          fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          fontSize="11"
        >
          G = (V, E)
        </text>
      </g>
      <g style={{ animation: 'float-c 8.4s ease-in-out infinite' }}>
        <circle cx="276" cy="284" r="2.8" fill="#c5b4ec" />
        <text
          x="324"
          y="286"
          fill="#edc574"
          fillOpacity="0.52"
          fontFamily="ui-serif, Georgia, serif"
          fontStyle="italic"
          fontSize="16"
        >
          ∞
        </text>
      </g>
    </svg>
  )
}
