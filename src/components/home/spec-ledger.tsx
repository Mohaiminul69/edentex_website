import { cn } from "cn"

const stats = [
  { term: "MOQ", value: "1,500", note: "pcs per style & colour" },
  { term: "Samples", value: "5–7", note: "working days, free" },
  { term: "Lead time", value: "90", note: "days, sample to ship" },
  { term: "Quality", value: "AQL", note: "1.5 / 2.5 inspection" },
  { term: "Capacity", value: "1–1.2M", note: "pcs a month" },
  { term: "Port", value: "CTG", note: "Chattogram, BD" },
] as const

/*
 * Cell borders and padding per breakpoint:
 *   phone   1 column  → hairline between rows
 *   md      3 × 2     → dividers between columns, hairline between the two rows
 *   lg      6 across  → dividers between columns only
 */
function cellClasses(i: number) {
  const md = i % 3
  const last = i === stats.length - 1
  return cn(
    "py-6 md:pt-8 md:pb-9",
    i > 0 && "border-t border-dline",
    // md: 3 × 2
    i < 3 && "md:border-t-0",
    md !== 2 && "md:border-r md:border-dline",
    md === 0 ? "md:pr-5" : md === 1 ? "md:px-5" : "md:pl-5",
    // lg: 6 across
    "lg:border-t-0",
    i === 0 ? "lg:pr-5 lg:pl-0" : last ? "lg:pr-0 lg:pl-5" : "lg:px-5",
    last ? "lg:border-r-0" : "lg:border-r lg:border-dline"
  )
}

/** "ETG · Spec sheet": the dark woven band of order terms under the Home hero. */
export function SpecLedger() {
  return (
    <section aria-label="Order terms" className="woven text-white">
      <div className="container-site">
        <div className="flex items-center justify-between border-b border-dline py-[22px]">
          <p className="label-mono text-mint">ETG · Spec sheet</p>
          <p className="label-mono text-on-dark-label">No. 002</p>
        </div>

        <dl className="grid md:grid-cols-3 lg:grid-cols-6">
          {stats.map((s, i) => (
            <div key={s.term} className={cellClasses(i)}>
              <dt className="label-mono text-[11px] text-on-dark-label">{s.term}</dt>
              <dd className="mt-3 text-[40px] font-light tracking-[-0.03em]">{s.value}</dd>
              <dd className="mt-1 text-[15px] text-on-dark">{s.note}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
