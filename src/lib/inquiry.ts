/*
 * Home quote form: fields, options and validation.
 * Shared by the browser (instant feedback) and the server action (never trust the client).
 */

export const homeProducts = [
  "T-shirts",
  "Polos",
  "Hoodies",
  "Joggers",
  "Denim",
  "Workwear",
  "Other",
] as const

export const inquiryFields = ["name", "company", "email", "product", "quantity", "message"] as const
export type InquiryField = (typeof inquiryFields)[number]
export type InquiryValues = Record<InquiryField, string>
export type InquiryErrors = Partial<Record<InquiryField, string>>

const MAX_SHORT = 200
const MAX_MESSAGE = 5000
// Deliberately loose: one "@", something on each side, a dot in the domain.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Read the known fields out of FormData as trimmed strings. */
export function readInquiry(formData: FormData): InquiryValues {
  const values = {} as InquiryValues
  for (const field of inquiryFields) {
    const raw = formData.get(field)
    values[field] = typeof raw === "string" ? raw.trim() : ""
  }
  return values
}

export function validateInquiry(v: InquiryValues): InquiryErrors {
  const errors: InquiryErrors = {}

  if (!v.name) errors.name = "Please enter your name."
  else if (v.name.length > MAX_SHORT) errors.name = "Please shorten your name."

  if (!v.company) errors.company = "Please enter your company."
  else if (v.company.length > MAX_SHORT) errors.company = "Please shorten the company name."

  if (!v.email) errors.email = "Please enter your work email."
  else if (v.email.length > MAX_SHORT || !EMAIL_PATTERN.test(v.email))
    errors.email = "Please enter a valid email address, like name@company.com."

  if (!v.product) errors.product = "Please choose a product."
  else if (!(homeProducts as readonly string[]).includes(v.product))
    errors.product = "Please choose a product from the list."

  if (!v.quantity) errors.quantity = "Please enter a quantity per style."
  else if (v.quantity.length > MAX_SHORT) errors.quantity = "Please shorten the quantity."

  if (v.message.length > MAX_MESSAGE)
    errors.message = `Please keep this under ${MAX_MESSAGE.toLocaleString("en")} characters.`

  return errors
}

export function hasErrors(errors: InquiryErrors) {
  return Object.keys(errors).length > 0
}
