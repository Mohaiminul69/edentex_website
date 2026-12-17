import Link from "next/link"

import { Accent, SectionHeading } from "@/components/site/section-heading"

/** Home "How we work": short version. The six steps themselves are on /how-we-work. */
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
          intro={
            <>
              About 90 days from approved sample to shipment, followed by our team in Bangladesh at every step.{" "}
              <Link
                href="/how-we-work"
                className="mt-5 block w-fit font-medium whitespace-nowrap text-teal underline-offset-4 hover:underline"
              >
                See how we work <span aria-hidden="true">→</span>
              </Link>
            </>
          }
        />
      </div>
    </section>
  )
}
