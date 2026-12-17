/** Top-of-page label row (teal label left, grey meta right) over a dashed teal rule. */
export function EyebrowRule({ label, meta, className }: { label: string; meta?: string; className?: string }) {
  return (
    <div className={className}>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <p className="label-mono text-teal">{label}</p>{" "}
        {meta && <p className="label-mono text-soft">{meta}</p>}
      </div>
      <div className="rule-dashed mt-5" />
    </div>
  )
}
