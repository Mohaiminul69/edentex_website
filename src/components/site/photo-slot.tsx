import Image from "next/image"
import { cn } from "cn"

type PhotoSlotProps = {
  /** What the photo will show, e.g. "White T-shirt photo". Shown on the placeholder. */
  label: string
  /** CSS aspect ratio: Products uses 4 / 3, How we work uses 16 / 10 (HANDOFF.md). */
  ratio?: "4 / 3" | "16 / 10"
  /** Once a real photo exists, set src (in /public) and alt, and the placeholder is replaced. */
  src?: string
  alt?: string
  /** Which part of the photo stays in view when it is cropped (CSS object-position), e.g. "50% 15%". Default: centre. */
  position?: string
  /** Responsive sizes hint for next/image, e.g. "(min-width: 1024px) 400px, 100vw" */
  sizes?: string
  className?: string
}

/**
 * Photo frame. Until real photos arrive it renders the styled teal-grey placeholder
 * with its label; with `src` it renders a lazy-loaded, optimised image at the same ratio.
 */
export function PhotoSlot({ label, ratio = "4 / 3", src, alt, position, sizes = "100vw", className }: PhotoSlotProps) {
  const frame = cn("relative w-full overflow-hidden rounded-small", className)

  if (src) {
    return (
      <div className={frame} style={{ aspectRatio: ratio }}>
        <Image src={src} alt={alt ?? label} fill sizes={sizes} loading="lazy" className="object-cover" style={position ? { objectPosition: position } : undefined} />
      </div>
    )
  }

  return (
    <div
      aria-hidden="true"
      data-picture-slot
      className={cn(frame, "flex items-center justify-center bg-photo-slot p-3 text-center text-[14px] text-teal-dark")}
      style={{ aspectRatio: ratio }}
    >
      {label}
    </div>
  )
}
