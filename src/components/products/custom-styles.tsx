import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { site } from "@/lib/site"

/** Products sand callout: "Don't see your style? Tell us anyway." */
export function CustomStyles() {
  return (
    <section aria-labelledby="custom-styles-title" className="bg-sand py-[72px] md:py-[100px]">
      <div className="container-site grid items-end gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-[72px]">
        <div>
          {/* Small text on sand uses teal-dark for contrast (HANDOFF.md) */}
          <p className="label-mono text-teal-dark">Custom styles</p>
          <h2
            id="custom-styles-title"
            className="mt-6 text-[40px] leading-[1.04] font-light tracking-[-0.035em] md:text-[56px] lg:text-[64px]"
          >
            Don&apos;t see your style?{" "}
            <span className="serif-accent text-teal-dark">Tell us anyway.</span>
          </h2>
        </div>
        <div>
          <p className="text-lg leading-[1.55] text-on-sand md:text-xl">
            A rough sketch or a reference photo is enough. We will tell you which fabric and factory
            fit best.
          </p>
          <Link href={site.quoteHref} className={buttonVariants({ className: "mt-7" })}>
            Request a quote <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
