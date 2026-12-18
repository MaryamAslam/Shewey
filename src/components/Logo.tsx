import type { MouseEvent } from 'react'

interface LogoProps {
  compact?: boolean
  onClick?: (event?: MouseEvent<HTMLAnchorElement>) => void
}

export default function Logo({ compact = false, onClick }: LogoProps) {
  return (
    <a
      href="./"
      onClick={onClick}
      aria-label="SHEWEY Math PD home"
      className="group inline-flex min-h-11 items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
    >
      <svg
        aria-hidden="true"
        width="44"
        height="44"
        viewBox="0 0 48 48"
        fill="none"
        className="shrink-0 transition-transform duration-300 group-hover:scale-[1.03]"
      >
        {/* Deep navy architectural seal */}
        <rect width="48" height="48" rx="12" fill="#112934" />

        {/* Subtle octagonal geometric boundary & compass ticks */}
        <polygon
          points="17.5,4.5 30.5,4.5 43.5,17.5 43.5,30.5 30.5,43.5 17.5,43.5 4.5,30.5 4.5,17.5"
          stroke="#356f6c"
          strokeOpacity="0.6"
          strokeWidth="1"
        />

        {/* Intersecting Vesica / orbital loci (multiple mathematical perspectives) */}
        <g
          className="origin-[24px_24px] transition-transform duration-700 ease-out group-hover:rotate-12"
        >
          <ellipse
            cx="24"
            cy="24"
            rx="15.5"
            ry="8.5"
            transform="rotate(-35 24 24)"
            stroke="#4c948d"
            strokeOpacity="0.48"
            strokeWidth="1"
          />
          <ellipse
            cx="24"
            cy="24"
            rx="15.5"
            ry="8.5"
            transform="rotate(35 24 24)"
            stroke="#b8a6e1"
            strokeOpacity="0.42"
            strokeWidth="1"
          />
        </g>

        {/* Diagonal secant / connected concept chord */}
        <path
          d="M12.5 35.5 35.5 12.5"
          stroke="#a8dfcb"
          strokeOpacity="0.34"
          strokeWidth="1"
          strokeDasharray="2 2.5"
        />

        {/* Sculpted mathematical inflection "S" curve — upper mint spiral arc */}
        <path
          d="M32.5 13.5C30 9.8 22.8 9.2 18.2 12.4c-4.5 3.1-4.1 8.8 1.4 10.6L24 24"
          stroke="#a8dfcb"
          strokeWidth="2.45"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Lower mustard harmonic counter-curve */}
        <path
          d="M15.5 34.5C18 38.2 25.2 38.8 29.8 35.6c4.5-3.1 4.1-8.8-1.4-10.6L24 24"
          stroke="#edc574"
          strokeWidth="2.45"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Connected conceptual vertices along the curve & secant */}
        <circle cx="32.5" cy="13.5" r="2.2" fill="#a8dfcb" />
        <circle cx="15.5" cy="34.5" r="2.2" fill="#edc574" />
        <circle cx="13.5" cy="17.5" r="1.45" fill="#c5b4ec" />
        <circle cx="34.5" cy="30.5" r="1.45" fill="#c5b4ec" />

        {/* Central inflection origin node */}
        <circle
          cx="24"
          cy="24"
          r="4.5"
          fill="#112934"
          stroke="#a8dfcb"
          strokeOpacity="0.65"
          strokeWidth="0.9"
        />
        <circle cx="24" cy="24" r="2.1" fill="#edc574" />
      </svg>
      {!compact && (
        <span className="flex flex-col">
          <span className="flex items-baseline gap-1.5 leading-none">
            <span className="text-[18.5px] font-extrabold tracking-[.15em] text-ink">
              SHEWEY
            </span>
            <span
              aria-hidden="true"
              className="inline-block size-1.5 rounded-full bg-[#aa7c27]"
            />
          </span>
          <span className="mt-1.5 flex items-center gap-1.5 leading-none">
            <span
              aria-hidden="true"
              className="h-[1.5px] w-3.5 bg-teal/70 transition-all duration-300 group-hover:w-5"
            />
            <span className="font-mono text-[10px] font-bold tracking-[.26em] text-teal">
              MATH PD
            </span>
          </span>
        </span>
      )}
    </a>
  )
}
