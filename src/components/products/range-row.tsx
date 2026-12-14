import Image from "next/image"
import Link from "next/link"
import { cn } from "cn"

import { rangeTerms, type ProductRange } from "@/lib/ranges"
import { site } from "@/lib/site"

/*
 * One product range.
 *   phone  stacked: number + swatch, name, fabrics, terms
 *   md     swatch column on the left, everything else stacked on the right
 *   lg     4 columns as in the mock-up: number/swatch | name | fabrics | terms
 */
export function RangeRow({ range, number }: { range: ProductRange; number: number }) {
  const id = `range-${number}`
  return (
    <article
      aria-labelledby={id}
      className="grid items-start gap-x-10 gap-y-5 border-t border-line-grey py-8 md:grid-cols-[120px_1fr] md:py-9 lg:grid-cols-[150px_1.1fr_1.4fr_220px]"
    >
      <div className="flex items-center gap-4 md:row-span-3 md:flex-col md:items-start md:gap-3.5 lg:row-span-1">
        <p className="label-mono text-teal">
          {String(number).padStart(2, "0")} · {range.category}
        </p>
        {/* Photo frame for ranges with a photo; the rest keep the small fabric swatch from the mock-up */}
        <div
          aria-hidden={range.photo ? undefined : true}
          className={cn(
            range.category === "Knit" ? "knit" : "woven",
            range.photo
              ? "relative order-first size-20 flex-none overflow-hidden rounded-[14px] md:order-none md:aspect-[4/5] md:size-auto md:w-full md:rounded-[18px]"
              : "order-first size-12 flex-none rounded-[14px] md:order-none md:size-[72px] md:rounded-[18px]",
          )}
        >
          {range.photo && (
            <Image
              src={range.photo.src}
              alt={range.photo.alt}
              fill
              sizes="(min-width: 1024px) 150px, (min-width: 768px) 120px, 80px"
              className="object-cover"
            />
          )}
        </div>
      </div>

      <div>
        <h3 id={id} className="text-[30px] leading-[1.05] font-light tracking-[-0.03em] md:text-[36px]">
          {range.name}
        </h3>
        <p className="mt-2.5 text-[17px] leading-[1.45] text-soft">{range.items}</p>
      </div>

      <div>
        <p className="label-mono text-[11px] text-soft">Fabric</p>
        <ul className="mt-2 text-[16px] leading-[1.45]">
          {range.fabrics.map((f) => (
            <li key={f} className="py-1.5">
              {f}
            </li>
          ))}
        </ul>
      </div>

      <div className="grid gap-3.5">
        <div>
          <p className="label-mono text-[11px] text-soft">MOQ · Lead time</p>
          <p className="mt-1.5 text-[17px] font-medium">{rangeTerms}</p>
          {range.note && <p className="mt-1 text-[14px] text-soft">{range.note}</p>}
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-[15px] font-medium">
          <Link
            href={site.quoteHref}
            className="inline-flex min-h-11 items-center text-teal underline-offset-4 hover:underline lg:min-h-0"
          >
            Request a quote <span aria-hidden="true">&nbsp;→</span>
            <span className="sr-only"> for {range.name}</span>
          </Link>
          <a
            href={site.whatsappHref}
            className="inline-flex min-h-11 items-center text-whatsapp-ink underline-offset-4 hover:underline lg:min-h-0"
          >
            WhatsApp<span className="sr-only"> us about {range.name}</span>
          </a>
        </div>
      </div>
    </article>
  )
}
