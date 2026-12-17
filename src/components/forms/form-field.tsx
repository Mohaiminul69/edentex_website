import type { ReactNode } from "react"
import { cn } from "cn"

import { Label } from "@/components/ui/label"

type FormFieldProps = {
  id: string
  label: ReactNode
  /** Shows "(optional)" after the label */
  optional?: boolean
  hint?: ReactNode
  error?: string
  className?: string
  children: ReactNode
}

/** Label + control + hint/error. Pair with fieldA11y() on the control. */
export function FormField({ id, label, optional, hint, error, className, children }: FormFieldProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <Label htmlFor={id}>
        {label}
        {optional && <span className="font-normal text-soft"> (optional)</span>}
      </Label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-[14px] text-soft">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-[15px] text-destructive">
          <strong className="font-medium">Needs fixing.</strong> {error}
        </p>
      )}
    </div>
  )
}

/** Says in words, above the submit button, how many answers still block sending. */
export function ErrorSummary({ count }: { count: number }) {
  return (
    <div role="alert" className="empty:hidden">
      {count > 0 && (
        <p className="rounded-field bg-[#FDF3F2] px-4 py-3 text-[15px] font-medium text-destructive">
          Not sent yet. {count === 1 ? "1 answer needs" : `${count} answers need`} fixing before we can quote.
        </p>
      )}
    </div>
  )
}

/** aria props that link a control to its FormField hint or error. */
export function fieldA11y(id: string, error?: string, hasHint = false) {
  const describedBy = error ? `${id}-error` : hasHint ? `${id}-hint` : undefined
  return {
    id,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
  } as const
}
