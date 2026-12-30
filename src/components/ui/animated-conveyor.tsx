import { useEffect, useRef } from 'react'

type Stamp = { id: number; start: number; marked: boolean }
type BoxNodes = { current: (SVGGElement | null)[] }

interface AnimatedConveyorProps {
  /**
   * Fires with the id of the most recently scanned box
   * (0 = bar-chart box, 1 = shield box, 2 = <T> box). It follows the belt in both
   * directions: forward scans move it 2 -> 1 -> 0, and running back un-scans 0 -> 1 -> 2.
   */
  onActiveBoxChange?: (id: number) => void
}

/* ------------------------------------------------------------------ */
/*  Tunables                                                           */
/* ------------------------------------------------------------------ */
const SPEED = 36 // viewBox x-units per second while hovered
const EASE = 6 // higher = snappier start/stop

const BOX_X0 = 83.2 // x-center of the box geometry below (box 1)
const STAMP_X = 134 // box x where the stamp starts coming down
const SLAT_STEP = 13.2

// stamp animation (ms) and travel (viewBox units)
const STAMP_DEPTH = 7
const STAMP_DOWN = 100 // box is marked scanned + light turns on at contact
const STAMP_HOLD = 40
const STAMP_UP = 180
const STAMP_TOTAL = STAMP_DOWN + STAMP_HOLD + STAMP_UP
const LIGHT_LINGER = 250 // light stays on this long after the stamp lifts

// the three boxes: start x, and whether they start out already scanned
const INIT_X = [83.2, 126.4, 169.6]
const INIT_SCANNED = [false, false, true]
const COUNT = INIT_X.length

// the belt stops when the trailing box has rolled past the scanner:
// all three boxes end up on the right-hand side of the belt, all scanned
const END_X = 174 // x-center where the trailing box (box 0) finally rests
const STOP_BOX = 0 // index of the trailing box
const STOP_POS = END_X - INIT_X[STOP_BOX] // how far the belt travels in total
const DECEL = 8 // start slowing down this far before the stop
const MIN_SPEED = 12 // never crawl slower than this until it arrives
const SNAP = 0.4 // within this distance of the stop, lock in place

const GLYPHS = {
  chart:
    'M63.28 55.01L63.28 53.50M65.68 56.21L65.68 53.40M68.08 57.41L68.08 52.66M66.88 53.14L68.08 52.66L69.28 54.34',
  shield:
    'M63.76 50.50L68.08 52.66L68.08 55.04L65.92 56.55L63.76 52.88L63.76 50.50M64.72 53.14L65.68 54.70L67.12 53.48',
  code: 'M62.80 50.45L61.36 51.68L62.80 54.34M64.00 51.27L67.84 53.19M65.92 52.23L65.92 55.90M69.04 53.57L70.48 56.24L69.04 57.46',
}
const BOX_GLYPHS = [GLYPHS.chart, GLYPHS.shield, GLYPHS.code]

// belt slats (original lines + extra ones either side so the loop never shows a gap)
const SLATS = Array.from({ length: 23 }, (_, i) => {
  const k = i - 2
  const x = 60.04 + SLAT_STEP * k
  const y = 29.8 + (SLAT_STEP / 2) * k
  return `M${x.toFixed(2)} ${y.toFixed(2)}L${(x - 31.68).toFixed(2)} ${(y + 15.84).toFixed(2)}`
}).join('')

const BELT_TOP =
  'M290.80 141.82L294.11 144.30L295.27 147.22L294.11 150.14L290.80 152.62L274.00 161.02L269.04 162.68L263.20 163.26L257.36 162.68L252.40 161.02L14.80 42.22L11.49 39.74L10.33 36.82L11.49 33.90L14.80 31.42L31.60 23.02L36.56 21.36L42.40 20.78L48.24 21.36L53.20 23.02Z'

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))

function boxState(id: number, pos: number) {
  const x = INIT_X[id] + pos // linear travel, no wrap
  const d = x - BOX_X0
  return {
    x,
    transform: `translate(${d.toFixed(3)} ${(d / 2).toFixed(3)})`,
    opacity: 1,
  }
}

