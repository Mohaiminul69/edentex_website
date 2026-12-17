import type { Metadata } from "next"

import { ContactAside } from "@/components/contact/contact-aside"
import { ContactForm } from "@/components/contact/contact-form"
import { PageHero } from "@/components/site/page-hero"
import { Accent } from "@/components/site/section-heading"

export const metadata: Metadata = {
  title: "Request an apparel quote from Bangladesh | EdenTex Group",
  description:
    "Send a sketch, photo or tech pack to our buying house in Dhaka for an initial quote. Minimum 1,500 pcs per style and colour, free samples in 5–7 working days.",
}

// No footer CTA band on this page (HANDOFF.md): the form is the call to action.
export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact & quote"
        meta="Replies by email · 8:00–17:00 GMT+6"
        title={
          <>
            Tell us what you{" "}
            <br />
            <Accent>want to make.</Accent>
          </>
        }
        lead="Even a rough sketch or reference photo is enough for an initial quote."
        actions={null}
      />

      <section id="quote" aria-label="Quote request" className="knit py-14 md:py-20">
        <div className="container-site grid items-start gap-5 lg:gap-8 lg:grid-cols-[1.25fr_0.75fr]">
          <ContactForm />
          <ContactAside />
        </div>
      </section>
    </>
  )
}
