import { Hero } from "@/components/home/hero"
import { BuyersStrip } from "@/components/home/buyers-strip"
import { Compliance } from "@/components/site/compliance"
import { Process } from "@/components/home/process"
import { ProductsIndex } from "@/components/home/products-index"
import { PullQuote } from "@/components/home/pull-quote"
import { QuoteSection } from "@/components/home/quote-section"
import { Services } from "@/components/home/services"
import { SpecLedger } from "@/components/home/spec-ledger"

export default function HomePage() {
  return (
    <>
      <Hero />
      <SpecLedger />
      <BuyersStrip />
      <PullQuote />
      <ProductsIndex />
      <Services />
      <Process />
      <Compliance
        topRule
        description="Certificates belong to our partner factories. EdenTex Group is a member of BGBA."
        className="pb-[72px] md:pb-[120px]"
      />
      <QuoteSection />
    </>
  )
}
