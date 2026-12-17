import { PhotoSlot } from "@/components/site/photo-slot"
import { Accent, SectionHeading } from "@/components/site/section-heading"
import { cloudinary } from "@/lib/photos"

const featured = [
  {
    code: "A · Featured",
    title: "T-shirts and polos",
    body: "The core of our range. 100% cotton jersey at 140 GSM for T-shirts, and 180–200 GSM for polos, for men, women and kids.",
    photo: "White T-shirt photo",
    src: cloudinary("tshirts-folded"),
    alt: "Folded T-shirts stacked on shelves in neutral colours",
  },
  {
    code: "B · Featured",
    title: "Denim and twill",
    body: "Denim trousers and shorts in 98% cotton / 2% elastane, and twill trousers in 100% cotton. Sizes XS to XXXL.",
    photo: "Denim fabric photo",
    src: cloudinary("denim-stack"),
    alt: "A stack of folded denim jeans",
  },
  {
    code: "C · Featured",
    title: "Workwear",
    body: "Twill and canvas jackets, bib pants and polyester micro fleece jackets, made for daily wear.",
    photo: "Workwear photo",
    src: cloudinary("workwear-coverall"),
    alt: "A person in a dark blue cotton coverall with rolled cuffs",
    // Portrait photo in a 4:3 frame: keep the collar, chest pocket and cuffs in view
    position: "50% 20%",
  },
] as const

/** Products: "What we make most." Three featured ranges with photo frames. */
export function Featured() {
  return (
    <section aria-labelledby="featured-title" className="section-y">
      <div className="container-site">
        <SectionHeading
          id="featured-title"
          eyebrow="Featured"
          title={
            <>
              What we make <Accent>most.</Accent>
            </>
          }
          intro="Drop your own product photos into the frames below."
        />

        <ul className="mt-12 grid gap-x-6 gap-y-12 md:mt-16 md:grid-cols-3">
          {featured.map((f) => (
            <li key={f.title} className="flex flex-col gap-[22px]">
              <PhotoSlot
                label={f.photo}
                src={"src" in f ? f.src : undefined}
                alt={"alt" in f ? f.alt : undefined}
                position={"position" in f ? f.position : undefined}
                ratio="4 / 3"
                sizes="(min-width: 1024px) 384px, (min-width: 768px) 33vw, 100vw"
              />
              <div>
                <p className="label-mono text-teal">{f.code}</p>
                <h3 className="mt-2.5 text-[30px] leading-[1.15] font-light tracking-[-0.03em] md:text-[26px] lg:text-[34px]">
                  {f.title}
                </h3>
                <p className="mt-2 text-[17px] leading-normal text-soft">{f.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
