"use client"

import { cn } from "cn"

import { sendQuoteRequest } from "@/app/actions/inquiry"
import { ErrorSummary, fieldA11y, FormField } from "@/components/forms/form-field"
import { Honeypot } from "@/components/forms/honeypot"
import { ThankYou } from "@/components/forms/thank-you"
import { useQuoteForm } from "@/components/forms/use-quote-form"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Textarea } from "@/components/ui/textarea"
import {
  ACCEPTED_FILE_EXTENSIONS,
  contactProducts,
  quantityRanges,
  readContactRequest,
  timelines,
  validateContactRequest,
  type ContactField,
} from "@/lib/inquiry"

// On-screen order, used to focus the first invalid field.
const fieldOrder: readonly ContactField[] = [
  "name",
  "company",
  "email",
  "product",
  "quantity",
  "targetPrice",
  "timeline",
  "file",
  "message",
]

function validate(formData: FormData) {
  const { values, file } = readContactRequest(formData)
  return validateContactRequest(values, file && { name: file.name, size: file.size })
}

const card = "rounded-card bg-white shadow-[0_30px_60px_-30px_color-mix(in_oklch,var(--shade)_38%,var(--shade-0))]"

/** The full quote request form on /contact, with an optional attachment. */
export function ContactForm() {
  const { state, formAction, pending, errors, values, formRef, thanksRef, onSubmit, onChange } =
    useQuoteForm({ action: sendQuoteRequest, validate, fieldOrder })

  if (state.status === "success") {
    return <ThankYou ref={thanksRef} name={state.name} email={state.email} className={cn(card, "md:p-8 lg:p-11")} />
  }

  return (
    <form
      ref={formRef}
      action={formAction}
      onSubmit={onSubmit}
      onChange={onChange}
      noValidate
      aria-labelledby="contact-form-title"
      className={cn(card, "grid gap-5 p-6 text-ink md:p-8 lg:p-11")}
    >
      <div className="mb-2">
        <p className="label-mono text-teal">Inquiry form</p>
        <h2 id="contact-form-title" className="mt-2.5 text-[34px] font-light tracking-[-0.03em] md:text-[40px]">
          Request a quote
        </h2>
        <p className="mt-1.5 leading-[1.45] text-soft">A rough sketch or reference photo is enough for an initial quote.</p>
      </div>

      <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
        <FormField id="c-name" label="Your name" error={errors.name}>
          <Input {...fieldA11y("c-name", errors.name)} name="name" type="text" autoComplete="name" required defaultValue={values?.name} />
        </FormField>
        <FormField id="c-company" label="Company" error={errors.company}>
          <Input {...fieldA11y("c-company", errors.company)} name="company" type="text" autoComplete="organization" required defaultValue={values?.company} />
        </FormField>
      </div>

      <FormField id="c-email" label="Work email" error={errors.email}>
        <Input {...fieldA11y("c-email", errors.email)} name="email" type="email" autoComplete="email" inputMode="email" required defaultValue={values?.email} />
      </FormField>

      <div className="grid items-start gap-x-4 gap-y-5 sm:grid-cols-2">
        <FormField id="c-product" label="Product" error={errors.product}>
          <NativeSelect {...fieldA11y("c-product", errors.product)} name="product" required defaultValue={values?.product ?? ""}>
            <NativeSelectOption value="" disabled>
              Choose a product type
            </NativeSelectOption>
            {contactProducts.map((p) => (
              <NativeSelectOption key={p} value={p}>
                {p}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </FormField>
        <FormField
          id="c-qty"
          label="Quantity per style"
          hint="Our minimum is 1,500 pcs per style and colour."
          error={errors.quantity}
        >
          <NativeSelect {...fieldA11y("c-qty", errors.quantity, true)} name="quantity" required defaultValue={values?.quantity ?? ""}>
            <NativeSelectOption value="" disabled>
              Choose a range
            </NativeSelectOption>
            {quantityRanges.map((q) => (
              <NativeSelectOption key={q} value={q}>
                {q}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </FormField>
      </div>

      <div className="grid items-start gap-x-4 gap-y-5 sm:grid-cols-2">
        <FormField id="c-price" label="Target price (USD per piece)" optional error={errors.targetPrice}>
          <Input {...fieldA11y("c-price", errors.targetPrice)} name="targetPrice" type="text" inputMode="decimal" placeholder="e.g. 3.50" defaultValue={values?.targetPrice} />
        </FormField>
        <FormField id="c-timeline" label="Timeline" error={errors.timeline}>
          <NativeSelect {...fieldA11y("c-timeline", errors.timeline)} name="timeline" required defaultValue={values?.timeline ?? ""}>
            <NativeSelectOption value="" disabled>
              When do you need it?
            </NativeSelectOption>
            {timelines.map((t) => (
              <NativeSelectOption key={t} value={t}>
                {t}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </FormField>
      </div>

      <FormField id="c-file" label="Tech pack, sketch or photo" optional error={errors.file}>
        <div
          className={cn(
            "flex flex-col items-start gap-3 rounded-small border-[1.5px] border-dashed bg-teal-tint p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-4",
            errors.file ? "border-destructive" : "border-teal"
          )}
        >
          <p className="text-[15px] text-teal-dark">PDF, PNG, JPG, XLSX or ZIP</p>
          <input
            {...fieldA11y("c-file", errors.file)}
            name="file"
            type="file"
            accept={ACCEPTED_FILE_EXTENSIONS.join(",")}
            className="w-full max-w-[260px] text-[14px] file:mr-3 file:min-h-11 file:cursor-pointer file:rounded-full file:border file:border-ink file:bg-white file:px-4 file:font-medium file:text-ink hover:file:bg-grey"
          />
        </div>
      </FormField>

      <FormField id="c-msg" label="Anything else we should know?" optional error={errors.message}>
        <Textarea {...fieldA11y("c-msg", errors.message)} name="message" placeholder="Fabric, colours, sizes, labels, packing…" defaultValue={values?.message} />
      </FormField>

      <Honeypot />
      <ErrorSummary count={Object.keys(errors).length} />

      <Button type="submit" variant="teal" disabled={pending} className="mt-1">
        {pending ? "Sending…" : "Send my request"} <span aria-hidden="true">→</span>
      </Button>
      <p className="text-center text-[14px] leading-[1.45] text-soft">
        We reply by email. Your designs stay private: we sign an NDA on request.
      </p>
    </form>
  )
}
