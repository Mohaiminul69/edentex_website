import Image from "next/image"
import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { site } from "@/lib/site"
import { MainNav } from "./main-nav"
import { MobileNav } from "./mobile-nav"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white">
      <div className="container-site flex h-[72px] items-center justify-between gap-6 md:h-[84px]">
        <Link href="/" aria-label="EdenTex Group home" className="shrink-0">
          <Image
            src="/brand/edentex-group-logo.png"
            width={1966}
            height={340}
            alt="EdenTex Group"
            preload
            sizes="280px"
            className="block h-9 w-auto md:h-11 lg:h-12"
          />
        </Link>

        {/* Desktop and tablet nav */}
        <MainNav className="hidden md:flex" />

        <div className="hidden items-center gap-5 lg:flex">
          <p className="label-mono hidden text-soft xl:block">{site.timezoneLabel}</p>
          <Link href={site.quoteHref} className={buttonVariants({ size: "sm" })}>
            Request a quote <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* Phone: menu button */}
        <MobileNav className="md:hidden" />
      </div>
    </header>
  )
}
