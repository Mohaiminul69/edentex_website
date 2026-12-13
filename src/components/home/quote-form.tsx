"use client"

import { useActionState, useEffect, useRef, useState, type FormEvent } from "react"

import { sendInquiry, type InquiryState } from "@/app/actions/inquiry"
import { fieldA11y, FormField } from "@/components/forms/form-field"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Textarea } from "@/components/ui/textarea"
import {
  hasErrors,
  homeProducts,
  inquiryFields,
  readInquiry,
  validateInquiry,
  type InquiryErrors,
} from "@/lib/inquiry"

const initialState: InquiryState = { status: "idle" }

/** The short quote form on Home. Validates in the browser, then posts to the sendInquiry server action. */
export function QuoteForm() {
  const [state, formAction, pending] = useActionState(sendInquiry, initialState)
  const [clientErrors, setClientErrors] = useState<InquiryErrors>({})
  const formRef = useRef<HTMLFormElement>(null)
  const thanksRef = useRef<HTMLDivElement>(null)

  const errors = hasErrors(clientErrors) ? clientErrors : state.status === "error" ? state.errors : {}
  // After a server-side rejection React resets the form, so refill it from the returned values.
  const values = state.status === "error" ? state.values : undefined

  // Move focus to the thank-you message so screen-reader and keyboard users land on it.
  useEffect(() => {
    if (state.status === "success") thanksRef.current?.focus()
  }, [state.status])

  // Server rejected the data: focus the first invalid field.
  useEffect(() => {
    if (state.status === "error") focusFirstInvalid(formRef.current, state.errors)
  }, [state])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const found = validateInquiry(readInquiry(new FormData(event.currentTarget)))
    if (hasErrors(found)) {
      event.preventDefault()
      setClientErrors(found)
      focusFirstInvalid(event.currentTarget, found)
    } else {
      setClientErrors({})
    }
  }

  // Clear a field's error as soon as the visitor edits it.
  function handleChange(event: FormEvent<HTMLFormElement>) {
    const name = (event.target as HTMLInputElement).name as keyof InquiryErrors
    if (clientErrors[name]) {
      setClientErrors((prev) => {
        const next = { ...prev }
        delete next[name]
        return next
      })
    }
  }

  if (state.status === "success") {
    return (
      <div
        ref={thanksRef}
        tabIndex={-1}
        role="status"
        className="flex flex-col gap-3 rounded-card bg-white p-7 text-ink outline-none md:p-9"
      >
        <p className="label-mono text-[11px] text-teal">Inquiry sent</p>
        <p className="text-[32px] leading-[1.05] font-light tracking-[-0.03em] md:text-[40px]">
          Thank you{state.name ? `, ${state.name}` : ""}.
        </p>
        <p className="text-[17px] leading-normal text-soft">
          We&apos;ve received your inquiry
          {state.email ? (
            <>
              {" "}
              and will reply to <span className="font-medium text-ink">{state.email}</span>
            </>
          ) : null}
          .
        </p>
      </div>
    )
  }

  return (
    <form
      ref={formRef}
      action={formAction}
      onSubmit={handleSubmit}
      onChange={handleChange}
      noValidate
      aria-labelledby="quote-form-title"
      className="grid gap-[18px] rounded-card bg-white p-6 text-ink md:p-9"
    >
      <p id="quote-form-title" className="label-mono text-[11px] text-teal">
        Inquiry form
      </p>

      <div className="grid gap-[14px] sm:grid-cols-2">
        <FormField id="q-name" label="Your name" error={errors.name}>
          <Input
            {...fieldA11y("q-name", errors.name)}
            name="name"
            type="text"
            autoComplete="name"
            required
            defaultValue={values?.name}
          />
        </FormField>
        <FormField id="q-company" label="Company" error={errors.company}>
          <Input
            {...fieldA11y("q-company", errors.company)}
            name="company"
            type="text"
            autoComplete="organization"
            required
            defaultValue={values?.company}
          />
        </FormField>
      </div>

      <FormField id="q-email" label="Work email" error={errors.email}>
        <Input
          {...fieldA11y("q-email", errors.email)}
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          required
          defaultValue={values?.email}
        />
      </FormField>

      <div className="grid gap-[14px] sm:grid-cols-2">
        <FormField id="q-product" label="Product" error={errors.product}>
          <NativeSelect
            {...fieldA11y("q-product", errors.product)}
            name="product"
            required
            defaultValue={values?.product ?? ""}
          >
            <NativeSelectOption value="" disabled>
              Choose a product type
            </NativeSelectOption>
            {homeProducts.map((p) => (
              <NativeSelectOption key={p} value={p}>
                {p}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </FormField>
        <FormField id="q-qty" label="Quantity per style" error={errors.quantity}>
          <Input
            {...fieldA11y("q-qty", errors.quantity)}
            name="quantity"
            type="text"
            placeholder="Min. 1,500 pcs"
            required
            defaultValue={values?.quantity}
          />
        </FormField>
      </div>

      <FormField id="q-msg" label="Tell us about the style" optional error={errors.message}>
        <Textarea {...fieldA11y("q-msg", errors.message)} name="message" defaultValue={values?.message} />
      </FormField>

      {/* Honeypot for bots: hidden from people and assistive tech */}
      <div aria-hidden="true" className="hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <Button type="submit" variant="teal" disabled={pending} className="mt-1">
        {pending ? "Sending…" : "Send inquiry"} <span aria-hidden="true">→</span>
      </Button>
    </form>
  )
}

function focusFirstInvalid(form: HTMLFormElement | null, errors: InquiryErrors) {
  const first = inquiryFields.find((f) => errors[f])
  if (!form || !first) return
  const el = form.elements.namedItem(first)
  if (el instanceof HTMLElement) el.focus()
}
