import { cn } from "cn"

import { CountUp } from "./count-up"
import { DecryptText } from "./decrypt-text"

export type LedgerStat = { term: string; value: string; note: string }

type SpecLedgerProps = {
  /** e.g. "ETG · Order terms" */
  label: string
  /** e.g. "No. 003" */
  number: string
  /** Six stats, shown 6 across on desktop */
  stats: ReadonlyArray<LedgerStat>
  ariaLabel?: string
}

/*
 * Cell borders and padding per breakpoint:
 *   phone   2 × 3     → divider between columns, hairlines between rows
 *   md      3 × 2     → dividers between columns, hairline between the two rows
 *   lg      6 across  → dividers between columns only
 */
function cellClasses(i: number, count: number) {
  const col = i % 3
  const last = i === count - 1
  return cn(
    "py-6 md:pt-8 md:pb-9",
    "border-dline",
    i > 1 && "border-t",
    i % 2 === 0 ? "border-r pr-4" : "pl-4",
    // md: 3 × 2
    i < 3 && "md:border-t-0",
    col !== 2 ? "md:border-r" : "md:border-r-0",
    col === 0 ? "md:pr-5 md:pl-0" : col === 1 ? "md:px-5" : "md:pr-0 md:pl-5",
    // lg: all in one row
    "lg:border-t-0",
    i === 0 ? "lg:pr-5 lg:pl-0" : last ? "lg:pr-0 lg:pl-5" : "lg:px-5",
    last ? "lg:border-r-0" : "lg:border-r"
  )
}

/** Dark woven band of order terms ("spec sheet"), used on Products. */
export function SpecLedger({ label, number, stats, ariaLabel = "Order terms" }: SpecLedgerProps) {
  return (
    <section aria-label={ariaLabel} className="woven text-white">
      <div className="container-site">
        <div className="flex items-center justify-between border-b border-dline py-[22px]">
          <p className="label-mono text-mint">{label}</p>{" "}
          <p className="label-mono text-on-dark-label">{number}</p>
        </div>

        <dl className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {stats.map((s, i) => (
            <div key={s.term} className={cellClasses(i, stats.length)}>
              <dt className="label-mono text-on-dark-label">{s.term}</dt>{" "}
              <dd className="trim-caps mt-[22px] text-[40px] font-light tracking-[-0.03em]">
                {/* Numbers count up; words such as "AQL" decrypt */}
                {/\d/.test(s.value) ? (
                  <CountUp value={s.value} delay={i * 0.08} />
                ) : (
                  <DecryptText value={s.value} delay={i * 0.08} />
                )}
              </dd>{" "}
              <dd className="mt-[13px] text-[15px] text-on-dark">{s.note}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
