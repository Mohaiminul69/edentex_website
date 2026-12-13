import type { ComponentProps } from "react"
import { cn } from "cn"

/** Small white pill with a hairline border, e.g. product types. */
export function Chip({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-block rounded-full border border-line bg-white px-3.5 py-[7px] text-[14px]",
        className
      )}
      {...props}
    />
  )
}
