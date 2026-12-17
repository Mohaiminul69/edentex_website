"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "cn"

import { isActivePath, mainNav } from "@/lib/site"

export function MainNav({ className }: { className?: string }) {
  const pathname = usePathname()

  return (
    <nav aria-label="Main" className={cn("items-center gap-7 text-base font-medium lg:gap-9", className)}>
      {mainNav.map((item) => {
        const active = isActivePath(pathname, item.href)
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "tracking-[0.01em] transition-colors duration-200 hover:text-teal",
              active && "text-teal underline decoration-2 underline-offset-8"
            )}
          >
            {item.label}{" "}
          </Link>
        )
      })}
    </nav>
  )
}
