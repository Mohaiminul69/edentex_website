import { Hero } from "@/components/home/hero"
import { BuyersStrip } from "@/components/home/buyers-strip"
import { SpecLedger } from "@/components/home/spec-ledger"

export default function HomePage() {
  return (
    <>
      <Hero />
      <SpecLedger />
      <BuyersStrip />
      {/* Next: pull quote, products, services, process, compliance, quote form, footer */}
    </>
  )
}
