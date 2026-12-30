import { ArrowRightIcon } from 'lucide-react'

import { AnimatedReceipt } from '@/components/ui/animated-receipt'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle } from '@/components/ui/card'

import dew from '../sounds/dew'
import nib from '../sounds/nib'
import { useSound } from '../sounds/react-bits-sound'

export const MethodologyCard = () => {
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
      className="group relative col-span-7 min-h-75 cursor-pointer border bg-background py-4 text-center ring-0 md:col-span-1 lg:col-span-5"
      // Mouse only, so a touch tap doesn't trigger the hover sound before the click sound
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') playHover()
      }}
      onClick={() => playClick()}
    >
      {/* STEALTH BACKGROUND GRADIENT (Dominantly Transparent) */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-linear-to-br from-transparent from-30% to-foreground/10 opacity-0 transition-opacity duration-500 ease-in-out group-hover:opacity-100" />

      {/* GLOW */}
      <div className="pointer-events-none absolute top-[50%] left-[50%] z-0 size-6 translate-x-[-50%] translate-y-[-40%] transform-[rotateX(60deg)_rotateZ(45deg)] rounded-full bg-blue-400/12 opacity-0 blur-3xl transition-all duration-1500 ease-in-out group-hover:size-120 group-hover:opacity-100" />

      <CardHeader className="absolute z-10 w-full text-start">
        <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase transition-colors duration-500 ease-in group-hover:text-blue-500">
          METHODOLOGY
        </p>
        <CardTitle className="font-sans text-xl text-neutral-300">
          Writing clean, highly maintainable code
        </CardTitle>
      </CardHeader>

      <div className="absolute inset-0 z-5 mt-15 flex items-center justify-center">
        <div className="w-full origin-center scale-135 lg:scale-90">
          <AnimatedReceipt />
        </div>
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
