import type { ReactNode } from "react"
import { cn } from "cn"

import { site } from "@/lib/site"
import { QuoteForm } from "./quote-form"

const contacts: ReadonlyArray<{ term: string; value: ReactNode; strong?: boolean }> = [
  {
    term: "Email",
    value: <a href={`mailto:${site.email}`}>{site.email}</a>,
    strong: true,
  },
  {
    term: "Phone · WhatsApp",
    value: <a href={site.whatsappHref}>{site.phoneDisplay}</a>,
    strong: true,
  },
  { term: "Office", value: site.office },
  { term: "Hours", value: site.hours },
]

/*
 * Contact cells: 2 × 2 with a centre divider from sm up, one column on phones.
 * Index 0 and 2 sit on the left, 1 and 3 on the right.
 */
function cellClasses(i: number) {
  const right = i % 2 === 1
  const lastRow = i >= 2
  return cn(
    "py-5",
    i < contacts.length - 1 && "border-b border-dline",
    lastRow ? "sm:border-b-0" : "sm:border-b sm:border-dline",
    right ? "sm:border-l sm:border-dline sm:pl-5" : "sm:pr-5"
  )
}

/** Home "Request a quote": dark section with contact details and the inquiry form. */
export function QuoteSection() {
  return (
    <section
      id="quote"
      aria-labelledby="quote-title"
      className="section-y scroll-mt-[84px] bg-deep text-white"
    >
      <div className="container-site grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-[72px]">
        <div>
          <p className="label-mono text-mint">Request a quote</p>
          <h2
            id="quote-title"
            className="mt-6 text-[64px] leading-[0.9] font-light tracking-[-0.055em] md:text-[88px] lg:text-[104px]"
          >
            Send us
            <br />
            <span className="serif-accent text-mint">a sketch.</span>
          </h2>
          <p className="mt-7 max-w-[470px] text-lg leading-[1.55] text-on-dark md:text-[19px]">
            We&apos;ll match a partner factory and send you a price in USD. Free samples follow in
            5–7 working days.
          </p>

          <dl className="mt-11 grid border-t border-dline sm:grid-cols-2">
            {contacts.map((c, i) => (
              <div key={c.term} className={cellClasses(i)}>
                <dt className="label-mono text-[11px] text-on-dark-label">{c.term}</dt>
                <dd
                  className={cn(
                    "mt-1.5",
                    c.strong
                      ? "font-medium [&_a]:transition-colors [&_a]:duration-200 [&_a:hover]:text-mint"
                      : "leading-[1.4] text-[#E8E5E2]"
                  )}
                >
                  {c.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <QuoteForm />
      </div>
    </section>
  )
}
