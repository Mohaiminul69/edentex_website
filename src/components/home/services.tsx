import { Accent, SectionHeading } from "@/components/site/section-heading"

const services = [
  {
    title: "Sampling",
    body: "Free samples, 2 pieces per style, courier paid by us.",
  },
  {
    title: "Sourcing & merchandising",
    body: "We shortlist partner factories by product and volume, check fabrics and trims, and price in USD. A merchandiser follows your order start to finish.",
  },
  {
    title: "Quality control",
    body: "Inspection to AQL 1.5 / 2.5 before goods leave the factory.",
  },
  {
    title: "Export",
    body: "Chattogram to Europe, the UK and the USA. Packing, documents and booking handled.",
  },
  {
    title: "Local follow-up",
    body: "Our team checks progress inside the factory, so you don't have to chase.",
  },
] as const

/** Home "Services": heading + first-sample card on the left, numbered list on the right. */
export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="section-y border-y border-line bg-grey"
    >
      <div className="container-site grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <SectionHeading
            id="services-title"
            eyebrow="Services"
            title={
              <>
                Everything between your design and <Accent>your warehouse.</Accent>
              </>
            }
          />

          <div className="mt-11 rounded-card bg-white p-8">
            <p className="label-mono text-[11px] text-soft">First sample in</p>
            <p className="mt-1.5 text-[96px] leading-[0.85] font-light tracking-[-0.05em] md:text-[128px]">
              5–7
            </p>
            <p className="mt-3 text-[20px] font-medium">working days, free of charge</p>
          </div>
        </div>

        <ol className="border-b border-line-grey">
          {services.map((s, i) => (
            <li
              key={s.title}
              className="grid grid-cols-[48px_1fr] gap-5 border-t border-line-grey py-6 md:grid-cols-[72px_1fr] md:py-[30px]"
            >
              <span className="label-mono pt-2 text-teal">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-[26px] font-normal tracking-[-0.025em] md:text-[32px]">{s.title}</h3>
                <p className="mt-2 text-[17px] leading-normal text-soft">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
