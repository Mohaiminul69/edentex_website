import type { Metadata } from "next"

import { OneCompany } from "@/components/how-we-work/one-company"
import { ProcessSteps } from "@/components/how-we-work/process-steps"
import { WhoWeAre } from "@/components/how-we-work/who-we-are"
import { WorkingWithUs } from "@/components/how-we-work/working-with-us"
import { Compliance } from "@/components/site/compliance"
import { CtaBand } from "@/components/site/cta-band"
import { PageHero } from "@/components/site/page-hero"
import { Accent } from "@/components/site/section-heading"

export const metadata: Metadata = {
  title: "How our Bangladesh buying house works | EdenTex Group",
  description:
    "We are a buying house, not a factory. We match your order with a partner factory, then manage free samples, quality control and shipping from Chattogram.",
}

export default function HowWeWorkPage() {
  return (
    <>
      <PageHero
        eyebrow="How we work"
        meta="Buying house · Not a factory"
        title={
          <>
            One team between{" "}
            <br />
            you <Accent>and your factories.</Accent>
          </>
        }
        lead="EdenTex Group is a buying house. We do not own factories. We find the right one for each product and manage the work until your goods ship."
      />
      <WhoWeAre />
      <OneCompany />
      <ProcessSteps />
      <WorkingWithUs />
      <Compliance
        className="section-y"
        footnote="These marks relate to our partner factories, not to ETG itself. Audit and certificate documents are specific to each factory: ask us and we will confirm the current status, scope and expiry for the factory we propose for your order."
      />
      <CtaBand />
    </>
  )
}
