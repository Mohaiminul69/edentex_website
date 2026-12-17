import Image from "next/image"
import Link from "next/link"
import { cn } from "cn"

import { Chip } from "@/components/site/chip"
import { Accent, SectionHeading } from "@/components/site/section-heading"
import { cloudinary } from "@/lib/photos"

const families = [
  {
    code: "A · 140–280 GSM",
    name: "Knit",
    description: "Cotton jersey, loop knit, piqué, fleece.",
    items: ["T-shirts", "Polos", "Joggers", "Hoodies", "Kidswear", "Sleepwear"],
    cta: "Quote a knit style",
    texture: "knit",
    photo: cloudinary("tshirts-rail"),
  },
  {
    code: "B · 260–425 GSM",
    name: "Woven",
    description: "Denim, twill and canvas, cut and sewn to your pattern.",
    items: ["Denim", "Twill trousers", "Jackets", "Workwear"],
    cta: "Quote a woven style",
    texture: "woven",
    photo: cloudinary("denim-stack"),
  },
] as const

/** Home "Products": the two fabric families as large clickable rows. */
export function ProductsIndex() {
  return (
    <section id="products" aria-labelledby="products-title" className="section-y">
      <div className="container-site">
        <SectionHeading
          id="products-title"
          eyebrow="Products"
          title={
            <>
              Two fabric families.
              <br />
              <Accent>One team.</Accent>
            </>
          }
          intro="Knit is soft and stretchy, like a T-shirt. Woven is firmer and more structured, like denim or a work jacket."
        />

        <ul className="mt-12 border-b-[1.5px] border-ink md:mt-16">
          {families.map((f) => (
            <li key={f.name} className="border-t-[1.5px] border-ink">
              <ProductRow family={f} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/*
 * Layout per breakpoint:
 *   phone  one column: code, name, chips, swatch
 *   md     text on the left, swatch on the right
 *   lg     4 columns as in the mock-up: code | name | chips | swatch
 */
function ProductRow({ family: f }: { family: (typeof families)[number] }) {
  return (
    <Link
      href="#quote"
      className="group grid items-center gap-x-10 gap-y-5 py-8 md:grid-cols-[1fr_220px] md:py-10 lg:grid-cols-[120px_1.2fr_1.3fr_240px] xl:grid-cols-[150px_1.2fr_1.3fr_240px]"
    >
      <p className="label-mono text-soft">{f.code}</p>

      <div>
        <h3 className="text-[56px] leading-[0.95] font-light tracking-[-0.045em] transition-colors duration-200 group-hover:text-teal md:text-[72px] xl:text-[88px]">
          {f.name}
        </h3>
        <p className="mt-2.5 text-[18px] leading-[1.45] text-soft">{f.description}</p>
      </div>

      <div>
        <div className="flex flex-wrap gap-2">
          {f.items.map((item) => (
            <Chip key={item}>{item}</Chip>
          ))}
        </div>
        <p className="mt-5 font-medium whitespace-nowrap text-teal underline-offset-4 group-hover:underline">
          {f.cta} <span aria-hidden="true">→</span>
        </p>
      </div>

      {/* Unsplash stock photo (mood, not ETG products) over the fabric texture, which shows while it loads.
          Decorative: the link text already names the product. */}
      <div
        aria-hidden="true"
        className={cn(
          f.texture,
          "relative h-40 overflow-hidden rounded-small md:col-start-2 md:row-span-3 md:row-start-1 md:h-[200px] lg:col-start-4 lg:row-span-1"
        )}
      >
        <Image
          src={f.photo}
          alt=""
          fill
          sizes="(min-width: 1024px) 240px, (min-width: 768px) 220px, 92vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </div>
    </Link>
  )
}
