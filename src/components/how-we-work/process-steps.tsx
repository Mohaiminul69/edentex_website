import { cn } from "cn"

import { PhotoSlot } from "@/components/site/photo-slot"
import { Accent, SectionHeading } from "@/components/site/section-heading"
import { cloudinary } from "@/lib/photos"

const steps = [
  {
    photo: "Swatches and sketches photo",
    src: cloudinary("step-sketches"),
    alt: "Fabric swatches and clothing design sketches on a table",
    title: "You send an inquiry",
    body: "Send a sketch, reference photo or tech pack with your quantity and timeline. We reply with questions and an initial quote.",
  },
  {
    photo: "Textile looms photo",
    src: cloudinary("step-textile-loom"),
    alt: "Close-up of the gears of an industrial weaving loom",
    title: "We match the right factory",
    body: "We choose the partner factory best suited to your product and quantity. You do not need to search or compare factories yourself.",
  },
  {
    photo: "Fabric samples photo",
    src: cloudinary("step-sampling-studio"),
    alt: "Sample room with sewing machines, mannequins and sketches",
    title: "Sampling",
    body: "Free samples, 2 pcs per style, ready in 5–7 working days. We pay the courier. You approve a sample before production starts.",
    highlight: true,
  },
  {
    photo: "Sewing line photo",
    src: cloudinary("step-sewing-line"),
    alt: "Workers sewing garments on a production line in Bangladesh",
    title: "Production follow-up",
    body: "Our team follows your order in Bangladesh and keeps you updated by email and WhatsApp. Video calls are available on request.",
  },
  {
    photo: "Fabric inspection photo",
    src: cloudinary("step-fabric-inspection"),
    alt: "A worker inspecting fabric in a Bangladesh garment factory",
    title: "Quality control",
    body: "We inspect goods against an agreed AQL standard (1.5 / 2.5). If an inspection fails, we re-inspect.",
  },
  {
    photo: "Container port photo",
    src: cloudinary("step-port-night"),
    alt: "Chattogram Port, Bangladesh, at night",
    title: "Shipping",
    body: "Packing, documents and booking from Chattogram port, by sea or by air. You can also use your own forwarder.",
    dark: true,
  },
] as const

/** How we work "Our process": six photo cards; step 03 (free sampling) is teal, step 06 is black. */
export function ProcessSteps() {
  return (
    <section aria-labelledby="process-title" className="section-y">
      <div className="container-site">
        <SectionHeading
          id="process-title"
          eyebrow="Our process"
          title={
            <>
              Six steps from inquiry <Accent>to shipment.</Accent>
            </>
          }
          intro="About 90 days from approved sample to shipment, followed by our team in Bangladesh at every step."
        />

        <ol className="mt-12 grid gap-5 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((s, i) => {
            const hl = "highlight" in s
            const dark = "dark" in s
            return (
              <li
                key={s.title}
                className={cn(
                  "flex flex-col gap-[22px] rounded-card border px-4 pt-4 pb-6 md:pb-7",
                  // A step without a photo sits its text at the bottom, level with its neighbours' text
                  !("src" in s) && "justify-end",
                  hl ? "border-teal bg-teal text-white" : dark ? "border-deep bg-deep text-white" : "border-line bg-white",
                )}
              >
                {"src" in s && (
                  <PhotoSlot
                    label={s.photo}
                    src={s.src}
                    alt={s.alt}
                    ratio="16 / 10"
                    sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
                  />
                )}
                <div className="px-2 md:px-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[56px] leading-none font-light tracking-[-0.04em]">
                      {String(i + 1).padStart(2, "0")}
                    </span>{" "}
                    {/* Decorative badge, drawn by CSS: the text below already says "Free samples" */}
                    {hl && (
                      <span
                        aria-hidden="true"
                        className="label-mono rounded-full border border-white px-3 py-1.5 before:content-['Free']"
                      />
                    )}
                  </div>
                  <h3 className="mt-3.5 text-[26px] font-normal tracking-[-0.02em]">{s.title}</h3>{" "}
                  <p className={cn("mt-2 text-[16px] leading-[1.5]", hl ? "text-white" : dark ? "text-on-dark" : "text-soft")}>
                    {s.body}
                  </p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
