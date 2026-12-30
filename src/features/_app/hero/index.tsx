import { Highlight } from '@/components/common/highlight'
import { AuroraText } from '@/components/ui/aurora-text'
import { CTA } from '@/components/ui/cta'

export const Hero = () => {
  return (
    <section className="container flex min-h-dvh flex-col overflow-hidden pt-9">
      <div className="relative flex flex-1 flex-col border-x border-y">
        <div
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-56 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/10 blur-3xl sm:h-72 sm:w-104 lg:h-88 lg:w-xl"
        />

        {/* Content */}
        <div className="relative flex flex-1 flex-col items-center justify-center px-5 py-16 text-center md:px-12">
          <div className="flex flex-col items-center">
            <Highlight />

            <div className="flex w-full flex-col items-center">
              <h1 className="mt-5 max-w-4xl font-heading text-4xl leading-[0.95] font-semibold tracking-tight text-balance sm:text-5xl md:text-6xl lg:text-7xl">
                Building clean
                <br />
                <AuroraText className="italic">web experiences.</AuroraText>
              </h1>

              <p className="mt-6 max-w-[34ch] text-base leading-7 text-pretty text-foreground/60 sm:max-w-[52ch] sm:text-lg sm:leading-8">
                I&apos;m Laurence Lester Cariño — a full stack developer building high-performance
                web software, transforming complex backend systems into simple, thoughtful user
                experiences.
              </p>
            </div>
          </div>
        </div>
      </div>
      <CTA />
    </section>
  )
}
