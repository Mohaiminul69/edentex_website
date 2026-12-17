import { PhotoSlot } from "@/components/site/photo-slot"
import { Accent, SectionHeading } from "@/components/site/section-heading"
import { cloudinary } from "@/lib/photos"

const featured = [
  {
    code: "A · Featured",
    title: "T-shirts and polos",
    body: "The core of our range. 100% cotton jersey at 140 GSM for T-shirts, and 180–200 GSM for polos, for men, women and kids.",
    photo: "White T-shirt photo",
    src: cloudinary("tshirts-hangers"),
    alt: "Six short-sleeve T-shirts with button necks, from white to black, on wooden hangers",
    // Square photo in a 4:3 frame: keep the hangers and the hems in view
    position: "50% 57%",
  },
  {
    code: "B · Featured",
    title: "Denim and twill",
    body: "Denim trousers and shorts in 98% cotton / 2% elastane, and twill trousers in 100% cotton. Sizes XS to XXXL.",
    photo: "Denim fabric photo",
    src: cloudinary("denim-jeans-wall"),
    alt: "Rows of folded denim jeans stacked high",
  },
  {
    code: "C · Featured",
    title: "Workwear",
    body: "Twill and canvas jackets, bib pants and polyester micro fleece jackets, made for daily wear.",
    photo: "Workwear photo",
    // Uploaded already cropped to 4:3, from the collar down
    src: cloudinary("workwear-jacket-brown"),
    alt: "A worker in a brown and beige work jacket with chest pockets",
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
                // Same frame as the Home product photos: the edge shows even on a white background
                className="border border-line bg-grey"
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
