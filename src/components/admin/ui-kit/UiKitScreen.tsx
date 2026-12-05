import { MessageSquareQuote, Plus } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { EmptyState } from '@/components/admin/EmptyState'
import { ImagePicker } from '@/components/admin/ImagePicker'
import { SectionCard } from '@/components/admin/SectionCard'
import { StatTile } from '@/components/admin/StatTile'
import { StatusPill } from '@/components/admin/StatusPill'
import { UI_KIT_COPY, UI_KIT_METER, UI_KIT_PILLS, UI_KIT_STATS } from '@/constants/admin/ui-kit'
import { ProgressMeter } from '@/components/admin/ProgressMeter'
import { ROLE_LABELS } from '@/constants/admin/users'
import { RolePreset } from '@/enums/admin'
import { UiKitControls } from './UiKitControls'
import { UiKitOverlays } from './UiKitOverlays'
import { UiKitSortable } from './UiKitSortable'

/** Every admin building block on one page, for checking both themes at every width. */
export function UiKitScreen() {
  const [firstTab] = UI_KIT_COPY.tabItems
  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <SectionCard title={UI_KIT_COPY.buttons}>
        <div className="flex flex-wrap gap-2">
          <Button>{UI_KIT_COPY.primary}</Button>
          <Button variant="secondary">{UI_KIT_COPY.secondary}</Button>
          <Button variant="outline">{UI_KIT_COPY.outline}</Button>
          <Button variant="ghost">{UI_KIT_COPY.ghost}</Button>
          <Button variant="destructive">{UI_KIT_COPY.danger}</Button>
          <Button disabled>{UI_KIT_COPY.disabled}</Button>
        </div>
      </SectionCard>
      <SectionCard title={UI_KIT_COPY.status}>
        <div className="flex flex-wrap items-center gap-2">
          {UI_KIT_PILLS.map((pill) => (
            <StatusPill key={pill.label} tone={pill.tone}>
              {pill.label}
            </StatusPill>
          ))}
          <Badge>{ROLE_LABELS[RolePreset.Admin]}</Badge>
          <Badge variant="secondary">{ROLE_LABELS[RolePreset.Editor]}</Badge>
          <Badge variant="outline">{ROLE_LABELS[RolePreset.Viewer]}</Badge>
        </div>
      </SectionCard>
      <div className="xl:col-span-2">
        <UiKitControls />
      </div>
      <UiKitOverlays />
      <SectionCard title={UI_KIT_COPY.tabs}>
        <Tabs defaultValue={firstTab.value}>
          <TabsList>
            {UI_KIT_COPY.tabItems.map((tab) => (
              <TabsTrigger key={tab.value} value={tab.value}>
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
          {UI_KIT_COPY.tabItems.map((tab) => (
            <TabsContent key={tab.value} value={tab.value} className="pt-3 text-muted-foreground">
              {tab.body}
            </TabsContent>
          ))}
        </Tabs>
      </SectionCard>
      <SectionCard title={UI_KIT_COPY.feedback}>
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <Skeleton className="size-10 rounded-full" />
            <div className="flex flex-1 flex-col gap-2">
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-3 w-1/3" />
            </div>
          </div>
          <EmptyState
            icon={MessageSquareQuote}
            title={UI_KIT_COPY.emptyTitle}
            description={UI_KIT_COPY.emptyDescription}
            action={
              <Button>
                <Plus aria-hidden /> {UI_KIT_COPY.emptyAction}
              </Button>
            }
          />
        </div>
      </SectionCard>
      <SectionCard title={UI_KIT_COPY.media}>
        <div className="grid gap-5 sm:grid-cols-2">
          <ImagePicker label={UI_KIT_COPY.imageLabel} />
          <UiKitSortable />
        </div>
      </SectionCard>
      <section className="flex flex-col gap-3 xl:col-span-2" aria-label={UI_KIT_COPY.stats}>
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {UI_KIT_STATS.map((stat) => (
            <li key={stat.label}>
              <StatTile {...stat} />
            </li>
          ))}
        </ul>
        <div className="glass rounded-2xl p-5">
          <ProgressMeter {...UI_KIT_METER} />
        </div>
      </section>
    </div>
  )
}
