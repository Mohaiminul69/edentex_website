import { cn } from "cn"

import { buttonVariants } from "@/components/ui/button"
import { site } from "@/lib/site"

const quoteTips = [
  "A sketch, photo or tech pack",
  "Fabric and GSM, if you know them",
  "Quantity per style (minimum 1,500 pcs)",
  "Target price and delivery date",
] as const

/** Contact page side column: WhatsApp card, contact details, and what helps us quote. */
export function ContactAside() {
  return (
    <div className="grid gap-5">
      {/* Prefer to chat? */}
      <section aria-labelledby="chat-title" className="rounded-card bg-deep p-7 text-white md:p-8">
        <h2 id="chat-title" className="label-mono text-mint">
          Prefer to chat?
        </h2>
        <p className="mt-3.5 text-[26px] leading-[1.15] font-light tracking-[-0.02em] md:text-[30px]">
          Message us on WhatsApp. We can also arrange a video call.
        </p>
        <a href={site.whatsappHref} className={cn(buttonVariants({ variant: "whatsapp" }), "mt-6 w-full")}>
          Chat on WhatsApp <span aria-hidden="true">→</span>
        </a>
      </section>

      {/* Contact details */}
      <section aria-labelledby="details-title" className="rounded-card border border-line bg-white p-7 md:p-8">
        <h2 id="details-title" className="label-mono text-teal">
          Contact details
        </h2>
        <dl className="mt-2.5">
          <Detail term="Email">
            <a href={`mailto:${site.email}`} className="font-medium break-all transition-colors duration-200 hover:text-teal">
              {site.email}
            </a>
          </Detail>
          <Detail term="Phone · WhatsApp">
            <a href={site.phoneHref} className="font-medium transition-colors duration-200 hover:text-teal">
              {site.phoneDisplay}
            </a>
          </Detail>
          <Detail term="Office">
            <span className="leading-[1.45]">{site.office}, Bangladesh</span>
          </Detail>
          <Detail term="Hours" last>
            {site.hours} · Video calls available
          </Detail>
        </dl>
      </section>

      {/* What helps us quote fast */}
      <section aria-labelledby="tips-title" className="rounded-card bg-sand p-7 md:p-8">
        <h2 id="tips-title" className="label-mono text-teal-dark">
          What helps us quote fast
        </h2>
        <ul className="mt-4 text-[16px]">
          {quoteTips.map((tip) => (
            <li key={tip} className="flex items-start gap-3 border-t border-ink/14 py-3">
              <svg
                aria-hidden="true"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--teal-dark)"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mt-0.5 flex-none"
              >
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

function Detail({ term, last, children }: { term: string; last?: boolean; children: React.ReactNode }) {
  return (
    <div className={cn("py-3.5", last ? "pb-0" : "border-b border-line")}>
      <dt className="label-mono text-[11px] text-soft">{term}</dt>
      <dd className="mt-1">{children}</dd>
    </div>
  )
}
