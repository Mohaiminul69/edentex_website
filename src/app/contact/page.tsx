import type { Metadata } from "next"

import { ContactAside } from "@/components/contact/contact-aside"
import { ContactForm } from "@/components/contact/contact-form"
import { PageHero } from "@/components/site/page-hero"
import { Accent } from "@/components/site/section-heading"

export const metadata: Metadata = {
  title: "Contact & quote · EdenTex Group (ETG)",
  description:
    "Tell us what you want to make. Even a rough sketch or reference photo is enough for an initial quote.",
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
            Tell us what you
            <br />
            <Accent>want to make.</Accent>
          </>
        }
        lead="Even a rough sketch or reference photo is enough for an initial quote."
        actions={null}
        className="md:pb-14"
      />

      <section id="quote" aria-label="Quote request" className="knit scroll-mt-[84px] pt-12 pb-[72px] md:pt-20 md:pb-[110px]">
        <div className="container-site grid items-start gap-8 lg:grid-cols-[1.25fr_0.75fr]">
          <ContactForm />
          <ContactAside />
        </div>
      </section>
    </>
  )
}
