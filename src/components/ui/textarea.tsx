import * as React from "react"
import { cn } from "cn"

import { fieldClasses } from "./input"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(fieldClasses, "min-h-24 resize-none py-3.5", className)}
      {...props}
    />
  )
}

export { Textarea }
