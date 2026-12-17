import { Fragment } from "react"
import { cn } from "cn"

const parties = [
  {
    title: "You",
    body: "Brand, retailer or wholesaler. You send a sketch, photo or tech pack.",
    card: "border border-ink/14 bg-white",
  },
  {
    title: "EdenTex Group",
    body: "Your one point of contact. We match the factory, manage samples, check quality and arrange shipping.",
    card: "bg-deep text-white",
    dark: true,
  },
  {
    title: "Partner factories",
    body: "The right factory for each product. They make your order.",
    card: "knit",
  },
  {
    title: "Delivered",
    body: "Shipped from Chattogram, by sea or air, to Europe, the UK and the USA.",
    card: "bg-white",
  },
] as const

/** How we work "What a buying house does": statement + four linked cards (you → ETG → factories → delivered). */
export function OneCompany() {
  return (
    <section aria-labelledby="one-company-title" className="section-y bg-sand">
      <div className="container-site">
        <p className="label-mono text-teal-dark">What a buying house does</p>
        <h2
          id="one-company-title"
          className="mt-6 max-w-[980px] text-[40px] leading-[1.04] font-light tracking-[-0.035em] md:text-[56px]"
        >
          You deal with one company, <span className="serif-accent text-teal-dark">not six.</span>
        </h2>

        <ol className="mt-12 grid gap-5 md:mt-16 md:grid-cols-2 lg:grid-cols-[1fr_40px_1fr_40px_1fr_40px_1fr] lg:gap-0">
          {parties.map((p, i) => (
            <Fragment key={p.title}>
              {i > 0 && <Connector />}
              <li
                className={cn(
                  "flex min-h-[240px] flex-col justify-between gap-6 rounded-card p-6 md:p-[30px]",
                  p.card,
                )}
              >
                <span className={cn("label-mono", "dark" in p ? "text-mint" : "text-teal-dark")}>
                  {String(i + 1).padStart(2, "0")}
                </span>{" "}
                <div>
                  <h3 className="text-[28px] font-normal tracking-[-0.025em]">{p.title}</h3>{" "}
                  <p
                    className={cn(
                      "mt-2 text-[16px] leading-[1.5]",
                      "dark" in p ? "text-on-dark" : "text-on-sand",
                    )}
                  >
                    {p.body}
                  </p>
                </div>
              </li>
            </Fragment>
          ))}
        </ol>
      </div>
    </section>
  )
}

/** Dashed arrow-less link between cards; decorative, only in the 4-across layout. */
function Connector() {
  return (
    <li aria-hidden="true" className="hidden items-center lg:flex">
      <svg aria-hidden="true" width="40" height="10" viewBox="0 0 40 10" fill="none">
        <line x1="2" y1="5" x2="38" y2="5" stroke="var(--teal-dark)" strokeWidth="2.5" strokeDasharray="6 5" />
      </svg>
    </li>
  )
}
