import { Accent, SectionHeading } from "@/components/site/section-heading"

const facts = [
  { term: "Founded", value: "2013", detail: "Dhaka, Bangladesh" },
  { term: "Office", value: "Mirpur", detail: "Pallabi, Dhaka-1216" },
  { term: "Managing Director", value: "M. Hossain", detail: "Mosharaf Hossain" },
  { term: "Association", value: "BGBA", detail: "Member" },
] as const

/** How we work "Who we are": intro copy on the left, 2×2 company facts on the right. */
export function WhoWeAre() {
  return (
    <section aria-labelledby="who-title" className="section-y border-y border-line bg-grey">
      <div className="container-site grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div>
          <SectionHeading
            id="who-title"
            eyebrow="Who we are"
            title={
              <>
                A Dhaka buying house for <Accent>knit and woven</Accent> apparel.
              </>
            }
          />
          <p className="mt-7 text-[18px] leading-[1.55] text-soft md:text-[20px]">
            We work with brands, retailers and wholesalers in Europe, the UK and the USA. Buyers we have worked with
            include Aldi UK and LPP Poland.
          </p>
          <p className="mt-4 text-[18px] leading-[1.55] text-soft md:text-[20px]">
            Because we are not tied to one factory, we can choose the best partner for your T-shirts, your denim or your
            workwear.
          </p>
        </div>

        {/* 1px gaps over a line-coloured background draw the inner rules */}
        <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2">
          {facts.map((f) => (
            <div key={f.term} className="bg-white p-6 md:p-[26px]">
              <dt className="label-mono text-soft">{f.term}</dt>{" "}
              <dd className="trim-caps mt-4 text-[36px] leading-none font-light tracking-[-0.03em] md:text-[40px]">
                {f.value}
              </dd>{" "}
              <dd className="mt-3 text-soft">{f.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
