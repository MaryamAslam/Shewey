import { useEffect, useState } from 'react'

const HEXAGON =
  '268,150 308.7,173.5 349.4,197 349.4,244 349.4,291 308.7,314.5 268,338 227.3,314.5 186.6,291 186.6,244 186.6,197 227.3,173.5'
const DIAMOND =
  '268,140 302.7,174.7 337.3,209.3 372,244 337.3,278.7 302.7,313.3 268,348 233.3,313.3 198.7,278.7 164,244 198.7,209.3 233.3,174.7'
const HEXAGRAM =
  '268,144 297,193.8 354.6,194 326,244 354.6,294 297,294.2 268,344 239,294.2 181.4,294 210,244 181.4,194 239,193.8'
const DODECAGON =
  '268,160 310,171.3 340.7,202 352,244 340.7,286 310,316.7 268,328 226,316.7 195.3,286 184,244 195.3,202 226,171.3'

const INNER_A =
  '268,192 290.5,205 313,218 313,244 313,270 290.5,283 268,296 245.5,283 223,270 223,244 223,218 245.5,205'
const INNER_B =
  '268,184 288,204 308,224 328,244 308,264 288,284 268,304 248,284 228,264 208,244 228,224 248,204'
const INNER_C =
  '268,198 291,204 308,221 314,244 308,267 291,284 268,290 245,284 228,267 222,244 228,221 245,204'

const CURVE_PATH =
  'M64 322C102 320 128 296 156 252c25-39 56-82 98-85 48-3 62 94 104 94 31 0 42-57 62-88 12-18 26-28 46-31'

const SECONDARY_WAVE =
  'M64 208C118 190 154 276 218 286c58 9 94-76 152-72 42 3 66 36 96 42'

