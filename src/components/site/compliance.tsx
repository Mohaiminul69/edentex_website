import type { ReactNode } from "react"
import Image from "next/image"
import { cn } from "cn"

const certificates = [
  { src: "/certificates/bsci.png", alt: "BSCI", width: 379, height: 148 },
  { src: "/certificates/oeko-tex-audit.png", alt: "OEKO-TEX Standard 100", width: 394, height: 128 },
  { src: "/certificates/sedex.png", alt: "Sedex", width: 244, height: 235 },
  { src: "/certificates/accord.png", alt: "Accord", width: 371, height: 188 },
  { src: "/certificates/gots.png", alt: "Global Organic Textile Standard (GOTS)", width: 554, height: 554, round: true },
] as const

type ComplianceProps = {
  /** Short paragraph under the heading (Home) */
  description?: ReactNode
  /** Note below the whole block (How we work) */
  footnote?: ReactNode
  /** Dark rule above the block (Home) */
  topRule?: boolean
  className?: string
}

/** "Partner factory compliance": heading + certificate logo strip. Used on Home and How we work. */
export function Compliance({ description, footnote, topRule, className }: ComplianceProps) {
  return (
    <section aria-labelledby="compliance-title" className={className}>
      <div className="container-site">
        <div
          className={cn(
            "grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16",
            topRule && "border-t-[1.5px] border-ink pt-10",
          )}
        >
          <div>
            <p className="label-mono text-teal">Partner factory compliance</p>
            <h2
              id="compliance-title"
              className="mt-[18px] text-[32px] leading-[1.05] text-balance font-light tracking-[-0.035em] md:text-[42px]"
            >
              Factories that hold the audits your buyers ask for.
            </h2>
            {description && <p className="mt-3.5 text-[16px] leading-[1.55] text-soft">{description}</p>}
          </div>

          {/* 1px gaps over a line-coloured background draw the dividers.
              Five logos: 2 + 2 + 1 full width on phones, 3 + 2 from md up, so no cell is left empty. */}
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-card border border-line bg-line md:grid-cols-6">
            {certificates.map((c) => (
              <li
                key={c.alt}
                className="flex h-[150px] items-center justify-center bg-white p-[22px] last:col-span-2 md:col-span-2 md:nth-[n+4]:col-span-3"
              >
                <Image
                  src={c.src}
                  alt={c.alt}
                  width={c.width}
                  height={c.height}
                  sizes="160px"
                  // the ring of small text needs more height than the other logos to stay readable
                  className={cn("h-auto w-auto max-w-full", "round" in c ? "max-h-[104px]" : "max-h-20")}
                />
              </li>
            ))}
          </ul>
        </div>

        {footnote && <p className="mt-7 max-w-[900px] text-[16px] leading-[1.55] text-soft">{footnote}</p>}
      </div>
    </section>
  )
}
