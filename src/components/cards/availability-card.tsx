import { AvailabilityMap } from '../ui/availability-map'
import { Card, CardHeader, CardTitle } from '../ui/card'

export const AvailabilityCard = () => {
  return (
    <Card className="group relative col-span-7 min-h-75 border bg-background py-4 text-center ring-0 md:col-span-1 lg:col-span-3">
      {/* STEALTH BACKGROUND GRADIENT (Dominantly Transparent) */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-linear-to-br from-transparent from-30% to-foreground/10 opacity-0 transition-opacity duration-500 ease-in-out group-hover:opacity-100" />

      <CardHeader className="absolute z-10 w-full text-start">
        <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase transition-colors duration-500 ease-in group-hover:text-blue-500">
          AVAILABILITY
        </p>
        <CardTitle className="font-sans text-xl text-neutral-300">
          Flexible hours tailored to your timezone
        </CardTitle>
      </CardHeader>

      <AvailabilityMap />
    </Card>
  )
}
