/** Product ranges shown on /products, with the filter categories. Copy is from the approved mock-up. */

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
    items: "Short and long pyjama sets, vests, camisoles",
    fabrics: ["Pyjama sets: 100% cotton, 140 GSM", "Vests, camisoles and cami sets: cotton, 140–160 GSM"],
  },
  {
    category: "Knit",
    name: "Multipacks & schoolwear",
    items: "Back-to-school packs",
    fabrics: ["2- and 3-packs of vests, T-shirts and polos", "100% cotton, 140–180 GSM"],
  },
  {
    category: "Knit",
    name: "Print apparel",
    items: "Graphic T-shirts in custom artwork",
    fabrics: ["Men’s T-shirts: 100% cotton, 160 GSM", "Photo print and flock print"],
  },
  {
    category: "Woven",
    name: "Denim & twill trousers",
    items: "Denim trousers and shorts, twill trousers",
    fabrics: ["Denim: 98% cotton / 2% elastane, 390–410 GSM", "Twill: 100% cotton, 260–275 GSM"],
    note: "Sizes XS – XXXL",
  },
  {
    category: "Workwear",
    name: "Workwear jackets & layers",
    items: "Jackets, bib pants, fleece jackets",
    fabrics: [
      "Twill jackets and bib pants: 100% cotton, 260–275 GSM",
      "Canvas jacket: 100% cotton, 425 GSM",
      "Fleece jackets: polyester micro fleece, 300 GSM",
    ],
    note: "Sizes XS – XXXL",
  },
]
