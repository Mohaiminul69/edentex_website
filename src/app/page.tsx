import { Hero } from "@/components/home/hero"
import { BuyersStrip } from "@/components/home/buyers-strip"
import { ProductsIndex } from "@/components/home/products-index"
import { PullQuote } from "@/components/home/pull-quote"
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
      {/* Next: process, compliance, quote form, footer */}
    </>
  )
}
