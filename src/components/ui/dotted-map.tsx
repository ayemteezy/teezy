import * as React from 'react'
import { createMap } from 'svg-dotted-map'

import { cn } from '@/lib/utils'

export interface Marker {
  lat: number
  lng: number
  size?: number
  pulse?: boolean
}

/** addMarkers returns markers with lat/lng removed; only x, y and other props (e.g. size) remain */
type MapMarker<M extends Marker> = Omit<M, 'lat' | 'lng'> & {
  x: number
  y: number
}

export interface DottedMapProps<M extends Marker = Marker> extends React.SVGProps<SVGSVGElement> {
  width?: number
  height?: number
  mapSamples?: number
  markers?: M[]
  dotColor?: string
  markerColor?: string
  dotRadius?: number
  stagger?: boolean
  pulse?: boolean

  /**
   * Draw an arc from markers[0] (developer) to markers[1] (visitor).
   * It "writes" itself while an ancestor with the `group` class is hovered and
   * un-writes (backwards) when the hover ends.
   */
  connect?: boolean
  /** defaults to `markerColor` */
  arcColor?: string
  arcWidth?: number
  /** how long the arc takes to write / un-write, in ms */
  arcDuration?: number

  renderMarkerOverlay?: (args: {
    marker: MapMarker<M>
    index: number
    x: number
    y: number
    r: number
  }) => React.ReactNode
}

type Point = { x: number; y: number }

/** Quadratic curve that bows upward like a flight path; longer trips bow higher. */
function arcPath(a: Point, b: Point) {
  const distance = Math.hypot(b.x - a.x, b.y - a.y)
  const cx = (a.x + b.x) / 2
  const cy = Math.max(1, Math.min(a.y, b.y) - distance * 0.3)
  return {
    d: `M${a.x.toFixed(2)} ${a.y.toFixed(2)}Q${cx.toFixed(2)} ${cy.toFixed(2)} ${b.x.toFixed(2)} ${b.y.toFixed(2)}`,
    distance,
  }
}

export function DottedMap<M extends Marker = Marker>({
  width = 150,
  height = 75,
  mapSamples = 5000,
  markers = [],
  dotColor = 'currentColor',
  markerColor = '#FF6900',
  dotRadius = 0.2,
  stagger = true,
  pulse = false,
  connect = false,
  arcColor,
  arcWidth = 0.45,
  arcDuration = 1400,
  renderMarkerOverlay,
  className,
  style,
  ...svgProps
}: DottedMapProps<M>) {
  const gradientId = React.useId()
  const { points, addMarkers } = createMap({
    width,
    height,
    mapSamples,
  })
  const processedMarkers = addMarkers(markers)

  // Compute stagger helpers in a single, simple pass
  const { xStep, yToRowIndex } = React.useMemo(() => {
    const sorted = [...points].sort((a, b) => a.y - b.y || a.x - b.x)
    const rowMap = new Map<number, number>()
    let step = 0
    let prevY = Number.NaN
    let prevXInRow = Number.NaN

    for (const p of sorted) {
      if (p.y !== prevY) {
        // new row
        prevY = p.y
        prevXInRow = Number.NaN
        if (!rowMap.has(p.y)) rowMap.set(p.y, rowMap.size)
      }
      if (!Number.isNaN(prevXInRow)) {
        const delta = p.x - prevXInRow
        if (delta > 0) step = step === 0 ? delta : Math.min(step, delta)
      }
      prevXInRow = p.x
    }

    return { xStep: step || 1, yToRowIndex: rowMap }
  }, [points])

  // Final on-screen position of a marker (includes the stagger offset of its row)
  const placeMarker = (marker: Point): Point => {
    const rowIndex = yToRowIndex.get(marker.y) ?? 0
    const offsetX = stagger && rowIndex % 2 === 1 ? xStep / 2 : 0
    return { x: marker.x + offsetX, y: marker.y }
  }

  const dev = processedMarkers[0] ? placeMarker(processedMarkers[0]) : null
  const visitor = processedMarkers[1] ? placeMarker(processedMarkers[1]) : null
  const arc = connect && dev && visitor ? arcPath(dev, visitor) : null
  const strokeColor = arcColor ?? markerColor

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={cn('text-gray-500 dark:text-gray-500', className)}
      style={{ width: '100%', height: '100%', ...style }}
      {...svgProps}
    >
      {points.map((point, index) => {
        const rowIndex = yToRowIndex.get(point.y) ?? 0
        const offsetX = stagger && rowIndex % 2 === 1 ? xStep / 2 : 0
        return (
          <circle
            cx={point.x + offsetX}
            cy={point.y}
            r={dotRadius}
            fill={dotColor}
            key={`${point.x}-${point.y}-${index}`}
          />
        )
      })}

      {/* Animated developer-to-visitor connection */}
      {arc && dev && visitor && arc.distance > 1 && (
        <g pointerEvents="none">
          <defs>
            {/* slightly softer at the developer, full strength at the visitor */}
            <linearGradient
              gradientUnits="userSpaceOnUse"
              id={gradientId}
              x1={dev.x}
              x2={visitor.x}
              y1={dev.y}
              y2={visitor.y}
            >
              <stop offset="0" stopColor={strokeColor} stopOpacity="0.6" />
              <stop offset="1" stopColor={strokeColor} stopOpacity="1" />
            </linearGradient>
          </defs>
          {/*
            pathLength=1 + dasharray=1 lets us animate the whole stroke with one number.
            Hovered: offset 1.05 -> 0 writes it from the developer to the visitor.
            Un-hovered: the same transition runs backwards, erasing it toward the developer.
          */}
          <path
            d={arc.d}
            fill="none"
            pathLength={1}
            stroke={`url(#${gradientId})`}
            strokeDasharray={1}
            strokeLinecap="round"
            strokeWidth={arcWidth}
            className="transition-[stroke-dashoffset] ease-[cubic-bezier(0.22,1,0.36,1)] [stroke-dashoffset:1.05] group-hover:[stroke-dashoffset:0] motion-reduce:transition-none"
            style={{ transitionDuration: `${arcDuration}ms` }}
          />
        </g>
      )}

      {/* Developer and visitor markers */}
      {processedMarkers.map((marker, index) => {
        const { x, y } = placeMarker(marker)
        const r = marker.size ?? dotRadius
        const shouldPulse = pulse ? marker.pulse !== false : marker.pulse === true
        const pulseTo = r * 2.8

        return (
          <g key={`${marker.x}-${marker.y}-${index}`}>
            {/* Marker center */}
            <circle cx={x} cy={y} r={r} fill={markerColor} />

            {/* Pulsing ring */}
            {shouldPulse && (
              <g pointerEvents="none">
                {[0, 0.7].map((delay) => (
                  <circle
                    key={delay}
                    cx={x}
                    cy={y}
                    r={r}
                    fill="none"
                    stroke={markerColor}
                    strokeWidth={0.35}
                  >
                    <animate
                      attributeName="r"
                      values={`${r};${pulseTo}`}
                      dur="1.4s"
                      begin={`${delay}s`}
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="opacity"
                      values="1;0"
                      dur="1.4s"
                      begin={`${delay}s`}
                      repeatCount="indefinite"
                    />
                  </circle>
                ))}
              </g>
            )}

            {/* Custom marker ring and location label */}
            {renderMarkerOverlay?.({
              marker: { ...marker, x, y },
              index,
              x,
              y,
              r,
            })}
          </g>
        )
      })}
    </svg>
  )
}
