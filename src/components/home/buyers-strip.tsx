import { Fragment } from "react"

const buyers = ["Aldi UK", "LPP Poland"] as const

/** "Buyers we have worked with": thin strip under the hero. */
export function BuyersStrip() {
  return (
    <section aria-labelledby="buyers-title" className="border-b border-line">
      <div className="container-site flex flex-wrap items-center gap-x-10 gap-y-3 py-[26px]">
        <h2 id="buyers-title" className="label-mono text-soft">
          Buyers we have worked with
        </h2>
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 md:gap-x-10">
          {buyers.map((name, i) => (
            <Fragment key={name}>
              {i > 0 && (
                // Decorative: drawn by CSS, so search engines and screen readers never read it
                <li aria-hidden="true" className="text-teal before:content-['✦']" />
              )}
              <li className="text-[24px] tracking-[-0.02em] md:text-[28px]">{name}{" "}</li>
            </Fragment>
          ))}
        </ul>
      </div>
    </section>
  )
}
