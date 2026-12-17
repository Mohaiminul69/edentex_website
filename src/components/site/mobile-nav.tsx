"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { MenuIcon } from "lucide-react"
import { cn } from "cn"

import { buttonVariants } from "@/components/ui/button"
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { isActivePath, mainNav, site } from "@/lib/site"

export function MobileNav({ className }: { className?: string }) {
  const pathname = usePathname()

  return (
    <Sheet>
      <SheetTrigger
        className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "-mr-2", className)}
        aria-label="Open menu"
      >
        <MenuIcon className="size-6" aria-hidden="true" />
      </SheetTrigger>

      <SheetContent side="right" className="w-full gap-0 overflow-y-auto bg-white px-5 pt-5 pb-8 sm:max-w-sm">
        {/* svh, so the button at the bottom stays put when the phone browser bar slides away */}
        <div className="flex min-h-[calc(100svh-52px)] flex-col">
          <SheetTitle className="label-mono text-soft">Menu</SheetTitle>

          <nav aria-label="Mobile" className="mt-8 flex flex-col">
            {mainNav.map((item) => {
              const active = isActivePath(pathname, item.href)
              return (
                <SheetClose
                  key={item.href}
                  nativeButton={false}
                  render={
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex min-h-14 items-center border-t border-line text-[28px] font-light tracking-[-0.02em] transition-colors duration-200 last:border-b hover:text-teal",
                        active && "text-teal"
                      )}
                    />
                  }
                >
                  {item.label}{" "}
                </SheetClose>
              )
            })}
          </nav>

          <div className="mt-auto flex flex-col gap-4">
            <p className="label-mono text-soft">{site.timezoneLabel}</p>
            <SheetClose
              nativeButton={false}
              render={<Link href={site.quoteHref} className={cn(buttonVariants(), "w-full")} />}
            >
              Request a quote <span aria-hidden="true">→</span>
            </SheetClose>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