export default function MathComposition() {
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPaused(mq.matches)
    const onChange = (event: MediaQueryListEvent) => setPaused(event.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return (
    <figure className="relative mx-auto w-full max-w-[540px]">
      <div
        className={`relative overflow-hidden rounded-[14px] shadow-[0_20px_48px_-28px_#112934b8] ${
          paused ? 'math-paused' : ''
        }`}
      >
        <svg
          role="img"
          aria-labelledby="art-title art-desc"
          viewBox="0 0 530 480"
          className="block w-full bg-[#112934]"
        >
          <title id="art-title">
            Animated mathematical composition for SHEWEY Math PD
          </title>
          <desc id="art-desc">
            A coordinate plane with gently transforming geometric polygons, rotating
            reference arcs, a plotted curve with a traveling point, interconnected
            nodes, and softly floating equations and symbols.
          </desc>
          <defs>
            <pattern
              id="comp-grid"
              width="24"
              height="24"
              patternUnits="userSpaceOnUse"
              x="19"
              y="12"
            >
              <path
                d="M24 0H0v24"
                fill="none"
                stroke="#6d9b9c"
                strokeOpacity=".22"
              />
            </pattern>
            <pattern
              id="comp-hatch"
              width="7"
              height="7"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(32)"
            >
              <path
                d="M0 0v7"
                stroke="#cfc2ee"
                strokeOpacity=".36"
                strokeWidth="1"
              />
            </pattern>
            <pattern
              id="comp-dots"
              width="8"
              height="8"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="2" cy="2" r="1" fill="#edc574" />
            </pattern>
            <radialGradient id="comp-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#1e5355" stopOpacity="0.58" />
              <stop offset="70%" stopColor="#153740" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#112934" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Architectural canvas & coordinate field */}
          <rect width="530" height="480" fill="#112934" />
          <rect x="19" y="12" width="492" height="456" fill="url(#comp-grid)" />
          <circle cx="268" cy="244" r="175" fill="url(#comp-glow)" />

          {/* Corner registration brackets */}
          <path
            d="M27 50V29h21m434 0h21v21M27 430v21h21m434 0h21v-21"
            fill="none"
            stroke="#7ba7a7"
            strokeOpacity=".62"
          />

          {/* Header annotation */}
          <g
            fill="#a7d8c9"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            fontSize="12"
            letterSpacing="1.45"
          >
            <text x="44" y="51">
              SHEWEY / RESEARCH PLATE
            </text>
            <text x="486" y="51" textAnchor="end">
              01
            </text>
          </g>

          {/* Coordinate axes and ticks */}
          <path
            d="M54 244h424M268 410V78m-5 8 5-8 5 8m197 153 8 5-8 5"
            stroke="#93b5b6"
            strokeOpacity=".58"
            fill="none"
          />
          <path
            d="M100 240v8m48-8v8m48-8v8m120-8v8m48-8v8m48-8v8M264 124h8m-8 48h8m-8 120h8m-8 48h8"
            stroke="#93b5b6"
            strokeOpacity=".55"
          />

          {/* Dot matrix texture accent */}
          <rect
            x="418"
            y="344"
            width="58"
            height="46"
            fill="url(#comp-dots)"
            opacity=".72"
          />

          {/* Rotating outer geometric orbit */}
          <g
            className="origin-[268px_244px]"
            style={{ animation: 'orbit-cw 64s linear infinite' }}
          >
            <circle
              cx="268"
              cy="244"
              r="146"
              fill="none"
              stroke="#a7d8c9"
              strokeOpacity=".5"
              strokeDasharray="3 6"
            />
            <circle cx="268" cy="98" r="3.2" fill="#a8e5cf" />
            <circle cx="414" cy="244" r="3.2" fill="#edc574" />
            <circle cx="122" cy="244" r="2.8" fill="#c7b6ec" />
          </g>

          {/* Counter-rotating compass arcs */}
          <g
            className="origin-[268px_244px]"
            style={{ animation: 'orbit-ccw 44s linear infinite' }}
          >
            <circle
              cx="268"
              cy="244"
              r="114"
              fill="#1b4449"
              fillOpacity=".32"
              stroke="#8dc9b9"
              strokeOpacity=".7"
              strokeWidth="1.1"
            />
            <path
              d="M154 244a114 114 0 0 1 60-100.5M382 244a114 114 0 0 1-60 100.5"
              fill="none"
              stroke="#edc574"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </g>

          {/* Transforming central geometric polygon */}
          <g>
            <polygon
              points={HEXAGON}
              fill="#9987c1"
              fillOpacity=".19"
              stroke="#c5b4ec"
              strokeWidth="1.45"
              strokeLinejoin="round"
            >
              {!paused && (
                <animate
                  attributeName="points"
                  dur="18s"
                  repeatCount="indefinite"
                  values={`${HEXAGON};${DIAMOND};${HEXAGRAM};${DODECAGON};${HEXAGON}`}
                  keyTimes="0;0.25;0.5;0.75;1"
                  calcMode="spline"
                  keySplines="0.45 0 0.55 1;0.45 0 0.55 1;0.45 0 0.55 1;0.45 0 0.55 1"
                />
              )}
            </polygon>
            <polygon
              points={INNER_A}
              fill="url(#comp-hatch)"
              stroke="#a8e5cf"
              strokeOpacity=".58"
              strokeWidth="1"
              strokeLinejoin="round"
            >
              {!paused && (
                <animate
                  attributeName="points"
                  dur="18s"
                  repeatCount="indefinite"
                  values={`${INNER_A};${INNER_B};${INNER_C};${INNER_A}`}
                  keyTimes="0;0.33;0.66;1"
                  calcMode="spline"
                  keySplines="0.45 0 0.55 1;0.45 0 0.55 1;0.45 0 0.55 1"
                />
              )}
            </polygon>
          </g>

          {/* Moving construction & relational lines */}
          <g
            fill="none"
            strokeDasharray="4 6"
            style={{ animation: 'dash-drift 12s linear infinite' }}
          >
            <path d="M138 338 408 148" stroke="#c5b4ec" strokeOpacity=".58" />
            <path d="M144 156 396 332" stroke="#8dc9b9" strokeOpacity=".42" />
            <path d="M98 358 432 308" stroke="#edc574" strokeOpacity=".42" />
          </g>

          {/* Secondary harmonic curve */}
          <path
            d={SECONDARY_WAVE}
            fill="none"
            stroke="#c5b4ec"
            strokeOpacity=".44"
            strokeWidth="1.4"
            strokeDasharray="5 7"
            style={{ animation: 'dash-drift 15s linear infinite reverse' }}
          />

          {/* Primary function curve with flowing pulse */}
          <path
            d={CURVE_PATH}
            fill="none"
            stroke="#5ea399"
            strokeOpacity=".45"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d={CURVE_PATH}
            fill="none"
            stroke="#a8e5cf"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="96 388"
            style={{ animation: 'dash-flow 7.5s linear infinite' }}
          />

          {/* Interconnected relational graph edges */}
          <g stroke="#a7d8c9" strokeOpacity=".35" strokeWidth="1">
            <line x1="138" y1="338" x2="254" y2="167" />
            <line x1="254" y1="167" x2="358" y2="261" />
            <line x1="358" y1="261" x2="408" y2="148" />
            <line x1="254" y1="167" x2="408" y2="148" />
            <line x1="138" y1="338" x2="358" y2="261" />
          </g>

          {/* Traveling tracer point along the primary curve */}
          <g>
            <circle r="7.5" fill="#edc574" fillOpacity=".26">
              {!paused && (
                <animateMotion
                  dur="11s"
                  repeatCount="indefinite"
                  path={CURVE_PATH}
                />
              )}
            </circle>
            <circle r="3.8" fill="#edc574">
              {!paused && (
                <animateMotion
                  dur="11s"
                  repeatCount="indefinite"
                  path={CURVE_PATH}
                />
              )}
            </circle>
            {paused && <circle cx="254" cy="167" r="4.5" fill="#edc574" />}
          </g>

          {/* Interconnected anchor points with staggered pulses */}
          <g>
            <circle
              cx="254"
              cy="167"
              r="11"
              fill="none"
              stroke="#edc574"
              strokeOpacity=".62"
              className="origin-[254px_167px]"
              style={{ animation: 'node-pulse 4.4s ease-in-out infinite' }}
            />
            <circle
              cx="358"
              cy="261"
              r="10"
              fill="none"
              stroke="#a8e5cf"
              strokeOpacity=".58"
              className="origin-[358px_261px]"
              style={{ animation: 'node-pulse 5.2s ease-in-out 1.4s infinite' }}
            />
            <circle cx="254" cy="167" r="4.6" fill="#edc574" />
            <circle cx="358" cy="261" r="4.6" fill="#a8e5cf" />
            <circle cx="138" cy="338" r="4" fill="#edc574" />
            <circle cx="408" cy="148" r="4" fill="#c5b4ec" />
            <circle cx="268" cy="244" r="3.4" fill="#edc574" />
          </g>

          {/* Floating mathematical equations */}
          <g
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            fontSize="13.5"
          >
            <text
              x="56"
              y="114"
              fill="#c8e8e0"
              style={{ animation: 'float-a 6.8s ease-in-out infinite' }}
            >
              y = f(x)
            </text>
            <text
              x="376"
              y="108"
              fill="#c8e8e0"
              style={{ animation: 'float-b 7.6s ease-in-out infinite' }}
            >
              x² + y² = r²
            </text>
            <text
              x="56"
              y="386"
              fill="#ddd2f3"
              style={{ animation: 'float-c 8.2s ease-in-out infinite' }}
            >
              Δy / Δx = m
            </text>
            <text
              x="362"
              y="390"
              fill="#c8e8e0"
              style={{ animation: 'float-a 7.2s ease-in-out 1.2s infinite' }}
            >
              a / b = c / d
            </text>
            {/* Axis labels */}
            <text x="480" y="248" fill="#9bc2c2" fontSize="13">
              x
            </text>
            <text x="278" y="88" fill="#9bc2c2" fontSize="13">
              y
            </text>
            <text x="277" y="261" fill="#9bc2c2" fontSize="12">
              0
            </text>
          </g>

          {/* Refined floating mathematical symbols */}
          <g
            fontFamily="ui-serif, Georgia, Cambria, serif"
            fontStyle="italic"
            textAnchor="middle"
          >
            <text
              x="92"
              y="186"
              fill="#edc574"
              fillOpacity=".75"
              fontSize="20"
              style={{ animation: 'float-b 8.5s ease-in-out infinite' }}
            >
              ∑
            </text>
            <text
              x="444"
              y="196"
              fill="#a8e5cf"
              fillOpacity=".72"
              fontSize="19"
              style={{ animation: 'float-c 7.4s ease-in-out infinite' }}
            >
              π
            </text>
            <text
              x="162"
              y="108"
              fill="#c5b4ec"
              fillOpacity=".72"
              fontSize="17"
              style={{ animation: 'float-a 9.2s ease-in-out 0.8s infinite' }}
            >
              ÷
            </text>
            <text
              x="446"
              y="302"
              fill="#edc574"
              fillOpacity=".7"
              fontSize="18"
              style={{ animation: 'float-a 6.6s ease-in-out 1.5s infinite' }}
            >
              ×
            </text>
            <text
              x="96"
              y="304"
              fill="#a8e5cf"
              fillOpacity=".65"
              fontSize="18"
              style={{ animation: 'float-c 8s ease-in-out 0.6s infinite' }}
            >
              ±
            </text>
            <text
              x="312"
              y="112"
              fill="#c5b4ec"
              fillOpacity=".68"
              fontSize="17"
              style={{ animation: 'float-b 7.8s ease-in-out 1.1s infinite' }}
            >
              ≈
            </text>
          </g>

          {/* Footer bar */}
          <path d="M44 422h442" stroke="#63898c" strokeOpacity=".65" />
          <g
            fill="#a7d8c9"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            fontSize="12"
            letterSpacing="1.35"
          >
            <text x="44" y="446">
              FIG 01.
            </text>
            <text x="412" y="446" textAnchor="end">
              MATHEMATICAL CONNECTIONS
            </text>
          </g>
        </svg>

        {/* Accessible motion toggle */}
        <button
          type="button"
          onClick={() => setPaused((prev) => !prev)}
          aria-pressed={paused}
          aria-label={
            paused
              ? 'Play mathematical composition animation'
              : 'Pause mathematical composition animation'
          }
          className="absolute right-3.5 bottom-3 inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-md border border-[#4e7a7d] bg-[#112934]/90 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-[.08em] text-[#c8e8e0] transition-colors hover:border-[#a8e5cf] hover:text-white"
        >
          <span
            aria-hidden="true"
            className={`size-1.5 rounded-full ${
              paused ? 'bg-[#edc574]' : 'bg-[#a8e5cf]'
            }`}
          />
          {paused ? 'PLAY' : 'PAUSE'}
        </button>
      </div>
    </figure>
  )
}
