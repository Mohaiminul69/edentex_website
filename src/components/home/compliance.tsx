import Image from "next/image"

const certificates = [
  { src: "/certificates/bsci.png", alt: "BSCI", width: 379, height: 148 },
  { src: "/certificates/oeko-tex-standard-100.png", alt: "OEKO-TEX Standard 100", width: 328, height: 208 },
  { src: "/certificates/sedex.png", alt: "Sedex", width: 244, height: 235 },
  { src: "/certificates/accord.png", alt: "Accord", width: 371, height: 188 },
] as const

/** Home "Partner factory compliance": short statement + certificate logo strip. */
export function Compliance() {
  return (
    <section aria-labelledby="compliance-title" className="pb-[72px] md:pb-[120px]">
      <div className="container-site">
        <div className="grid items-center gap-10 border-t-[1.5px] border-ink pt-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="label-mono text-teal">Partner factory compliance</p>
            <h2
              id="compliance-title"
              className="mt-[18px] text-[32px] leading-[1.05] text-balance font-light tracking-[-0.035em] md:text-[42px]"
            >
              Factories that hold the audits your buyers ask for.
            </h2>
            <p className="mt-3.5 text-[16px] text-soft">
              Certificates belong to our partner factories. EdenTex Group is a member of BGBA.
            </p>
          </div>

          {/* 1px gaps over a line-coloured background draw the dividers at any column count */}
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-4">
            {certificates.map((c) => (
              <li key={c.alt} className="flex h-[150px] items-center justify-center bg-white p-[22px]">
                <Image
                  src={c.src}
                  alt={c.alt}
                  width={c.width}
                  height={c.height}
                  sizes="160px"
                  className="h-auto max-h-20 w-auto max-w-full"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
