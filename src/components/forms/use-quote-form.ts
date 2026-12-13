"use client"

import { useActionState, useEffect, useRef, useState, type FormEvent } from "react"

import { hasErrors } from "@/lib/inquiry"

type Errors<F extends string> = Partial<Record<F, string>>

export type QuoteFormState<F extends string, V> =
  | { status: "idle" }
  | { status: "error"; errors: Errors<F>; values: V }
  | { status: "success"; name: string; email: string }

type Options<F extends string, V> = {
  action: (prev: QuoteFormState<F, V>, formData: FormData) => Promise<QuoteFormState<F, V>>
  /** Same rules the server uses, run in the browser for instant feedback. */
  validate: (formData: FormData) => Errors<F>
  /** Field names in on-screen order, to focus the first invalid one. */
  fieldOrder: readonly F[]
}

/**
 * Shared behaviour for the quote forms:
 * validate on submit (and block the request if invalid), focus the first problem,
 * clear a field's error as soon as it is edited, show server-side errors,
 * and move focus to the thank-you message after a successful send.
 */
export function useQuoteForm<F extends string, V>({ action, validate, fieldOrder }: Options<F, V>) {
  const [state, formAction, pending] = useActionState(action, { status: "idle" } as QuoteFormState<F, V>)
  const [clientErrors, setClientErrors] = useState<Errors<F>>({})
  const formRef = useRef<HTMLFormElement>(null)
  const thanksRef = useRef<HTMLDivElement>(null)

  const errors: Errors<F> = hasErrors(clientErrors)
    ? clientErrors
    : state.status === "error"
      ? state.errors
      : {}
  // After a server-side rejection React resets the form, so fields refill from these values.
  const values = state.status === "error" ? state.values : undefined

  useEffect(() => {
    if (state.status === "success") thanksRef.current?.focus()
    if (state.status === "error") focusFirst(formRef.current, state.errors, fieldOrder)
  }, [state, fieldOrder])

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    const found = validate(new FormData(event.currentTarget))
    if (hasErrors(found)) {
      event.preventDefault()
      setClientErrors(found)
      focusFirst(event.currentTarget, found, fieldOrder)
    } else {
      setClientErrors({})
    }
  }

  function onChange(event: FormEvent<HTMLFormElement>) {
    const name = (event.target as HTMLInputElement).name as F
    if (clientErrors[name]) {
      setClientErrors((prev) => {
        const next = { ...prev }
        delete next[name]
        return next
      })
    }
  }

  return { state, formAction, pending, errors, values, formRef, thanksRef, onSubmit, onChange }
}

function focusFirst<F extends string>(form: HTMLFormElement | null, errors: Errors<F>, order: readonly F[]) {
  const first = order.find((f) => errors[f])
  if (!form || !first) return
  const el = form.elements.namedItem(first)
  if (el instanceof HTMLElement) el.focus()
}
