import { Card, CardHeader, CardTitle } from '@/components/ui/card'
import { ExpertiseMarquee } from '@/components/ui/expertise-marquee'
import { GridPattern } from '@/components/ui/grid-pattern'

export const ExpertiseCard = () => {
  return (
    <Card className="group relative col-span-7 min-h-75 border bg-background py-4 text-center ring-0 md:col-span-1 lg:col-span-4">
      {/* STEALTH BACKGROUND GRADIENT (Dominantly Transparent) */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-linear-to-br from-transparent from-30% to-foreground/10 opacity-0 transition-opacity duration-500 ease-in-out group-hover:opacity-100" />

      {/* SIDE FADES */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-5 w-8 bg-linear-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-5 w-8 bg-linear-to-l from-background to-transparent" />

      <CardHeader className="absolute z-8 w-full text-start">
        <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase transition-colors duration-500 ease-in group-hover:text-blue-500">
          EXPERTISE
        </p>
        <CardTitle className="font-sans text-xl text-neutral-300">
          Proficient in modern web tools and workflows
        </CardTitle>
      </CardHeader>

      <div className="pointer-events-none absolute top-0 -left-1/2 h-[200%] w-[200%] transform-[rotateX(60deg)_rotateZ(45deg)] transform-3d">
        <GridPattern className="absolute inset-0 h-full w-full mask-[radial-gradient(ellipse_at_center,white,transparent_70%)] opacity-40" />
      </div>

      <ExpertiseMarquee />
    </Card>
  )
}
