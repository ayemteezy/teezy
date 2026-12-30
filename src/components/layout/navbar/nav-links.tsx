import { useMatchRoute } from '@tanstack/react-router'
import { useState } from 'react'

import { APP_ROUTES } from '@/constants/routes'

import { NavItem } from './nav-item'

export const NavLinks = () => {
  const matchRoute = useMatchRoute()
  const [hoveredHref, setHoveredHref] = useState<string | null>(null)

  const activeHref =
    APP_ROUTES.find((route) => matchRoute({ to: route.href, fuzzy: true }))?.href ?? null

  const highlightedHref = hoveredHref ?? activeHref

  return (
    <div className="flex items-center" onMouseLeave={() => setHoveredHref(null)}>
      {APP_ROUTES.map((route) => (
        <NavItem
          key={route.label}
          label={route.label}
          href={route.href}
          icon={route.icon}
          isHighlighted={highlightedHref === route.href}
          onHover={() => setHoveredHref(route.href)}
        />
      ))}
    </div>
  )
}
