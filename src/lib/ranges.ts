/** Product ranges shown on /products, with the filter categories. Copy is from the approved mock-up. */

import { cloudinary } from "@/lib/photos"

export const rangeCategories = ["Knit", "Woven", "Workwear"] as const
export type RangeCategory = (typeof rangeCategories)[number]

export type ProductRange = {
  category: RangeCategory
  name: string
  items: string
  fabrics: string[]
  /** Extra line under MOQ · Lead time, e.g. size range */
  note?: string
  /**
   * Photos for the range's carousel, in order (src from cloudinary("<public id>")).
   * One photo shows still; two or more swipe automatically. With none, the fabric texture shows.
   */
  photos?: { src: string; alt: string }[]
}

/** MOQ and lead time are the same for every range today. */
export const rangeTerms = "1,500 pcs · 90 days"

export const productRanges: ProductRange[] = [
  {
    category: "Knit",
    name: "Menswear",
    // From the EdenTex catalogue (page 04, styles ET-A05 to ET-A08)
    photos: [
      { src: cloudinary("menswear-tshirt"), alt: "Grey men’s T-shirt with a navy 01 crest print" },
      { src: cloudinary("menswear-polo"), alt: "Navy men’s polo shirt with red tipping and a 68 chest badge" },
      { src: cloudinary("menswear-joggers"), alt: "Grey men’s joggers with a drawcord and a mountain bear print" },
      { src: cloudinary("menswear-bermuda"), alt: "Grey men’s Bermuda shorts with a black drawcord and a wave print" },
    ],
    items: "T-shirts, polo shirts, joggers, Bermuda shorts",
    fabrics: [
      "T-shirts: 100% cotton, 140 GSM",
      "Polos: 100% cotton, 180 or 200 GSM",
      "Joggers and Bermuda shorts: loop knit 200 GSM or jersey 160 GSM",
    ],
  },
  {
    category: "Knit",
    name: "Womenswear",
    // From the EdenTex catalogue (page 03, styles ET-A01 to ET-A04)
    photos: [
      { src: cloudinary("womenswear-tshirt"), alt: "Grey women’s T-shirt with a pink rose Paris print" },
      { src: cloudinary("womenswear-polo"), alt: "Navy women’s polo shirt with pink tipping and a crown motif" },
      { src: cloudinary("womenswear-joggers"), alt: "Grey women’s joggers with a drawcord and cuffed ankles" },
      { src: cloudinary("womenswear-jeggings"), alt: "Light-wash blue women’s jeggings" },
    ],
    items: "T-shirts, polo shirts, joggers, jeggings",
    fabrics: [
      "T-shirts: 100% cotton, 140 GSM",
      "Polos: 100% cotton, 180 or 200 GSM",
      "Joggers: loop knit 200 GSM or jersey 160 GSM",
      "Jeggings: stretch knit, 160 GSM",
    ],
  },
  {
    category: "Knit",
    name: "Girls’ & boys’ wear",
    // From the EdenTex catalogue (pages 05–06, styles ET-A09 to ET-A18)
    photos: [
      { src: cloudinary("kidswear-girls-tshirt"), alt: "Pink girls’ T-shirt with a Time the Summer print" },
      { src: cloudinary("kidswear-boys-tshirt"), alt: "Black boys’ T-shirt with a Living to Skate print" },
      { src: cloudinary("kidswear-girls-polo"), alt: "Lilac girls’ polo shirt with a pink placket" },
      { src: cloudinary("kidswear-boys-polo"), alt: "Royal blue boys’ polo shirt with a lion badge" },
      { src: cloudinary("kidswear-girls-joggers"), alt: "Pink girls’ joggers with an Athletic Team print down the leg" },
      { src: cloudinary("kidswear-boys-bermuda"), alt: "Grey boys’ Bermuda shorts with an 86 print" },
    ],
    items: "T-shirts, polos, joggers, shorts, jeggings, hoodies, boxers",
    fabrics: [
      "T-shirts: 100% cotton, 140 GSM",
      "Polos: 100% cotton, 180 or 200 GSM",
      "Joggers and shorts: loop knit or jersey",
      "Single jersey 160 GSM, brushed fleece hoodies 280 GSM",
    ],
    note: "Sizes 3/4 to 15/16 years",
  },
  {
    category: "Knit",
    name: "Children’s sleepwear & essentials",
    // From the EdenTex catalogue (pages 07–08, styles ET-A11 to ET-A31)
    photos: [
      { src: cloudinary("sleepwear-girls-short-pyjama"), alt: "Girls’ short pyjama set: grey Dream T-shirt and striped shorts" },
      { src: cloudinary("sleepwear-boys-long-pyjama"), alt: "Four boys’ long pyjama sets with animal print T-shirts" },
      { src: cloudinary("sleepwear-girls-long-pyjama"), alt: "Four girls’ long pyjama sets in pink and purple prints" },
      { src: cloudinary("essentials-girls-cami-set"), alt: "Girls’ cami sets: camisoles with matching briefs" },
      { src: cloudinary("essentials-boys-vest-set"), alt: "Boys’ vest sets: orange and navy vests with printed boxer shorts" },
    ],
    items: "Short and long pyjama sets, vests, camisoles",
    fabrics: ["Pyjama sets: 100% cotton, 140 GSM", "Vests, camisoles and cami sets: cotton, 140–160 GSM"],
  },
  {
    category: "Knit",
    name: "Multipacks & schoolwear",
    // From the EdenTex catalogue (pages 09–10, styles ET-A23 to ET-A29)
    photos: [
      { src: cloudinary("multipack-boys-3pack-vests"), alt: "Boys’ 3-pack of white vests in retail packaging" },
      { src: cloudinary("multipack-girls-3pack-vests"), alt: "Girls’ 3-pack of white vests in retail packaging" },
      { src: cloudinary("multipack-2pack-tshirts"), alt: "2-pack of white T-shirts in retail packaging" },
      { src: cloudinary("multipack-2pack-polos"), alt: "2-pack of white polo shirts in retail packaging" },
      { src: cloudinary("multipack-boys-2pack-vests"), alt: "Boys’ vests in navy, blue, white and a blue print" },
    ],
    items: "Back-to-school packs",
    fabrics: ["2- and 3-packs of vests, T-shirts and polos", "100% cotton, 140–180 GSM"],
  },
  {
    category: "Knit",
    name: "Print apparel",
    // From the EdenTex catalogue (page 11, style ET-A32)
    photos: [
      { src: cloudinary("print-black-sunset-tshirt"), alt: "Black men’s T-shirt with a palm tree sunset print" },
      { src: cloudinary("print-white-graphic-tshirt"), alt: "White men’s T-shirt with a black ink forest graphic" },
      { src: cloudinary("print-light-blue-photo-tshirt"), alt: "Light blue men’s T-shirt with a sunset photo print" },
      { src: cloudinary("print-burgundy-photo-tshirt"), alt: "Burgundy men’s T-shirt with a misty forest photo print" },
      { src: cloudinary("print-grey-number-tshirt"), alt: "Grey men’s T-shirt with a 09 New York flock print" },
      { src: cloudinary("print-black-photo-tshirt"), alt: "Black men’s T-shirt with a dark landscape photo print" },
    ],
    items: "Graphic T-shirts in custom artwork",
    fabrics: ["Men’s T-shirts: 100% cotton, 160 GSM", "Photo print and flock print"],
  },
  {
    category: "Woven",
    name: "Denim & twill trousers",
    // From the EdenTex catalogue (page 12, styles ET-S01 to ET-S04)
    photos: [
      { src: cloudinary("denim-long-trousers"), alt: "Dark denim work trousers with cargo pockets and knee reinforcement" },
      { src: cloudinary("denim-shorts"), alt: "Dark denim work shorts with cargo pockets" },
      { src: cloudinary("twill-trousers-blue"), alt: "Blue and black twill work trousers with knee panels" },
      { src: cloudinary("twill-trousers-grey"), alt: "Grey and black twill work trousers with holster pockets" },
    ],
    items: "Denim trousers and shorts, twill trousers",
    fabrics: ["Denim: 98% cotton / 2% elastane, 390–410 GSM", "Twill: 100% cotton, 260–275 GSM"],
    note: "Sizes XS – XXXL",
  },
  {
    category: "Workwear",
    name: "Workwear jackets & layers",
    // From the EdenTex catalogue (pages 13–14, styles ET-S05 to ET-S10)
    photos: [
      { src: cloudinary("workwear-twill-jacket-blue"), alt: "Blue and black twill work jacket with red zip pockets" },
      { src: cloudinary("workwear-twill-jacket-grey"), alt: "Grey twill work jacket with chest pockets" },
      { src: cloudinary("workwear-canvas-jacket"), alt: "Black canvas work jacket with reflective trim and a green zip" },
      { src: cloudinary("workwear-bib-pants"), alt: "Grey and black twill bib pants with braces" },
      { src: cloudinary("workwear-fleece-green"), alt: "Dark green micro fleece jacket" },
      { src: cloudinary("workwear-fleece-olive"), alt: "Olive and black micro fleece jacket" },
    ],
    items: "Jackets, bib pants, fleece jackets",
    fabrics: [
      "Twill jackets and bib pants: 100% cotton, 260–275 GSM",
      "Canvas jacket: 100% cotton, 425 GSM",
      "Fleece jackets: polyester micro fleece, 300 GSM",
    ],
    note: "Sizes XS – XXXL",
  },
]
