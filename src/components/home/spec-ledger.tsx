import { SpecLedger as Ledger, type LedgerStat } from "@/components/site/spec-ledger"

const stats: ReadonlyArray<LedgerStat> = [
  { term: "MOQ", value: "1,500", note: "pcs per style & colour" },
  { term: "Samples", value: "5–7", note: "working days, free" },
  { term: "Lead time", value: "90", note: "days, sample to ship" },
  { term: "Quality", value: "AQL", note: "1.5 / 2.5 inspection" },
  { term: "Capacity", value: "1–1.2M", note: "pcs a month" },
  { term: "Port", value: "CTG", note: "Chattogram, BD" },
]

/** Home: "ETG · Spec sheet" band under the hero. */
export function SpecLedger() {
  return <Ledger label="ETG · Spec sheet" number="No. 002" stats={stats} />
}
