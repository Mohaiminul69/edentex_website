/*
 * Quote forms: fields, options and validation.
 * Shared by the browser (instant feedback) and the server actions (never trust the client).
 *   Home    → short inquiry form (validateInquiry)
 *   Contact → full quote request with optional attachment (validateContactRequest)
 */

export type FieldErrors<F extends string> = Partial<Record<F, string>>

const MAX_SHORT = 200
const MAX_MESSAGE = 5000
// Deliberately loose: one "@", something on each side, a dot in the domain.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function hasErrors(errors: object) {
  return Object.keys(errors).length > 0
}

/** Read the named fields out of FormData as trimmed strings. */
function readFields<F extends string>(formData: FormData, fields: readonly F[]): Record<F, string> {
  const values = {} as Record<F, string>
  for (const field of fields) {
    const raw = formData.get(field)
    values[field] = typeof raw === "string" ? raw.trim() : ""
  }
  return values
}

// ---- Shared field checks (return an error message, or undefined when fine) ----

function requiredText(value: string, missing: string, tooLong: string) {
  if (!value) return missing
  if (value.length > MAX_SHORT) return tooLong
}

function emailCheck(value: string) {
  if (!value) return "Please enter your work email."
  if (value.length > MAX_SHORT || !EMAIL_PATTERN.test(value))
    return "Please enter a valid email address, like name@company.com."
}

function choiceCheck(value: string, options: readonly string[], missing: string) {
  if (!value) return missing
  if (!options.includes(value)) return "Please choose an option from the list."
}

function messageCheck(value: string) {
  if (value.length > MAX_MESSAGE) return `Please keep this under ${MAX_MESSAGE.toLocaleString("en")} characters.`
}

/** Drop undefined entries so the result only holds real errors. */
function compact<F extends string>(errors: Record<F, string | undefined>): FieldErrors<F> {
  return Object.fromEntries(Object.entries(errors).filter(([, v]) => v)) as FieldErrors<F>
}

// =============================================================================
// Home: short inquiry form
// =============================================================================

export const homeProducts = ["T-shirts", "Polos", "Hoodies", "Joggers", "Denim", "Workwear", "Other"] as const

export const inquiryFields = ["name", "company", "email", "product", "quantity", "message"] as const
export type InquiryField = (typeof inquiryFields)[number]
export type InquiryValues = Record<InquiryField, string>
export type InquiryErrors = FieldErrors<InquiryField>

export function readInquiry(formData: FormData): InquiryValues {
  return readFields(formData, inquiryFields)
}

export function validateInquiry(v: InquiryValues): InquiryErrors {
  return compact<InquiryField>({
    name: requiredText(v.name, "Please enter your name.", "Please shorten your name."),
    company: requiredText(v.company, "Please enter your company.", "Please shorten the company name."),
    email: emailCheck(v.email),
    product: choiceCheck(v.product, homeProducts, "Please choose a product."),
    quantity: requiredText(v.quantity, "Please enter a quantity per style.", "Please shorten the quantity."),
    message: messageCheck(v.message),
  })
}

// =============================================================================
// Contact: full quote request
// =============================================================================

export const contactProducts = [
  "Menswear",
  "Womenswear",
  "Girls’ & boys’ wear",
  "Children’s sleepwear & essentials",
  "Multipacks & schoolwear",
  "Print apparel",
  "Denim & twill trousers",
  "Workwear jackets & layers",
  "Other / mixed",
] as const

export const quantityRanges = [
  "1,500 – 5,000 pcs",
  "5,000 – 20,000 pcs",
  "20,000 – 50,000 pcs",
  "50,000+ pcs",
  "Not sure yet",
] as const

export const timelines = ["As soon as possible", "Within 3 months", "3–6 months", "Just exploring"] as const

/** Attachment rules (HANDOFF.md: PDF, PNG, JPG, XLSX, ZIP). Keep MAX_FILE_BYTES below next.config bodySizeLimit. */
export const ACCEPTED_FILE_EXTENSIONS = [".pdf", ".png", ".jpg", ".jpeg", ".xlsx", ".zip"] as const
export const MAX_FILE_BYTES = 10 * 1024 * 1024

export const contactFields = [
  "name",
  "company",
  "email",
  "product",
  "quantity",
  "targetPrice",
  "timeline",
  "message",
] as const
export type ContactTextField = (typeof contactFields)[number]
export type ContactField = ContactTextField | "file"
export type ContactValues = Record<ContactTextField, string>
export type ContactErrors = FieldErrors<ContactField>

/** Name and size of the attached file, or null when none was chosen. */
export type AttachmentInfo = { name: string; size: number } | null

export function readContactRequest(formData: FormData): { values: ContactValues; file: File | null } {
  const raw = formData.get("file")
  // An empty file input still submits a nameless, zero-byte File.
  const file = raw instanceof File && (raw.size > 0 || raw.name) ? raw : null
  return { values: readFields(formData, contactFields), file }
}

function fileCheck(file: AttachmentInfo) {
  if (!file) return
  const name = file.name.toLowerCase()
  if (!ACCEPTED_FILE_EXTENSIONS.some((ext) => name.endsWith(ext)))
    return "Please attach a PDF, PNG, JPG, XLSX or ZIP file."
  if (file.size > MAX_FILE_BYTES) return "Please attach a file under 10 MB, or send larger files by email."
}

export function validateContactRequest(v: ContactValues, file: AttachmentInfo): ContactErrors {
  return compact<ContactField>({
    name: requiredText(v.name, "Please enter your name.", "Please shorten your name."),
    company: requiredText(v.company, "Please enter your company.", "Please shorten the company name."),
    email: emailCheck(v.email),
    product: choiceCheck(v.product, contactProducts, "Please choose a product type."),
    quantity: choiceCheck(v.quantity, quantityRanges, "Please choose a quantity range."),
    targetPrice: v.targetPrice.length > 50 ? "Please shorten the target price." : undefined,
    timeline: choiceCheck(v.timeline, timelines, "Please choose a timeline."),
    message: messageCheck(v.message),
    file: fileCheck(file),
  })
}
