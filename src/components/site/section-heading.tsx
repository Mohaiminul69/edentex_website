import type { ReactNode } from "react"
import { cn } from "cn"

type SectionHeadingProps = {
  /** id for the <h2>, so the section can use aria-labelledby */
  id: string
  eyebrow: string
  title: ReactNode
  /** Optional lead paragraph shown on the right (below on small screens) */
  intro?: ReactNode
  /** Override the intro width (default 400px) */
  introClassName?: string
  className?: string
}

/** Teal mono eyebrow + 72px section title, with an optional intro on the right. */
export function SectionHeading({ id, eyebrow, title, intro, introClassName, className }: SectionHeadingProps) {
  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-x-10 gap-y-6", className)}>
      <div>
        <p className="label-mono text-teal">{eyebrow}</p>
        <h2 id={id} className="section-title mt-[22px]">
          {title}
        </h2>
      </div>
      {intro && (
        <p className={cn("max-w-[400px] text-lg leading-[1.55] text-soft md:text-[19px]", introClassName)}>{intro}</p>
      )}
    </div>
  )
}

/** Teal Instrument Serif italic accent words inside a heading. */
export function Accent({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("serif-accent text-teal", className)}>{children}</span>
}
