"use client"

import { sendInquiry } from "@/app/actions/inquiry"
import { ErrorSummary, fieldA11y, FormField } from "@/components/forms/form-field"
import { Honeypot } from "@/components/forms/honeypot"
import { ThankYou } from "@/components/forms/thank-you"
import { useQuoteForm } from "@/components/forms/use-quote-form"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Textarea } from "@/components/ui/textarea"
import { homeProducts, inquiryFields, readInquiry, validateInquiry } from "@/lib/inquiry"

const validate = (formData: FormData) => validateInquiry(readInquiry(formData))

/** The short quote form on Home. Validates in the browser, then posts to the sendInquiry server action. */
export function QuoteForm() {
  const { state, formAction, pending, errors, values, formRef, thanksRef, onSubmit, onChange } =
    useQuoteForm({ action: sendInquiry, validate, fieldOrder: inquiryFields })

  if (state.status === "success") {
    return <ThankYou ref={thanksRef} name={state.name} email={state.email} />
  }

  return (
    <form
      ref={formRef}
      action={formAction}
      onSubmit={onSubmit}
      onChange={onChange}
      noValidate
      aria-labelledby="quote-form-title"
      className="grid gap-[18px] rounded-card bg-white p-6 text-ink md:p-9"
    >
      <p id="quote-form-title" className="label-mono text-teal">
        Inquiry form
      </p>

      <div className="grid gap-x-[14px] gap-y-[18px] sm:grid-cols-2">
        <FormField id="q-name" label="Your name" error={errors.name}>
          <Input {...fieldA11y("q-name", errors.name)} name="name" type="text" autoComplete="name" required defaultValue={values?.name} />
        </FormField>
        <FormField id="q-company" label="Company" error={errors.company}>
          <Input {...fieldA11y("q-company", errors.company)} name="company" type="text" autoComplete="organization" required defaultValue={values?.company} />
        </FormField>
      </div>

      <FormField id="q-email" label="Work email" error={errors.email}>
        <Input {...fieldA11y("q-email", errors.email)} name="email" type="email" autoComplete="email" inputMode="email" required defaultValue={values?.email} />
      </FormField>

      <div className="grid gap-x-[14px] gap-y-[18px] sm:grid-cols-2">
        <FormField id="q-product" label="Product" error={errors.product}>
          <NativeSelect {...fieldA11y("q-product", errors.product)} name="product" required defaultValue={values?.product ?? ""}>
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
          <Input {...fieldA11y("q-qty", errors.quantity)} name="quantity" type="text" placeholder="Min. 1,500 pcs" required defaultValue={values?.quantity} />
        </FormField>
      </div>

      <FormField id="q-msg" label="Tell us about the style" optional error={errors.message}>
        <Textarea {...fieldA11y("q-msg", errors.message)} name="message" defaultValue={values?.message} />
      </FormField>

      <Honeypot />
      <ErrorSummary count={Object.keys(errors).length} />

      <Button type="submit" variant="teal" disabled={pending} className="mt-1">
        {pending ? "Sending…" : "Send inquiry"} <span aria-hidden="true">→</span>
      </Button>
    </form>
  )
}
