import { useState } from 'react'
import StackIcon from 'tech-stack-icons'

import { Marquee } from '@/components/ui/marquee'
import { STACK } from '@/constants/stack'
import { cn } from '@/lib/utils'
import { useTheme } from '@/providers/theme-provider'

const ALL = 'all'
const SECONDS_PER_ITEM = 5
const FLIP_STAGGER_MS = 35
const FLIP_MAX_DELAY_MS = 450

const rows = STACK.slice(0, 4)

const tabs = [
  { value: ALL, label: 'All' },
  ...rows.map(({ category }) => ({ value: category, label: category })),
]

type StackItem = (typeof STACK)[number]['items'][number]
type IconVariant = 'light' | 'dark'

type ChipProps = {
  item: StackItem
  variant: IconVariant
  /** When set, the chip flips up on mount, staggered by its index */
  flipIndex?: number
}

const Chip = ({ item, variant, flipIndex }: ChipProps) => {
  const flip = flipIndex !== undefined

  return (
    <div
      className={cn(
        'flex cursor-default items-center gap-1.5 rounded-[2.5px] border bg-background px-2 py-1 text-[10px] font-medium whitespace-nowrap text-muted-foreground shadow transition duration-100 ease-in-out hover:border-muted-foreground/50 hover:text-foreground',
        flip && 'origin-bottom animate-chip-flip motion-reduce:animate-none',
      )}
      style={
        flip
          ? { animationDelay: `${Math.min(flipIndex * FLIP_STAGGER_MS, FLIP_MAX_DELAY_MS)}ms` }
          : undefined
      }
    >
      <StackIcon className="size-3" name={item.name} variant={variant} />
      <p>{item.label}</p>
    </div>
  )
}

type FilterBarProps = {
  value: string
  onChange: (value: string) => void
}

const FilterBar = ({ value, onChange }: FilterBarProps) => (
  <div className="absolute bottom-4 left-4 z-10 flex items-start justify-center gap-4">
    {tabs.map((tab) => {
      const active = value === tab.value

      return (
        <button
          key={tab.value}
          type="button"
          aria-pressed={active}
          onClick={() => onChange(tab.value)}
          className={cn(
            'flex cursor-pointer items-center justify-center gap-2 font-mono text-[10px] font-semibold tracking-widest uppercase transition-colors',
            active ? 'text-foreground' : 'text-muted-foreground/60 hover:text-muted-foreground',
          )}
        >
          <span
            className={cn(
              'size-1.5 border transition-colors',
              active ? 'border-blue-500 bg-blue-500' : 'border-muted-foreground/60',
            )}
          />
          {tab.label}
        </button>
      )
    })}
  </div>
)

export const ExpertiseMarquee = () => {
  const { theme } = useTheme()
  const variant: IconVariant = theme === 'dark' ? 'dark' : 'light'

  const [filter, setFilter] = useState(ALL)
  const selected = rows.find(({ category }) => category === filter)

  return (
    <>
      <FilterBar value={filter} onChange={setFilter} />

      <div className="absolute inset-x-0 top-[35%] flex flex-col gap-0.5 overflow-visible lg:top-[30%]">
        {selected ? (
          <div key={selected.category} className="flex flex-wrap gap-2 px-4">
            {selected.items.map((item, index) => (
              <Chip key={item.name} item={item} variant={variant} flipIndex={index} />
            ))}
          </div>
        ) : (
          rows.map((stack, index) => (
            <Marquee
              key={stack.category}
              reverse={index % 2 !== 0}
              className="gap-2 px-0 py-1 [--gap:8px] **:play-state-[inherit] hover:paused"
              style={
                {
                  '--duration': `${stack.items.length * SECONDS_PER_ITEM}s`,
                } as React.CSSProperties
              }
            >
              {stack.items.map((item, itemIndex) => (
                <Chip key={item.name} item={item} variant={variant} flipIndex={itemIndex} />
              ))}
            </Marquee>
          ))
        )}
      </div>
    </>
  )
}
