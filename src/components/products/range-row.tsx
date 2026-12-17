import Link from "next/link"

import { rangeTerms, type ProductRange } from "@/lib/ranges"
import { site } from "@/lib/site"

import { RangeCarousel } from "./range-carousel"

/*
 * One product range.
 *   phone  stacked: number, photo frame (full width), name, fabrics, terms
 *   md     photo column on the left, everything else stacked on the right
 *   lg     4 columns: number/photo | name | fabrics | terms
 */
export function RangeRow({ range, number }: { range: ProductRange; number: number }) {
  const id = `range-${number}`
  return (
    <article
      aria-labelledby={id}
      className="grid grid-cols-1 items-start gap-x-10 gap-y-6 border-t border-line-grey py-8 md:grid-cols-[170px_1fr] md:py-9 lg:grid-cols-[170px_1.1fr_1.4fr_220px] xl:grid-cols-[210px_1.1fr_1.4fr_220px]"
    >
      <div className="flex flex-col gap-3.5 md:row-span-3 lg:row-span-1">
        <p className="label-mono text-teal">
          {String(number).padStart(2, "0")} · {range.category}
        </p>
        {/* Photo carousel: full width on phones (up to 420px), the left column from md.
            Until a range has photos it shows the fabric texture. */}
        <div className="w-full max-w-[420px]">
          <RangeCarousel
            photos={range.photos}
            label={range.name}
            texture={range.category === "Knit" ? "knit" : "woven"}
            delay={(number - 1) * 300}
          />
        </div>
      </div>

      <div>
        <h3 id={id} className="text-[30px] leading-[1.05] font-light tracking-[-0.03em] md:text-[36px]">
          {range.name}
        </h3>
        <p className="mt-2.5 text-[17px] leading-[1.45] text-soft">{range.items}</p>
      </div>

      <div>
        <p className="label-mono text-soft">Fabric</p>
        <ul className="mt-2 -mb-1.5 text-[16px] leading-[1.45]">
          {range.fabrics.map((f) => (
            <li key={f} className="py-1.5">
              {f}
            </li>
          ))}
        </ul>
      </div>

      <div className="grid gap-3.5">
        <div>
          <p className="label-mono text-soft">MOQ · Lead time</p>
          <p className="mt-3 text-[17px] font-medium">{rangeTerms}</p>
          {range.note && <p className="mt-1 text-[14px] text-soft">{range.note}</p>}
        </div>
        <div className="-my-2.5 flex flex-wrap gap-x-4 gap-y-1 lg:my-0 text-[15px] font-medium">
          <Link
            href={site.quoteHref}
            className="inline-flex min-h-11 items-center whitespace-nowrap text-teal underline-offset-4 hover:underline lg:min-h-0"
          >
            Request a quote <span aria-hidden="true">&nbsp;→</span>
            <span className="sr-only"> for {range.name}</span>
          </Link>{" "}
          <a
            href={site.whatsappHref}
            className="inline-flex min-h-11 items-center whitespace-nowrap text-whatsapp-ink underline-offset-4 hover:underline lg:min-h-0"
          >
            WhatsApp<span className="sr-only"> us about {range.name}</span>
          </a>
        </div>
      </div>
    </article>
  )
}
