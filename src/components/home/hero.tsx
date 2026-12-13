import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { site } from "@/lib/site"
import { SpecTag } from "./spec-tag"

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="pt-12 md:pt-[88px]">
      <div className="container-site">
        {/* Eyebrow row + dashed rule */}
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <p className="label-mono text-teal">Apparel buying house · Est. 2013</p>
          <p className="label-mono text-soft">Knit &amp; woven · Europe · UK · USA</p>
        </div>
        <div className="rule-dashed mt-5" />

        <div className="mt-11 grid items-center gap-14 pb-[72px] lg:grid-cols-[1.2fr_0.95fr]">
          {/* Copy */}
          <div className="motion-safe:animate-fade-up">
            <h1
              id="hero-title"
              className="text-[56px] leading-[0.92] font-light tracking-[-0.045em] md:text-[80px] lg:text-[clamp(64px,6.67vw,96px)]"
            >
              Your team
              <br />
              on the ground
              <br />
              in <span className="serif-accent text-[1.125em] text-teal">Bangladesh.</span>
            </h1>
            <p className="mt-10 max-w-[560px] text-[19px] leading-normal text-soft md:text-[21px]">
              We source knit and woven apparel through trusted partner factories, then handle
              sampling, quality control and export. One contact, from sketch to shipment.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href={site.quoteHref} className={buttonVariants()}>
                Request a quote <span aria-hidden="true">→</span>
              </Link>
              <Link href={site.quoteHref} className={buttonVariants({ variant: "outline" })}>
                Get free samples
              </Link>
            </div>
          </div>

          {/* Swatch, spec tag and free-samples note */}
          <HeroArt />
        </div>
      </div>
    </section>
  )
}

/*
 * On desktop (lg+) the pieces are absolutely placed in a 620px box, as in the mock-up.
 * Below lg the tag and note flow in order (tag, then note overlapping its corner),
 * so nothing overflows on narrow screens.
 */
function HeroArt() {
  return (
    <div className="relative w-full max-w-[520px] pt-[90px] pb-6 motion-safe:animate-fade-up motion-safe:[animation-delay:120ms] lg:h-[620px] lg:max-w-none lg:p-0">
      <div aria-hidden="true" className="knit absolute top-2.5 right-0 bottom-0 w-[84%] lg:bottom-auto lg:h-[560px]" />
      <p className="label-mono absolute top-6 right-[18px] text-[11px] text-soft">
        Swatch · cotton single jersey
      </p>

      {/* Dashed thread leading to the tag's hole */}
      <svg
        aria-hidden="true"
        className="absolute -top-2 left-[min(160px,40%)]"
        width="130"
        height="120"
        viewBox="0 0 130 120"
      >
        <path
          d="M8 0 C 40 60, 90 40, 110 112"
          fill="none"
          stroke="var(--teal)"
          strokeWidth="2.5"
          strokeDasharray="7 6"
        />
      </svg>

      <SpecTag className="relative lg:absolute lg:top-[90px] lg:left-0 lg:w-[360px]" />

      <div className="relative z-10 -mt-16 ml-auto w-[250px] bg-deep px-6 py-[22px] text-white sm:mr-6 lg:absolute lg:right-6 lg:bottom-14 lg:m-0">
        <p className="label-mono text-[11px] text-mint">Free samples</p>
        <p className="mt-1.5 text-xl leading-[1.25] font-medium tracking-[-0.02em]">
          2 pieces per style. We pay the courier too.
        </p>
      </div>
    </div>
  )
}
