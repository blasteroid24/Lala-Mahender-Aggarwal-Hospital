import { FormMessage } from '@/components/admin/FormMessage'
import { StatusTone } from '@/enums/admin'
import type { AuthProblemProps } from '@/types/admin/auth'

/** A link that can't be used (expired, used, cancelled) and what to do next. */
export function AuthProblem({ title, description, action }: AuthProblemProps) {
  return (
    <div className="flex flex-col gap-4">
      <FormMessage tone={StatusTone.Danger}>
        <strong className="block">{title}</strong>
        {description}
      </FormMessage>
      {action}
    </div>
  )
}
