import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { site } from "@/lib/site"

/**
 * Dark "Have a sketch or a reference photo?" band before the footer.
 * Used on Products and How we work. Not on Contact (HANDOFF.md) and not on Home,
 * which ends with its own quote form.
 */
export function CtaBand() {
  return (
    <section aria-labelledby="cta-title" className="section-y bg-deep text-white">
      <div className="container-site flex flex-wrap items-end justify-between gap-10">
        <div>
          <p className="label-mono text-mint">Request a quote</p>
          <h2
            id="cta-title"
            className="mt-5 text-[44px] leading-[0.95] font-light tracking-[-0.045em] md:text-[60px] lg:text-[72px]"
          >
            Have a sketch or{" "}
            <br />
            <span className="serif-accent text-mint">a reference photo?</span>
          </h2>
          <p className="mt-5 text-[18px] text-on-dark md:text-[19px]">
            That is enough for us to share an initial quote.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href={site.quoteHref} className={buttonVariants({ variant: "light" })}>
            Request a quote <span aria-hidden="true">→</span>
          </Link>{" "}
          <a href={site.whatsappHref} className={buttonVariants({ variant: "outline-light" })}>
            WhatsApp us
          </a>
        </div>
      </div>
    </section>
  )
}
