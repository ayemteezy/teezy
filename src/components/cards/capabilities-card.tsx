import { ArrowRightIcon } from 'lucide-react'
import { useState } from 'react'

import dew from '@/components/sounds/dew'
import nib from '@/components/sounds/nib'
import { useSound } from '@/components/sounds/react-bits-sound'
import { AnimatedConveyor } from '@/components/ui/animated-conveyor'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle } from '@/components/ui/card'

// One label per box, indexed by box id: 0 = chart box, 1 = shield box, 2 = <T> box.
// The <T> box starts out scanned, so its label is the resting text.
const BOX_LABELS = ['Growing With Every Build', 'Secure by Default', 'Typed End to End']
const INITIAL_BOX = 2

export const CapabilitiesCard = () => {
  const [activeBox, setActiveBox] = useState(INITIAL_BOX)

  const playClick = useSound(nib, {
    pitch: -7.5,
    tone: 1,
    space: -0.79,
    punch: -0.6,
    variation: 0.28,
  })
  const playHover = useSound(dew, {
    pitch: 0.5,
    tone: -1,
    length: 0.95,
    space: -1,
    punch: 1,
    volume: -15,
  })
  return (
    <Card
      className="group relative col-span-7 min-h-75 cursor-pointer border bg-background py-4 text-center ring-0 md:col-span-1 lg:col-span-3"
      // Mouse only, so a touch tap doesn't trigger the hover sound before the click sound
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') playHover()
      }}
      onClick={() => playClick()}
    >
      {/* STEALTH BACKGROUND GRADIENT (Dominantly Transparent) */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-linear-to-br from-transparent from-30% to-foreground/10 opacity-0 transition-opacity duration-500 ease-in-out group-hover:opacity-100" />

      <CardHeader className="absolute z-10 w-full text-start">
        <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase transition-colors duration-500 ease-in group-hover:text-blue-500">
          CAPABILITIES
        </p>
        <CardTitle className="font-sans text-xl text-neutral-300">
          Building type-safe, production-ready systems
        </CardTitle>
      </CardHeader>

      <div className="absolute inset-0 z-5 mt-15 flex translate-x-20 items-center justify-center md:translate-10">
        <div className="w-full origin-center scale-110 lg:scale-100">
          <AnimatedConveyor onActiveBoxChange={setActiveBox} />
        </div>
      </div>

      <div className="absolute bottom-4 left-4">
        {/* key remounts the <p> on every change so the swap animates in */}
        <p
          key={activeBox}
          className="animate-in font-mono text-[10px] tracking-widest uppercase duration-300 fade-in slide-in-from-bottom-1"
        >
          {BOX_LABELS[activeBox]}
        </p>
      </div>

      <Button
        className="cubic-bezier(0.22,1,0.36,1) pointer-events-none absolute right-4 bottom-4 z-10 translate-y-1.5 -rotate-x-80 rounded-full p-5 opacity-0 transition-all duration-100 group-hover:translate-y-0 group-hover:rotate-x-0 group-hover:opacity-100"
        variant="secondary"
        size="icon"
      >
        <ArrowRightIcon />
      </Button>
    </Card>
  )
}
