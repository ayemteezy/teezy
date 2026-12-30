import { type CSSProperties } from 'react'

import { DottedMap, type Marker } from './dotted-map'

type AvailabilityMarker = Marker & { label: string }
type Point = { x: number; y: number }

const MAP_WIDTH = 150
const MARKER_SIZE = 0.6
const MARKER_COLOR = '#3B82F6'
const LABEL_OFFSET = 4 // gap between marker and label, in map units
const LABEL_CHAR_WIDTH = 1.9 // rough width of one label character, in map units

// Pings start just after the arc connects (its ease-out is ~90% done at ~1s)
const PING_DELAY_MS = 1100
const PING_OFFSETS_MS = [0, 800]

// CSS (not SMIL) so the ping is tied to the card's :hover and stops when the hover ends
const PING_CSS = `
.visitor-ping { opacity: 0; transform-box: fill-box; transform-origin: center; }
.group:hover .visitor-ping { animation: visitor-ping 1.6s cubic-bezier(0, 0, 0.2, 1) infinite; animation-delay: var(--ping-delay); }
@keyframes visitor-ping {
  0% { transform: scale(1); opacity: 0.9; }
  80%, 100% { transform: scale(3.4); opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .group:hover .visitor-ping { animation: none; } }
`

// First marker is the developer (arc start), second is the visitor (arc end).
// The visitor is hardcoded until a dynamic location getter exists.
const MARKERS: AvailabilityMarker[] = [
  { lat: 28.6139, lng: 77.209, size: MARKER_SIZE, label: 'NEW DELHI' },
  { lat: 14.5995, lng: 120.9842, size: MARKER_SIZE, label: 'MANILA' },
]

const DeveloperMarker = ({ x, y }: Point) => (
  <>
    <rect x={x - 1.9} y={y - 1.9} width={3.8} height={3.8} fill={MARKER_COLOR} opacity={0.2} />
    <rect x={x - 0.9} y={y - 0.9} width={1.8} height={1.8} fill={MARKER_COLOR} />
  </>
)

const VisitorMarker = ({ x, y }: Point) => (
  <>
    <style>{PING_CSS}</style>
    {PING_OFFSETS_MS.map((offset) => (
      <circle
        key={offset}
        className="visitor-ping"
        cx={x}
        cy={y}
        r={1.8}
        fill="none"
        stroke={MARKER_COLOR}
        strokeWidth={1}
        vectorEffect="non-scaling-stroke"
        style={{ '--ping-delay': `${PING_DELAY_MS + offset}ms` } as CSSProperties}
      />
    ))}
    <circle cx={x} cy={y} r={2.4} fill={MARKER_COLOR} opacity={0.2} />
    <circle cx={x} cy={y} r={1.8} fill="none" stroke={MARKER_COLOR} strokeWidth={0.35} />
    <circle cx={x} cy={y} r={0.9} fill={MARKER_COLOR} />
  </>
)

const MarkerLabel = ({ x, y, text }: Point & { text: string }) => {
  // flip to the left when the label would run off the right edge
  const flip = x + LABEL_OFFSET + text.length * LABEL_CHAR_WIDTH > MAP_WIDTH - 1

  return (
    <text
      x={flip ? x - LABEL_OFFSET : x + LABEL_OFFSET}
      y={y + 0.9}
      textAnchor={flip ? 'end' : 'start'}
      fill="#A3A3A3"
      fontSize={2.5}
      fontWeight={600}
      letterSpacing={0.45}
      fontFamily="Arial, sans-serif"
    >
      {text}
    </text>
  )
}

export const AvailabilityMap = () => (
  <div className="absolute inset-0 z-0 flex items-center justify-center">
    <DottedMap
      connect
      width={MAP_WIDTH}
      markers={MARKERS}
      dotColor="#737373"
      markerColor={MARKER_COLOR}
      dotRadius={0.25}
      className="h-full w-full"
      renderMarkerOverlay={({ marker, x, y, index }) => (
        <g key={marker.label}>
          {index === 0 ? <DeveloperMarker x={x} y={y} /> : <VisitorMarker x={x} y={y} />}
          <MarkerLabel x={x} y={y} text={marker.label.toUpperCase()} />
        </g>
      )}
    />
  </div>
)
