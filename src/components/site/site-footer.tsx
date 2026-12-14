import Image from "next/image"
import Link from "next/link"

import { mainNav, site } from "@/lib/site"

const linkHover = "transition-colors duration-200 hover:text-teal"

/** 3-column site footer (from the inner-page mock-ups), used on every page. */
export function SiteFooter() {
  return (
    <footer className="pt-14 pb-10 md:pt-16">
      <div className="container-site">
        <div className="grid items-start gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr] lg:gap-14">
          <div className="md:col-span-2 lg:col-span-1">
            <Link href="/" aria-label="EdenTex Group home" className="inline-block">
              <Image
                src="/brand/etg-logo.png"
                width={1600}
                height={269}
                alt="EdenTex Group"
                sizes="220px"
                className="block h-9 w-auto"
              />
            </Link>
            <p className="mt-[18px] max-w-[400px] text-[16px] leading-normal text-soft">
              A buying house in Dhaka. We find the right partner factory for your knit and woven
              apparel and manage samples, quality and shipping.
            </p>
          </div>

          <nav aria-labelledby="footer-pages">
            <p id="footer-pages" className="label-mono text-[11px] text-soft">
              Pages
            </p>
            <ul className="mt-4 grid gap-2.5 text-[16px] font-medium">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkHover}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="label-mono text-[11px] text-soft">Contact</p>
            <address className="mt-4 grid gap-2.5 text-[16px] not-italic">
              <a href={`mailto:${site.email}`} className={linkHover}>
                {site.email}
              </a>
              <a href={site.phoneHref} className={linkHover}>
                {site.phoneDisplay}
              </a>
              <p className="leading-[1.45] text-soft">{site.office}</p>
              <p className="text-soft">{site.hours}</p>
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-line pt-6">
          <p className="label-mono text-[11px] text-soft">© 2026 EdenTex Group (ETG) · Photos: Unsplash, Pexels</p>
          <p className="label-mono text-[11px] text-soft">{site.tagline}</p>
        </div>
      </div>
    </footer>
  )
}
