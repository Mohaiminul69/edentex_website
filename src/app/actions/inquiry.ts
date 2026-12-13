"use server"

import {
  hasErrors,
  readContactRequest,
  readInquiry,
  validateContactRequest,
  validateInquiry,
  type ContactErrors,
  type ContactValues,
  type InquiryErrors,
  type InquiryValues,
} from "@/lib/inquiry"

/*
 * Server actions for the quote forms.
 *
 * TODO(owner): the destination for quote requests is not decided yet (HANDOFF.md, open questions).
 * Replace the two placeholder blocks below with the real delivery (email inbox, CRM or a form service).
 * Until then, submissions are validated and acknowledged but NOT stored or sent anywhere,
 * and attachments are discarded.
 */

type Success = { status: "success"; name: string; email: string }
const honeypotSuccess: Success = { status: "success", name: "", email: "" }

// ---------------------------------------------------------------------------
// Home: short inquiry form
// ---------------------------------------------------------------------------

export type InquiryState =
  | { status: "idle" }
  | { status: "error"; errors: InquiryErrors; values: InquiryValues }
  | Success

export async function sendInquiry(_prev: InquiryState, formData: FormData): Promise<InquiryState> {
  // Honeypot: real visitors never fill this hidden field; bots often do. Pretend it worked.
  if (formData.get("website")) return honeypotSuccess

  const values = readInquiry(formData)
  const errors = validateInquiry(values)
  if (hasErrors(errors)) return { status: "error", errors, values }

  // ---- Placeholder handler (logs non-personal fields only) ----
  console.info("[inquiry] placeholder handler received a Home inquiry", {
    product: values.product,
    quantity: values.quantity,
  })

  return { status: "success", name: values.name, email: values.email }
}

// ---------------------------------------------------------------------------
// Contact: full quote request with optional attachment
// ---------------------------------------------------------------------------

export type QuoteRequestState =
  | { status: "idle" }
  | { status: "error"; errors: ContactErrors; values: ContactValues }
  | Success

export async function sendQuoteRequest(
  _prev: QuoteRequestState,
  formData: FormData
): Promise<QuoteRequestState> {
  if (formData.get("website")) return honeypotSuccess

  const { values, file } = readContactRequest(formData)
  const errors = validateContactRequest(values, file && { name: file.name, size: file.size })
  if (hasErrors(errors)) return { status: "error", errors, values }

  // ---- Placeholder handler (logs non-personal fields only) ----
  // When wiring the real destination, forward `file` too (e.g. as an email attachment).
  console.info("[inquiry] placeholder handler received a Contact quote request", {
    product: values.product,
    quantity: values.quantity,
    timeline: values.timeline,
    attachment: file ? { type: file.type, bytes: file.size } : null,
  })

  return { status: "success", name: values.name, email: values.email }
}
