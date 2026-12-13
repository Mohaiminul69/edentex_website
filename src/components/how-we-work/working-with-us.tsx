import { NumberedList } from "@/components/site/numbered-list"
import { Accent, SectionHeading } from "@/components/site/section-heading"

const expectations = [
  { title: "Your contact", body: "One team in Dhaka. Office hours 8:00–17:00 Dhaka time." },
  { title: "Updates", body: "Email and WhatsApp, with video calls when you need them." },
  { title: "Privacy", body: "We sign an NDA before we work on your designs." },
  { title: "Sustainability", body: "Organic, recycled and eco-packaging options on request through partner factories." },
] as const

/** How we work "Working with us": heading on the left, numbered expectations on the right. */
export function WorkingWithUs() {
  return (
    <section aria-labelledby="expect-title" className="section-y border-y border-line bg-grey">
      <div className="container-site grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <SectionHeading
          id="expect-title"
          eyebrow="Working with us"
          title={
            <>
              What to <Accent>expect.</Accent>
            </>
          }
        />
        <NumberedList items={expectations} size="md" />
      </div>
    </section>
  )
}
