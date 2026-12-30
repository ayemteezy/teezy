import type { ReactNode } from 'react'

import Scales from '@/components/ui/scales'

const corners = [
  '-top-[4px] -left-[4px]',
  '-top-[4px] -right-[4px]',
  '-bottom-[4px] -left-[4px]',
  '-bottom-[4px] -right-[4px]',
]

export const SectionSpacer = ({ children }: { children?: ReactNode }) => {
  return (
    <div className="relative container min-h-11">
      {/* full-bleed hatch layer */}
      <div
        aria-hidden
        className="absolute inset-y-0 left-1/2 w-svw -translate-x-1/2 border-y bg-accent/15 shadow"
      >
        <Scales />
      </div>

      {/* solid center, same width as the page's side borders */}
      <div className="relative z-10 flex min-h-11 items-center justify-center border-x bg-background">
        {corners.map((position) => (
          <span
            key={position}
            aria-hidden
            className={`absolute size-1.5 bg-background ring-2 ring-background after:absolute after:inset-0 after:bg-muted-foreground/40 ${position}`}
          />
        ))}
        {children && <div className="flex items-center gap-4 px-10 py-8">{children}</div>}
      </div>
    </div>
  )
}
