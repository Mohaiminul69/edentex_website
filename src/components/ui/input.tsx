import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "cn"

/**
 * EdenTex form field look, shared by Input, Textarea and NativeSelect:
 * 54px tall, 14px radius, grey fill, hairline border. 16px text stops iOS zooming on focus.
 * Focus ring comes from the global :focus-visible rule (3px teal, 2px offset).
 */
export const fieldClasses =
  "min-h-[54px] w-full min-w-0 rounded-field border border-line bg-grey px-4 text-[16px] text-ink transition-colors duration-200 placeholder:text-soft disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:bg-[#FDF3F2]"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(fieldClasses, className)}
      {...props}
    />
  )
}

export { Input }
