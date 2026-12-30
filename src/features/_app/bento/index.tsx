import { AvailabilityCard } from '@/components/cards/availability-card'
import { CapabilitiesCard } from '@/components/cards/capabilities-card'
import { ExpertiseCard } from '@/components/cards/expertise-card'
import { MethodologyCard } from '@/components/cards/methodology-card'
import { WorkspaceCard } from '@/components/cards/workspace-card'
import Scales from '@/components/ui/scales'

export const Bento = () => {
  return (
    <div className="container border-y">
      <div className="relative grid grid-cols-1 gap-2 border p-2 shadow md:grid-cols-2 lg:grid-cols-9">
        <Scales />
        <MethodologyCard />
        <ExpertiseCard />
        <CapabilitiesCard />
        <AvailabilityCard />
        <WorkspaceCard />
      </div>
    </div>
  )
}
