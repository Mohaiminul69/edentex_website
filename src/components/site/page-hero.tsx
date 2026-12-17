import type { ReactNode } from "react"
import Link from "next/link"
import { cn } from "cn"

import { buttonVariants } from "@/components/ui/button"
import { site } from "@/lib/site"
import { EyebrowRule } from "./eyebrow-rule"

type PageHeroProps = {
  eyebrow: string
  meta?: string
  /** The h1. Wrap accent words in <Accent>; they render at 116px against the 104px headline. */
  title: ReactNode
  lead: ReactNode
  /**
   * Buttons beside the lead. Defaults to "Request a quote" + "WhatsApp us";
   * pass null for none (the lead then sits under the title, as on Contact).
   */
  actions?: ReactNode | null
  className?: string
}

/** Hero for inner pages (Products, How we work, Contact). */
export function PageHero({ eyebrow, meta, title, lead, actions, className }: PageHeroProps) {
  const buttons = actions === undefined ? <DefaultActions /> : actions

  return (
    <section aria-labelledby="page-title" className={cn("pt-12 pb-14 md:pt-20 md:pb-[72px]", className)}>
      <div className="container-site motion-safe:animate-fade-up">
        <EyebrowRule label={eyebrow} meta={meta} />

        <h1
          id="page-title"
          className="mt-11 text-[56px] leading-[0.94] font-light tracking-[-0.045em] text-balance md:text-[80px] lg:text-[clamp(72px,7.25vw,104px)] [&_.serif-accent]:text-[1.115em]"
        >
          {title}
        </h1>

        {buttons ? (
          <div className="mt-11 grid items-center gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
            <Lead>{lead}</Lead>
            <div className="flex flex-wrap gap-3">{buttons}</div>
          </div>
        ) : (
          <Lead className="mt-8">{lead}</Lead>
        )}
      </div>
    </section>
  )
}

function Lead({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("max-w-[640px] text-[18px] leading-normal text-soft md:text-[20px]", className)}>
      {children}
    </p>
  )
}

function DefaultActions() {
  return (
    <>
      <Link href={site.quoteHref} className={buttonVariants()}>
        Request a quote <span aria-hidden="true">→</span>
      </Link>{" "}
      <a href={site.whatsappHref} className={buttonVariants({ variant: "outline" })}>
        WhatsApp us
      </a>
    </>
  )
}
