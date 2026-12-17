import Link from "next/link"
import { cn } from "cn"

import { buttonVariants } from "@/components/ui/button"
import { site } from "@/lib/site"

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={cn("size-[22px]", className)}>
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 13.9c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.4z" />
    </svg>
  )
}

/**
 * md and up: floating WhatsApp pill, bottom-right, 28px from the edges.
 * Phones: a fixed bottom bar with "Request a quote" and "WhatsApp" (HANDOFF.md, responsive rules),
 * plus a spacer so the bar never covers the end of the page.
 */
export function WhatsAppCta() {
  return (
    <>
      <a
        href={site.whatsappHref}
        aria-label="Chat on WhatsApp"
        className={cn(
          buttonVariants({ variant: "whatsapp" }),
          "fixed right-7 bottom-7 z-40 hidden min-h-[54px] gap-2.5 px-[22px] shadow-[0_18px_40px_-16px_color-mix(in_oklch,var(--shade)_60%,var(--shade-0))] md:inline-flex"
        )}
      >
        <WhatsAppIcon />
        WhatsApp
      </a>

      <div aria-hidden="true" className="h-[76px] md:hidden" />
      <nav
        aria-label="Quick contact"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-3 border-t border-line bg-white/95 px-5 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] backdrop-blur-[10px] md:hidden"
      >
        <Link href={site.quoteHref} className={cn(buttonVariants({ size: "sm" }), "px-4")}>
          Request a quote
        </Link>{" "}
        <a
          href={site.whatsappHref}
          className={cn(buttonVariants({ variant: "whatsapp", size: "sm" }), "gap-2 px-4")}
        >
          <WhatsAppIcon className="size-5" />
          WhatsApp
        </a>
      </nav>
    </>
  )
}
