"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { cn } from "cn"

type Photo = { src: string; alt: string }

const INTERVAL = 4000 // ms each photo stays before the next slides in
const SWIPE = 40 // px a finger or mouse must travel to count as a swipe

/**
 * Photo carousel for one product range.
 * - Two or more photos slide on their own every 4 s, looping.
 * - It pauses while the pointer is over it, while it has keyboard focus, while it is
 *   off screen or the tab is hidden, and when the pause button is pressed.
 * - Swipe (touch or mouse) or the dots to move by hand.
 * - Reduced-motion users get no automatic sliding and no slide animation.
 * One photo renders still, without controls.
 */
export function RangeCarousel({ photos, label, className }: { photos: Photo[]; label: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false) // pause button
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [visible, setVisible] = useState(false)
  const [reduced, setReduced] = useState(false)
  const swipeStart = useRef<number | null>(null)

  const count = photos.length
  const many = count > 1
  const go = (i: number) => setIndex((i + count) % count)

  // Reduced motion
  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReduced(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  // On screen?
  useEffect(() => {
    const el = ref.current
    if (!el || !many) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 })
    io.observe(el)
    return () => io.disconnect()
  }, [many])

  // Auto-advance
  const running = many && visible && !paused && !hovered && !focused && !reduced
  useEffect(() => {
    if (!running) return
    const t = setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % count)
    }, INTERVAL)
    return () => clearInterval(t)
  }, [running, count, index]) // index: a manual move restarts the full interval

  if (!many) {
    const [p] = photos
    return (
      <div className={cn("relative overflow-hidden", className)}>
        <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1280px) 210px, (min-width: 768px) 170px, 92vw" className="object-cover" />
      </div>
    )
  }

  return (
    <div
      ref={ref}
      role="region"
      aria-roledescription="carousel"
      aria-label={`${label} photos`}
      className={cn("group/carousel relative touch-pan-y overflow-hidden select-none", className)}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setFocused(false)}
      onPointerDown={(e) => (swipeStart.current = e.clientX)}
      onPointerUp={(e) => {
        if (swipeStart.current === null) return
        const dx = e.clientX - swipeStart.current
        swipeStart.current = null
        if (Math.abs(dx) > SWIPE) go(index + (dx < 0 ? 1 : -1))
      }}
      onPointerCancel={() => (swipeStart.current = null)}
    >
      <div
        className="flex h-full transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {photos.map((p, i) => (
          <div
            key={p.src}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            aria-hidden={i !== index}
            className="relative h-full w-full flex-none"
          >
            <Image
              src={p.src}
              alt={p.alt}
              fill
              draggable={false}
              sizes="(min-width: 1280px) 210px, (min-width: 768px) 170px, 92vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      {/* Controls: dots, plus pause / play (moving content needs a way to stop it) */}
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-linear-to-t from-ink/55 to-transparent px-2.5 pt-6 pb-2">
        <div className="flex items-center">
          {photos.map((p, i) => (
            <button
              key={p.src}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show photo ${i + 1} of ${count}`}
              aria-current={i === index ? "true" : undefined}
              className="group/dot flex size-6 items-center justify-center"
            >
              <span
                className={cn(
                  "block h-1.5 rounded-full bg-white transition-all duration-300",
                  i === index ? "w-4" : "w-1.5 opacity-60 group-hover/dot:opacity-100",
                )}
              />
            </button>
          ))}
        </div>
        {!reduced && (
          <button
            type="button"
            onClick={() => setPaused((v) => !v)}
            aria-label={paused ? `Play ${label} photos` : `Pause ${label} photos`}
            className="flex size-6 items-center justify-center text-white opacity-80 hover:opacity-100"
          >
            {paused ? (
              <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3 fill-current">
                <path d="M3 1.5v9l7.5-4.5z" />
              </svg>
            ) : (
              <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3 fill-current">
                <path d="M2.5 1.5h2.5v9H2.5zM7 1.5h2.5v9H7z" />
              </svg>
            )}
          </button>
        )}
      </div>
    </div>
  )
}
