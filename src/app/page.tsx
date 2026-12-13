import { Hero } from "@/components/home/hero"
import { BuyersStrip } from "@/components/home/buyers-strip"
import { PullQuote } from "@/components/home/pull-quote"
import { SpecLedger } from "@/components/home/spec-ledger"

export default function HomePage() {
  return (
    <>
      <Hero />
      <SpecLedger />
      <BuyersStrip />
      <PullQuote />
      {/* Next: products, services, process, compliance, quote form, footer */}
    </>
  )
}
