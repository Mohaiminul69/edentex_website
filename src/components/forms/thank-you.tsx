import type { Ref } from "react"
import { cn } from "cn"

type ThankYouProps = {
  name: string
  email: string
  /** Receives focus after sending, so keyboard and screen-reader users land here. */
  ref?: Ref<HTMLDivElement>
  className?: string
}

/** Shown in place of a quote form after a successful send. */
export function ThankYou({ name, email, ref, className }: ThankYouProps) {
  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="status"
      className={cn("flex flex-col gap-3 rounded-card bg-white p-7 text-ink outline-none md:p-9", className)}
    >
      <p className="label-mono text-[11px] text-teal">Inquiry sent</p>
      <p className="text-[32px] leading-[1.05] font-light tracking-[-0.03em] md:text-[40px]">
        Thank you{name ? `, ${name}` : ""}.
      </p>
      <p className="text-[17px] leading-normal text-soft">
        We&apos;ve received your inquiry
        {email ? (
          <>
            {" "}
            and will reply to <span className="font-medium break-all text-ink">{email}</span>
          </>
        ) : null}
        .
      </p>
    </div>
  )
}
