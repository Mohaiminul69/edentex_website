import type { Metadata } from "next"

import { AllRanges } from "@/components/products/all-ranges"
import { CustomStyles } from "@/components/products/custom-styles"
import { Featured } from "@/components/products/featured"
import { CtaBand } from "@/components/site/cta-band"
import { PageHero } from "@/components/site/page-hero"
import { Accent } from "@/components/site/section-heading"
import { SpecLedger, type LedgerStat } from "@/components/site/spec-ledger"

export const metadata: Metadata = {
  title: "Knitwear, denim and workwear from Bangladesh | EdenTex Group",
  description:
    "T-shirts, polos, kidswear, denim and workwear from our partner factories in Bangladesh. See fabrics, GSM, minimum order and lead time for every product range.",
}

const orderTerms: ReadonlyArray<LedgerStat> = [
  { term: "MOQ", value: "1,500", note: "pcs per style & colour" },
  { term: "Lead time", value: "90", note: "days" },
  { term: "Samples", value: "5–7", note: "working days, 2 pcs free" },
  { term: "Quote in", value: "USD", note: "per piece" },
  { term: "Capacity", value: "1–1.2M", note: "pcs a month" },
  { term: "Quality", value: "AQL", note: "1.5 / 2.5 inspection" },
]

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        meta="Knit · Woven · Workwear"
        title={
          <>
            Knit &amp; woven,{" "}
            <br />
            from the <Accent>right factory.</Accent>
          </>
        }
        lead="Fabrics, GSM, minimum order and lead time are listed for every range. Prices depend on fabric and quantity, so we quote each style for you."
      />
      <SpecLedger label="ETG · Order terms" number="No. 003" stats={orderTerms} />
      <Featured />
      <AllRanges />
      <CustomStyles />
      <CtaBand />
    </>
  )
}
