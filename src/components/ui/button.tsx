import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

/*
 * EdenTex pill buttons. For links, put buttonVariants() on a next/link <Link>
 * instead of rendering <Button>, so the markup stays a real <a>.
 * Focus ring comes from the global :focus-visible rule (3px teal, 2px offset).
 */
const buttonVariantsBase = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-full border border-transparent font-medium tracking-[0.01em] whitespace-nowrap transition-colors duration-200 select-none disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
  {
    variants: {
      variant: {
        /** Dark ink pill: the main call to action on light backgrounds */
        default: "bg-ink text-white hover:bg-black",
        /** Teal pill: form submit buttons */
        teal: "bg-teal text-white hover:bg-teal-dark",
        /** Ink outline pill */
        outline:
          "border-[1.5px] border-ink bg-transparent text-ink hover:bg-ink/[0.06]",
        /** White pill for dark sections */
        light: "bg-white text-ink hover:bg-grey",
        /** White outline pill for dark sections */
        "outline-light":
          "border-[1.5px] border-white bg-transparent text-white hover:bg-white/10",
        /** WhatsApp green */
        whatsapp: "bg-whatsapp text-white hover:bg-[#157A3D]",
        ghost: "hover:bg-grey hover:text-ink aria-expanded:bg-grey",
        link: "text-teal underline-offset-4 hover:underline",
      },
      size: {
        /** 56px: the standard button */
        default: "min-h-14 gap-3 px-[30px] text-base",
        /** 46px: the header button */
        sm: "min-h-[46px] gap-3 px-[22px] text-[15px]",
        /** 44px square: touch-friendly icon buttons */
        icon: "size-11",
        "icon-sm": "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

/** cva output passed through cn(), so variant classes win over base classes (e.g. border colour). */
function buttonVariants(props?: Parameters<typeof buttonVariantsBase>[0]) {
  return cn(buttonVariantsBase(props))
}

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariantsBase>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
