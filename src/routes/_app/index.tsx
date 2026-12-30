import { createFileRoute } from '@tanstack/react-router'

import { SectionSpacer } from '@/components/common/section-spacer'
import { Bento } from '@/features/_app/bento'
import { Hero } from '@/features/_app/hero'

export const Route = createFileRoute('/_app/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="relative">
      <div className="space-y-24">
        {/* TOP BLUR */}
        <div
          aria-hidden
          className="pointer-events-none fixed inset-x-0 top-0 z-20 h-20 bg-transparent mask-[linear-gradient(to_bottom,black_0%,transparent_100%)] backdrop-blur-sm"
        />

        {/* HOMEPAGE LAYOUT */}
        <div>
          <Hero />
          <SectionSpacer />
          <Bento />
          <SectionSpacer />
        </div>
      </div>
    </div>
  )
}
