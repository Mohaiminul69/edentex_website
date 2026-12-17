import { cn } from "cn"

const specs = [
  { term: "MOQ", value: "1,500 pcs / style & colour" },
  { term: "Samples", value: "Free · 5–7 working days" },
  { term: "Lead time", value: "90 days" },
  { term: "Quality", value: "AQL 1.5 / 2.5" },
  { term: "Capacity", value: "1–1.2M pcs a month" },
  { term: "Port", value: "Chattogram, BD" },
] as const

// Barcode bars as [x, width] on a 300 × 34 viewBox (from the mock-up).
const bars: ReadonlyArray<readonly [number, number]> = [
  [0, 3], [6, 1], [10, 2], [16, 4], [23, 1], [27, 2], [33, 1], [37, 3], [44, 1], [48, 2],
  [54, 4], [61, 1], [65, 2], [71, 1], [75, 3], [82, 2], [88, 1], [92, 4], [99, 1], [103, 2],
  [109, 3], [116, 1], [120, 2], [126, 1], [130, 4], [137, 2], [143, 1], [147, 3], [154, 1],
  [158, 2], [164, 4], [171, 1], [175, 2], [181, 1], [185, 3], [192, 2], [198, 1], [202, 4],
  [209, 1], [213, 2], [219, 3], [226, 1], [230, 2], [236, 1], [240, 4], [247, 2], [253, 1],
  [257, 3], [264, 1], [268, 2], [274, 4], [281, 1], [285, 2], [291, 1], [295, 5],
]

/** The tilted "ETG · Spec tag" hang-tag in the Home hero. */
export function SpecTag({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative w-full -rotate-4 rounded-card border-[1.5px] border-ink bg-white px-[30px] max-[374px]:px-5 pt-[62px] pb-[26px] shadow-[14px_14px_0_var(--mint)]",
        className
      )}
    >
      {/* Punched hole */}
      <span
        aria-hidden="true"
        data-tag-hole
        className="absolute top-[22px] left-1/2 -ml-2.5 size-5 rounded-full border-[1.5px] border-ink bg-grey"
      />

      <div className="flex items-center justify-between">
        <p className="label-mono text-teal">ETG · Spec tag</p>{" "}
        <p className="label-mono text-soft">No. 001</p>
      </div>
      <p className="trim-caps mt-4 text-[30px] leading-[1.05] font-normal tracking-[-0.03em]">Your next order</p>

      <dl className="mt-[27px]">
        {specs.map((s) => (
          <div key={s.term} className="flex justify-between gap-3 border-t border-line py-[13px]">
            <dt className="label-mono text-soft">{s.term}</dt>{" "}
            <dd className="text-right font-medium">{s.value}</dd>
          </div>
        ))}
      </dl>

      <svg
        aria-hidden="true"
        className="mt-3.5 block h-[34px] w-full"
        viewBox="0 0 300 34"
        preserveAspectRatio="none"
      >
        <g fill="currentColor">
          {bars.map(([x, w]) => (
            <rect key={x} x={x} width={w} height={34} />
          ))}
        </g>
      </svg>
    </div>
  )
}
