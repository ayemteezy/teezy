import { useNavigate } from '@tanstack/react-router'
import { cn } from 'cn'
import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'

interface NavItemProps {
  label: string
  href: string
  icon: LucideIcon
  isHighlighted: boolean
  onHover: () => void
}

export const NavItem = ({ label, href, icon: Icon, isHighlighted, onHover }: NavItemProps) => {
  const navigate = useNavigate()

  return (
    <Button
      onClick={() => navigate({ to: href })}
      onMouseEnter={onHover}
      onFocus={onHover}
      size="lg"
      className={cn(
        'relative isolate rounded-full bg-transparent px-5 font-mono text-[13px] text-muted-foreground capitalize shadow-none transition-colors duration-200 hover:bg-transparent hover:text-foreground',
        isHighlighted && 'text-foreground',
      )}
    >
      {isHighlighted && (
        <motion.span
          layoutId="nav-pill"
          transition={{ type: 'spring', stiffness: 400, damping: 40 }}
          className="absolute inset-0 -z-10 rounded-full bg-linear-to-b from-foreground/15 to-foreground/5 shadow-[inset_0_1px_0_0_color-mix(in_oklab,var(--foreground)_20%,transparent,0_4px_12px_rgb(0_0_0/0.6))] ring-1 ring-foreground/15 backdrop-blur-md"
        />
      )}

      <span className="sm:hidden">
        <Icon className="size-4" />
      </span>

      <span className="hidden sm:inline">{label}</span>
    </Button>
  )
}
