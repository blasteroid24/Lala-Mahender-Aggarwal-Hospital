import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import type { AuthCardProps } from '@/types/admin/auth'

/** Glass card for the sign-in / invite / password / 2FA screens. */
export function AuthCard({ title, description, children, footer }: AuthCardProps) {
  return (
    <Card className="w-full gap-6 py-7 [--card-spacing:--spacing(7)]">
      <CardHeader>
        <CardTitle>
          <h1 className="font-heading text-2xl font-bold">{title}</h1>
        </CardTitle>
        <CardDescription className="text-pretty">{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">{children}</CardContent>
      {footer && <CardFooter className="justify-center bg-transparent text-sm">{footer}</CardFooter>}
    </Card>
  )
}
