import { cn } from "cn"

import { Accent, SectionHeading } from "@/components/site/section-heading"

type Tone = "default" | "teal" | "dark"

const steps: ReadonlyArray<{ title: string; body: string; tone?: Tone; badge?: string }> = [
  { title: "You send an inquiry", body: "Sketch, photo or tech pack, plus quantity." },
  { title: "We match a factory", body: "The best fit, with a price in USD." },
  { title: "Free samples", body: "Ready in 5–7 working days.", tone: "teal", badge: "Free" },
  { title: "Production follow-up", body: "Our team checks progress on site." },
  { title: "Quality control", body: "Inspection to AQL 1.5 / 2.5." },
  { title: "Shipping", body: "From Chattogram, documents handled.", tone: "dark" },
]

const toneClasses: Record<Tone, { card: string; body: string }> = {
  default: { card: "bg-grey", body: "text-soft" },
  teal: { card: "bg-teal text-white", body: "text-[#F4E6E9]" },
  dark: { card: "bg-deep text-white", body: "text-on-dark" },
}

/** Home "How we work": six step cards in a 3-column grid. */
export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="section-y">
      <div className="container-site">
        <SectionHeading
          id="process-title"
          eyebrow="How we work"
          title={
            <>
              Six steps. <Accent>One thread.</Accent>
            </>
          }
          intro="About 90 days from approved sample to shipment, followed by our team in Bangladesh at every step."
        />

        <ol className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, i) => {
            const tone = toneClasses[step.tone ?? "default"]
            return (
              <li
                key={step.title}
                className={cn(
                  "flex min-h-[200px] flex-col justify-between gap-8 rounded-card p-8 md:min-h-[230px]",
                  tone.card
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <p aria-hidden="true" className="text-[64px] leading-none font-light tracking-[-0.04em]">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  {step.badge && (
                    <span className="label-mono rounded-full border border-white px-3 py-1.5 text-[11px]">
                      {step.badge}
                    </span>
                  )}
                </div>
                <div>
                  <h3 className="text-[26px] font-normal tracking-[-0.02em]">{step.title}</h3>
                  <p className={cn("mt-1.5", tone.body)}>{step.body}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
