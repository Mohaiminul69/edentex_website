"use server"

import {
  hasErrors,
  readInquiry,
  validateInquiry,
  type InquiryErrors,
  type InquiryValues,
} from "@/lib/inquiry"

export type InquiryState =
  | { status: "idle" }
  | { status: "error"; errors: InquiryErrors; values: InquiryValues }
  | { status: "success"; name: string; email: string }

/**
 * Server action for the Home quote form.
 *
 * TODO(owner): the destination for quote requests is not decided yet (HANDOFF.md, open questions).
 * Replace the placeholder below with the real delivery (email inbox, CRM or a form service).
 * Until then, submissions are validated and acknowledged but NOT stored or sent anywhere.
 */
export async function sendInquiry(_prev: InquiryState, formData: FormData): Promise<InquiryState> {
  // Honeypot: real visitors never see or fill this field; bots often do.
  // Pretend it worked so bots don't learn to skip it.
  if (formData.get("website")) {
    return { status: "success", name: "", email: "" }
  }

  const values = readInquiry(formData)
  const errors = validateInquiry(values)
  if (hasErrors(errors)) {
    return { status: "error", errors, values }
  }

  // ---- Placeholder handler ------------------------------------------------
  // Logs only non-personal fields, so nothing private ends up in server logs.
  console.info("[inquiry] placeholder handler received a quote request", {
    product: values.product,
    quantity: values.quantity,
  })
  // --------------------------------------------------------------------------

  return { status: "success", name: values.name, email: values.email }
}
