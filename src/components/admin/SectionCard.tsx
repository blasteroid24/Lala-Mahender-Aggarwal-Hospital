import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import type { SectionCardProps } from '@/types/admin/ui'

/** A titled glass card — the building block of every admin screen. */
export function SectionCard({ title, description, action, children }: SectionCardProps) {
  return (
    <Card className="gap-4 py-5 [--card-spacing:--spacing(5)]">
      <CardHeader>
        <CardTitle className="font-heading text-base font-bold">
          <h2>{title}</h2>
        </CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
        {action && <CardAction>{action}</CardAction>}
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  )
}