const easeOut = (t: number) => 1 - (1 - t) * (1 - t)
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2)

// 0..1 stamp press amount at `t` ms after the stamp started
function stampProfile(t: number) {
  if (t < 0) return 0
  if (t < STAMP_DOWN) return easeOut(t / STAMP_DOWN)
  if (t < STAMP_DOWN + STAMP_HOLD) return 1
  if (t < STAMP_TOTAL) return 1 - easeInOut((t - STAMP_DOWN - STAMP_HOLD) / STAMP_UP)
  return 0
}

/* ------------------------------------------------------------------ */
/*  Box (geometry of box 1, moved with a transform)                    */
/* ------------------------------------------------------------------ */
// blue-500 styles applied when the parent has data-scanned="true"
const SCAN_SIL = 'group-data-[scanned=true]/box:stroke-blue-500/80!'
const SCAN_LO = 'group-data-[scanned=true]/box:stroke-blue-500/70!'
const SCAN_TOP = 'group-data-[scanned=true]/box:fill-blue-500/8!'

const Box = ({ id, glyph, nodes }: { id: number; glyph: string; nodes: BoxNodes }) => {
  return (
    <g
      ref={(el) => {
        nodes.current[id] = el
      }}
      className="group/box"
      data-scanned={INIT_SCANNED[id]}
      transform={boxState(id, 0).transform}
    >
      <path
        className={`transition-all duration-300 ${SCAN_SIL}`}
        d="M56.30 36.70L56.43 36.38L56.80 36.10L82.00 23.50L82.55 23.32L83.20 23.25L83.85 23.32L84.40 23.50L109.60 36.10L109.97 36.38L110.10 36.70L110.10 57.22L109.97 57.54L109.60 57.82L84.40 70.42L83.85 70.60L83.20 70.67L82.55 70.60L82.00 70.42L56.80 57.82L56.43 57.54L56.30 57.22Z"
      />
      <path
        className="lo fill-[url(#ship-shade-light)]! stroke-none! dark:fill-[url(#ship-shade-dark)]!"
        d="M55.60 57.22L83.20 71.02L83.20 50.50L55.60 36.70Z"
      />
      <path
        className={`lo ${SCAN_LO} ${SCAN_TOP}`}
        d="M109.60 36.10L109.97 36.38L110.10 36.70L109.97 37.02L109.60 37.30L84.40 49.90L83.85 50.08L83.20 50.15L82.55 50.08L82.00 49.90L56.80 37.30L56.43 37.02L56.30 36.70L56.43 36.38L56.80 36.10L82.00 23.50L82.55 23.32L83.20 23.25L83.85 23.32L84.40 23.50Z"
      />
      <path
        className={`lo ${SCAN_LO}`}
        d="M71.56 28.72L99.16 42.52L99.16 50.73M67.24 30.88L94.84 44.68L94.84 52.89M99.16 50.73L94.84 52.89"
      />
      <path className={`lo ${SCAN_LO}`} d="M83.20 71.02L83.20 50.50" />
      <path className={`lo ${SCAN_LO}`} d="M60.40 54.87L71.44 60.39L71.44 53.04L60.40 47.52Z" />
      <path
        className="fill-none! stroke-foreground/40 transition-all duration-300 group-data-[scanned=true]/box:stroke-blue-500!"
        d={glyph}
        strokeLinecap="round"
      />
    </g>
  )
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */
export const AnimatedConveyor = ({ onActiveBoxChange }: AnimatedConveyorProps) => {
  const svgRef = useRef<SVGSVGElement>(null)
  const beltRef = useRef<SVGGElement>(null)
  const padRef = useRef<SVGGElement>(null) // the stamping pad under the arch
  const lightRef = useRef<SVGGElement>(null) // the light on top of the scanner
  const nodes = useRef<(SVGGElement | null)[]>([])
  const onActiveRef = useRef(onActiveBoxChange)
  onActiveRef.current = onActiveBoxChange

  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return

    // hover target = the nearest `.group` ancestor (falls back to the svg itself)
    const host = svg.closest('.group') ?? svg
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let hovering = false
    let speed = 0 // signed: + forward (hover), - reverse (hover lifted)
    let pos = 0 // 0 = starting layout, STOP_POS = end layout
    let last = performance.now()
    let raf = 0
    let dirty = false
    const prevX = INIT_X.map((x) => x)
    const scanned = [...INIT_SCANNED]
    let stamps: Stamp[] = []
    let lit = false

    const setLit = (value: boolean) => {
      if (value === lit) return
      lit = value
      lightRef.current?.setAttribute('data-lit', String(value))
    }

    // the "active" box is the most recently scanned one = the lowest id that is scanned
    let activeId = scanned.findIndex(Boolean)
    const setScanned = (id: number, value: boolean) => {
      scanned[id] = value
      nodes.current[id]?.setAttribute('data-scanned', String(value))
      const next = scanned.findIndex(Boolean)
      if (next !== activeId) {
        activeId = next
        onActiveRef.current?.(next)
      }
    }

    const render = (now: number) => {
      const o = ((pos % SLAT_STEP) + SLAT_STEP) % SLAT_STEP
      beltRef.current?.setAttribute('transform', `translate(${o.toFixed(3)} ${(o / 2).toFixed(3)})`)

      for (let id = 0; id < COUNT; id++) {
        const s = boxState(id, pos)

        if (prevX[id] < STAMP_X && s.x >= STAMP_X) {
          // going forward under the scanner: stamp it
          stamps.push({ id, start: now, marked: false })
        } else if (prevX[id] >= STAMP_X && s.x < STAMP_X) {
          // running back through the scanner: cancel any pending stamp and clear the scan
          stamps = stamps.filter((st) => st.id !== id)
          setScanned(id, false)
        }
        prevX[id] = s.x

        const el = nodes.current[id]
        if (!el) continue
        el.setAttribute('transform', s.transform)
        el.style.opacity = String(s.opacity)
      }
    }

    const renderStamp = (now: number) => {
      let press = 0
      let active = false
      for (const st of stamps) {
        const t = now - st.start
        if (!st.marked && t >= STAMP_DOWN) {
          st.marked = true
          setScanned(st.id, true)
        }
        press = Math.max(press, stampProfile(t))
        if (t >= STAMP_DOWN && t < STAMP_TOTAL + LIGHT_LINGER) active = true
      }
      stamps = stamps.filter((st) => now - st.start < STAMP_TOTAL + LIGHT_LINGER)
      padRef.current?.setAttribute('transform', `translate(0 ${(press * STAMP_DEPTH).toFixed(3)})`)
      padRef.current?.setAttribute('data-stamp', String(press > 0.02))
      setLit(active)
    }

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now

      // hover -> run forward to the end; hover lifted -> run back to the start.
      // Ease down over the last DECEL units, then lock in place.
      const dir = hovering ? 1 : -1
      const dist = dir > 0 ? STOP_POS - pos : pos
      let mag = dist <= 0 ? 0 : dist < DECEL ? Math.max((SPEED * dist) / DECEL, MIN_SPEED) : SPEED
      if (reduce) mag = 0

      speed += (dir * mag - speed) * Math.min(1, dt * EASE)
      if (mag === 0 && Math.abs(speed) < 0.05) speed = 0

      if (mag > 0 && dist <= SNAP) {
        pos = dir > 0 ? STOP_POS : 0
        speed = 0
        dirty = true
      }

      if (speed !== 0 || dirty) {
        pos = clamp(pos + speed * dt, 0, STOP_POS)
        if (pos === 0 || pos === STOP_POS) speed = 0
        dirty = false
        render(now)
      }
      // keep the stamp finishing even if the pointer already left
      if (stamps.length || lit) renderStamp(now)

      raf = requestAnimationFrame(tick)
    }

    const start = () => {
      hovering = true
    }
    const stop = () => {
      hovering = false
    }

    host.addEventListener('pointerenter', start)
    host.addEventListener('pointerleave', stop)
    host.addEventListener('focusin', start)
    host.addEventListener('focusout', stop)
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      host.removeEventListener('pointerenter', start)
      host.removeEventListener('pointerleave', stop)
      host.removeEventListener('focusin', start)
      host.removeEventListener('focusout', stop)
    }
  }, [])

  // DOM order = draw order: farthest box first
  const order = [0, 1, 2]

  return (
    <svg ref={svgRef} aria-hidden="true" className="CEQEN3ry" viewBox="0 0 306 191">
      <defs>
        <linearGradient
          gradientUnits="userSpaceOnUse"
          id="ship-body-light"
          x1="0"
          x2="0"
          y1="0"
          y2="191"
        >
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#f1f1f3" />
        </linearGradient>
        <linearGradient
          gradientUnits="userSpaceOnUse"
          id="ship-body-dark"
          x1="0"
          x2="0"
          y1="0"
          y2="191"
        >
          <stop offset="0" stopColor="#1d1d20" />
          <stop offset="1" stopColor="#121214" />
        </linearGradient>
        <linearGradient id="ship-shade-light" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0.03" />
          <stop offset="1" stopColor="#000" stopOpacity="0.09" />
        </linearGradient>
        <linearGradient id="ship-shade-dark" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0.2" />
          <stop offset="1" stopColor="#000" stopOpacity="0.45" />
        </linearGradient>
        <radialGradient cx="50%" cy="50%" id="ship-glow" r="50%">
          <stop offset="0" stopColor="#3b82f6" stopOpacity="0.16" />
          <stop offset="1" stopColor="#3b82f6" stopOpacity="0" />
        </radialGradient>
        <filter height="200%" id="ship-shadow-blur" width="200%" x="-50%" y="-50%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
        {/* keeps the moving slats inside the belt surface */}
        <clipPath id="belt-clip">
          <path d={BELT_TOP} />
        </clipPath>
      </defs>

      <g
        className="fill-[#F7F7F8] stroke-foreground/45 group-hover:fill-white dark:fill-[#0f0f10] dark:group-hover:fill-[#131314] [&_.lo]:fill-none [&_.lo]:stroke-foreground/15 [&_path]:transition-colors [&_path]:duration-300 [&_path]:[vector-effect:non-scaling-stroke] [&_path:not(.lo)]:fill-[url(#ship-body-light)] dark:[&_path:not(.lo)]:fill-[url(#ship-body-dark)]"
        strokeLinejoin="round"
        strokeWidth="0.9"
      >
        <path
          className="aSKzrXqT stroke-none"
          d="M286.00 164.74L290.41 168.04L291.96 171.94L290.41 175.84L286.00 179.14L271.60 186.34L264.99 188.55L257.20 189.32L249.41 188.55L242.80 186.34L11.20 70.54L6.79 67.24L5.24 63.34L6.79 59.44L11.20 56.14L25.60 48.94L32.21 46.73L40.00 45.96L47.79 46.73L54.40 48.94Z"
          opacity={0.5}
        />
        <path d="M52.76 37.18L52.81 37.05L52.96 36.94L56.32 35.26L56.54 35.19L56.80 35.16L57.06 35.19L57.28 35.26L60.64 36.94L60.79 37.05L60.84 37.18L60.84 50.14L60.79 50.27L60.64 50.38L57.28 52.06L57.06 52.13L56.80 52.16L56.54 52.13L56.32 52.06L52.96 50.38L52.81 50.27L52.76 50.14Z" />
        <path d="M23.96 51.58L24.01 51.45L24.16 51.34L27.52 49.66L27.74 49.59L28.00 49.56L28.26 49.59L28.48 49.66L31.84 51.34L31.99 51.45L32.04 51.58L32.04 64.54L31.99 64.67L31.84 64.78L28.48 66.46L28.26 66.53L28.00 66.56L27.74 66.53L27.52 66.46L24.16 64.78L24.01 64.67L23.96 64.54Z" />
        <path d="M273.56 147.58L273.61 147.45L273.76 147.34L277.12 145.66L277.34 145.59L277.60 145.56L277.86 145.59L278.08 145.66L281.44 147.34L281.59 147.45L281.64 147.58L281.64 160.54L281.59 160.67L281.44 160.78L278.08 162.46L277.86 162.53L277.60 162.56L277.34 162.53L277.12 162.46L273.76 160.78L273.61 160.67L273.56 160.54Z" />
        <path d="M244.76 161.98L244.81 161.85L244.96 161.74L248.32 160.06L248.54 159.99L248.80 159.96L249.06 159.99L249.28 160.06L252.64 161.74L252.79 161.85L252.84 161.98L252.84 174.94L252.79 175.07L252.64 175.18L249.28 176.86L249.06 176.93L248.80 176.96L248.54 176.93L248.32 176.86L244.96 175.18L244.81 175.07L244.76 174.94Z" />
        <path d="M157.30 93.84L157.38 93.65L157.60 93.48L165.76 89.40L166.09 89.29L166.48 89.25L166.87 89.29L167.20 89.40L177.28 94.44L177.50 94.61L177.58 94.80L177.58 96.10L177.50 96.29L177.28 96.46L169.12 100.54L168.79 100.65L168.40 100.69L168.01 100.65L167.68 100.54L157.60 95.50L157.38 95.33L157.30 95.14Z" />
        <path d="M108.82 118.08L108.90 117.89L109.12 117.72L117.28 113.64L117.61 113.53L118.00 113.49L118.39 113.53L118.72 113.64L128.80 118.68L129.02 118.85L129.10 119.04L129.10 120.34L129.02 120.53L128.80 120.70L120.64 124.78L120.31 124.89L119.92 124.93L119.53 124.89L119.20 124.78L109.12 119.74L108.90 119.57L108.82 119.38Z" />
        <path d="M10.33 36.82L11.49 33.90L14.80 31.42L31.60 23.02L36.56 21.36L42.40 20.78L48.24 21.36L53.20 23.02L290.80 141.82L294.11 144.30L295.27 147.22L295.27 154.78L294.11 157.70L290.80 160.18L274.00 168.58L269.04 170.24L263.20 170.82L257.36 170.24L252.40 168.58L14.80 49.78L11.49 47.30L10.33 44.38Z" />
        <path
          className="lo"
          d="M290.80 141.82L294.11 144.30L295.27 147.22L294.11 150.14L290.80 152.62L274.00 161.02L269.04 162.68L263.20 163.26L257.36 162.68L252.40 161.02L14.80 42.22L11.49 39.74L10.33 36.82L11.49 33.90L14.80 31.42L31.60 23.02L36.56 21.36L42.40 20.78L48.24 21.36L53.20 23.02Z"
        />
        <path
          className="lo fill-[url(#ship-shade-light)]! stroke-none! dark:fill-[url(#ship-shade-dark)]!"
          d="M14.80 49.78L252.40 168.58L252.40 161.02L14.80 42.22Z"
        />
        <path
          className="lo"
          d="M16.96 47.08L16.80 46.25L16.33 45.39L15.63 44.62L14.80 44.06L13.97 43.79L13.27 43.86L12.80 44.26L12.64 44.92L12.80 45.75L13.27 46.61L13.97 47.38L14.80 47.94L15.63 48.21L16.33 48.14L16.80 47.74ZM254.56 165.88L254.40 165.05L253.93 164.19L253.23 163.42L252.40 162.86L251.57 162.59L250.87 162.66L250.40 163.06L250.24 163.72L250.40 164.55L250.87 165.41L251.57 166.18L252.40 166.74L253.23 167.01L253.93 166.94L254.40 166.54ZM20.80 49.00L246.40 161.80"
        />

        {/* belt slats: animated, clipped to the belt surface */}
        <g clipPath="url(#belt-clip)">
          <g ref={beltRef}>
            <path className="lo" d={SLATS} />
          </g>
        </g>

        {/* far scanner post */}
        <path d="M162.86 36.22L162.99 35.90L163.36 35.62L166.24 34.18L166.79 34.00L167.44 33.93L168.09 34.00L168.64 34.18L171.52 35.62L171.89 35.90L172.02 36.22L172.02 95.62L171.89 95.94L171.52 96.22L168.64 97.66L168.09 97.84L167.44 97.91L166.79 97.84L166.24 97.66L163.36 96.22L162.99 95.94L162.86 95.62Z" />

        {/* boxes always sit below the scanner */}
        <g>
          {order.map((id) => (
            <Box key={id} id={id} glyph={BOX_GLYPHS[id]} nodes={nodes} />
          ))}
        </g>

        {/* scanner arch */}
        <path d="M140.60 53.74L140.65 53.61L140.80 53.50L142.72 52.54L142.94 52.47L143.20 52.44L143.46 52.47L143.68 52.54L145.60 53.50L145.75 53.61L145.80 53.74L145.80 54.39L145.75 54.52L145.60 54.63L143.68 55.59L143.46 55.66L143.20 55.69L142.94 55.66L142.72 55.59L140.80 54.63L140.65 54.52L140.60 54.39Z" />
        <g ref={padRef} className="group/pad" data-stamp="false">
          <path
            className="group-data-[stamp=true]/pad:stroke-blue-500/80!"
            d="M123.74 54.39L123.87 54.06L124.24 53.79L142.00 44.91L142.55 44.72L143.20 44.66L143.85 44.72L144.40 44.91L162.16 53.79L162.53 54.06L162.66 54.39L162.66 60.87L162.53 61.19L162.16 61.47L144.40 70.35L143.85 70.53L143.20 70.60L142.55 70.53L142.00 70.35L124.24 61.47L123.87 61.19L123.74 60.87Z"
          />
          <path
            className="lo group-data-[stamp=true]/pad:stroke-blue-500/70!"
            d="M162.16 53.79L162.53 54.06L162.66 54.39L162.53 54.71L162.16 54.99L144.40 63.87L143.85 64.05L143.20 64.12L142.55 64.05L142.00 63.87L124.24 54.99L123.87 54.71L123.74 54.39L123.87 54.06L124.24 53.79L142.00 44.91L142.55 44.72L143.20 44.66L143.85 44.72L144.40 44.91Z"
          />
          <path
            className="lo group-data-[stamp=true]/pad:stroke-blue-500/70!"
            d="M123.04 57.95L143.20 68.03L163.36 57.95"
          />
        </g>
        <path d="M113.66 60.10L113.79 59.78L114.16 59.50L165.52 33.82L166.07 33.64L166.72 33.57L167.37 33.64L167.92 33.82L172.24 35.98L172.61 36.26L172.74 36.58L172.74 41.98L172.61 42.30L172.24 42.58L120.88 68.26L120.33 68.44L119.68 68.51L119.03 68.44L118.48 68.26L114.16 66.10L113.79 65.82L113.66 65.50Z" />
        <path
          className="lo"
          d="M172.24 35.98L172.61 36.26L172.74 36.58L172.61 36.90L172.24 37.18L120.88 62.86L120.33 63.04L119.68 63.11L119.03 63.04L118.48 62.86L114.16 60.70L113.79 60.42L113.66 60.10L113.79 59.78L114.16 59.50L165.52 33.82L166.07 33.64L166.72 33.57L167.37 33.64L167.92 33.82Z"
        />
        {/* scanner light: cap turns blue-500 while stamping */}
        <g ref={lightRef} className="group/light" data-lit="false">
          <path
            className="transition-all duration-200 group-data-[lit=true]/light:fill-blue-500! group-data-[lit=true]/light:stroke-blue-500!"
            d="M163.71 32.76L163.99 32.05L164.80 31.44L166.01 31.04L167.44 30.90L168.87 31.04L170.08 31.44L170.89 32.05L171.17 32.76L171.17 36.22L170.89 36.93L170.08 37.54L168.87 37.94L167.44 38.09L166.01 37.94L164.80 37.54L163.99 36.93L163.71 36.22Z"
          />
        </g>

        {/* near scanner post */}
        <path d="M114.38 60.46L114.51 60.14L114.88 59.86L117.76 58.42L118.31 58.24L118.96 58.17L119.61 58.24L120.16 58.42L123.04 59.86L123.41 60.14L123.54 60.46L123.54 119.86L123.41 120.18L123.04 120.46L120.16 121.90L119.61 122.08L118.96 122.15L118.31 122.08L117.76 121.90L114.88 120.46L114.51 120.18L114.38 119.86Z" />
      </g>
    </svg>
  )
}
