export const mainNav = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/how-we-work", label: "How we work" },
  { href: "/contact", label: "Contact" },
] as const

export const site = {
  name: "EdenTex Group",
  quoteHref: "/contact",
  // TODO(owner): confirm the spelling of this address before launch (HANDOFF.md, open questions).
  email: "edntexgroup@gmail.com",
  phoneDisplay: "+880 1973-097066",
  phoneHref: "tel:+8801973097066",
  whatsappHref: "https://wa.me/8801973097066",
  timezoneLabel: "Dhaka · GMT+6",
  office: "House 6, Road 3/1, Block-B, Section-12, Pallabi, Mirpur, Dhaka-1216",
  hours: "8:00–17:00 Dhaka time (GMT+6)",
  tagline: "Experts in all knit & woven apparel",
} as const

/** True when `href` is the current page (or a parent section of it). */
export function isActivePath(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`)
}
