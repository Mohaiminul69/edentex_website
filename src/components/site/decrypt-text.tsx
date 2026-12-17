"use client"

import { useCallback, useEffect, useRef } from "react"
import { useInView, useReducedMotion } from "motion/react"

const CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+"
const TICK_MS = 33 // how often scrambling letters change: 30 a second, never below 24
const TICKS_PER_LETTER = 7 // how long each letter scrambles before it settles

const randomChar = () => CHARSET[Math.floor(Math.random() * CHARSET.length)]

/**
 * "Decrypts" a short word such as "AQL" or "CTG": when it scrolls into view, its
 * letters scramble through random characters (in mint) and settle on the real
 * text one by one from the left. Hovering plays it again.
 * The letters are drawn by CSS; the page text holds only the real word, once, so
 * search engines and screen readers never get the scramble. Nothing moves for reduced-motion users.
 */
export function DecryptText({ value, delay = 0 }: { value: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const letters = useRef<(HTMLSpanElement | null)[]>([])
  const running = useRef<{ timer?: ReturnType<typeof setTimeout>; interval?: ReturnType<typeof setInterval> }>({})
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" })
  const reduced = useReducedMotion()
  const chars = [...value]

  const stop = useCallback(() => {
    clearTimeout(running.current.timer)
    clearInterval(running.current.interval)
    running.current = {}
    letters.current.forEach((el, i) => {
      if (!el) return
      el.dataset.show = chars[i]
      delete el.dataset.scrambling
    })
    // chars comes from value
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])

  const play = useCallback(
    (wait: number) => {
      if (reduced || running.current.timer || running.current.interval) return
      running.current.timer = setTimeout(() => {
        let tick = 0
        running.current.interval = setInterval(() => {
          tick++
          const settled = Math.floor(tick / TICKS_PER_LETTER)
          letters.current.forEach((el, i) => {
            if (!el || chars[i] === " ") return
            if (i < settled) {
              el.dataset.show = chars[i]
              delete el.dataset.scrambling
            } else {
              el.dataset.show = randomChar()
              el.dataset.scrambling = ""
            }
          })
          if (settled >= chars.length) stop()
        }, TICK_MS)
      }, wait * 1000)
    },
    // chars comes from value
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [reduced, value, stop],
  )

  useEffect(() => {
    if (inView) play(delay)
  }, [inView, delay, play])

  useEffect(() => stop, [stop])

  return (
    <>
      <span ref={ref} aria-hidden="true" onMouseEnter={() => play(0)}>
        {chars.map((c, i) => (
          <span
            key={i}
            ref={(el) => void (letters.current[i] = el)}
            data-show={c}
            className="transition-colors duration-150 before:content-[attr(data-show)] data-scrambling:text-mint"
          />
        ))}
      </span>
      <span className="sr-only">{value}</span>
    </>
  )
}
