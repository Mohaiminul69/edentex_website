"use client"

import { useRef, useState, type KeyboardEvent } from "react"
import { cn } from "cn"

import { Accent, SectionHeading } from "@/components/site/section-heading"
import { productRanges, rangeCategories, type RangeCategory } from "@/lib/ranges"
import { RangeRow } from "./range-row"

const filters = ["All", ...rangeCategories] as const
type Filter = (typeof filters)[number]

const tabId = (f: Filter) => `ranges-tab-${f.toLowerCase()}`
const PANEL_ID = "ranges-panel"

/** Products "All ranges": filter tabs (All / Knit / Woven / Workwear) over the 8 range rows. */
export function AllRanges() {
  const [active, setActive] = useState<Filter>("All")
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({})

  // Keep each range's number from the full list, so "07 · Woven" stays 07 when filtered.
  const visible = productRanges
    .map((range, i) => ({ range, number: i + 1 }))
    .filter(({ range }) => active === "All" || range.category === (active as RangeCategory))

  // WAI-ARIA tabs pattern: arrows/Home/End move between tabs and select them.
  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const i = filters.indexOf(active)
    const next =
      event.key === "ArrowRight" ? (i + 1) % filters.length
      : event.key === "ArrowLeft" ? (i - 1 + filters.length) % filters.length
      : event.key === "Home" ? 0
      : event.key === "End" ? filters.length - 1
      : -1
    if (next === -1) return
    event.preventDefault()
    setActive(filters[next])
    tabRefs.current[filters[next]]?.focus()
  }

  return (
    <section
      id="ranges"
      aria-labelledby="ranges-title"
      className="section-y scroll-mt-[84px] border-y border-line bg-grey"
    >
      <div className="container-site">
        <SectionHeading
          id="ranges-title"
          eyebrow="All ranges"
          title={
            <>
              Find your <Accent>product.</Accent>
            </>
          }
          intro="GSM means grams per square metre: the higher the number, the heavier the fabric."
          introClassName="max-w-[420px]"
        />

        <div role="tablist" aria-label="Filter ranges" className="mt-10 flex flex-wrap gap-2.5">
          {filters.map((f) => {
            const selected = f === active
            return (
              <button
                key={f}
                ref={(el) => {
                  tabRefs.current[f] = el
                }}
                type="button"
                role="tab"
                id={tabId(f)}
                aria-selected={selected}
                aria-controls={PANEL_ID}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(f)}
                onKeyDown={onKeyDown}
                className={cn(
                  "min-h-11 rounded-full border px-5 text-[15px] font-medium transition-colors duration-200",
                  selected
                    ? "border-ink bg-ink text-white"
                    : "border-line bg-white text-ink hover:border-ink"
                )}
              >
                {f}
              </button>
            )
          })}
        </div>

        <p aria-live="polite" className="sr-only">
          Showing {visible.length} {visible.length === 1 ? "range" : "ranges"}
          {active === "All" ? "" : ` in ${active}`}.
        </p>

        <div
          id={PANEL_ID}
          role="tabpanel"
          aria-labelledby={tabId(active)}
          className="mt-8 border-b border-line-grey"
        >
          {visible.map(({ range, number }) => (
            <RangeRow key={range.name} range={range} number={number} />
          ))}
        </div>
      </div>
    </section>
  )
}
