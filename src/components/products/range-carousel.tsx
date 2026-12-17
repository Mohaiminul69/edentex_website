"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import { cn } from "cn"

import Carousel from "@/components/reactbits/carousel"

type Photo = { src: string; alt: string }

/**
 * Photo carousel for one product range (React Bits Carousel, tilt effect).
 * - Two or more photos turn on their own, looping; hovering or keyboard focus pauses it,
 *   and you can drag or swipe, use the dots, or the arrow keys.
 * - Each row starts a little later than the one above (delay), so they don't all turn together.
 * - Reduced-motion users get no automatic turning.
 * - With no photos yet, the frame holds the range's fabric texture.
 */
export function RangeCarousel({
  photos = [],
  label,
  texture,
  delay = 0,
}: {
  photos?: Photo[]
  label: string
  /** "knit" or "woven" texture class, shown when there are no photos */
  texture: string
  delay?: number
}) {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReduced(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  const items = photos.length
    ? photos.map((p) => (
        <Image
          key={p.src}
          src={p.src}
          alt={p.alt}
          fill
          draggable={false}
          sizes="(min-width: 1280px) 200px, (min-width: 768px) 160px, (min-width: 460px) 400px, calc(100vw - 60px)"
          className="pointer-events-none object-cover"
        />
      ))
    : [<div key="texture" aria-hidden="true" className={cn(texture, "absolute inset-0")} />]

  return (
    <Carousel
      items={items}
      label={`${label} photos`}
      baseWidth="100%"
      aspectRatio={1}
      effect="tilt"
      indicator="dots"
      frame
      arrows={false}
      loop
      autoplay={photos.length > 1 && !reduced}
      autoplayDelay={3500 + delay}
      pauseOnHover
      theme="light"
      peek={0}
      gap={16}
      radius={26}
      draggable
      round={false}
    />
  )
}
