"use client"

import { useEffect, useRef } from "react"
import { animate, useInView, useReducedMotion } from "motion/react"

// Numbers inside a stat, e.g. "1,500", "5" and "7" in "5–7", "1" and "1.2" in "1–1.2M"
const NUMBER = /\d[\d,]*(?:\.\d+)?/g

type Part = { text: string } | { target: number; decimals: number; grouped: boolean; text: string }

function parse(value: string): Part[] {
  const parts: Part[] = []
  let last = 0
  for (const match of value.matchAll(NUMBER)) {
    const text = match[0]
    if (match.index > last) parts.push({ text: value.slice(last, match.index) })
    parts.push({
      text,
      target: parseFloat(text.replace(/,/g, "")),
      decimals: text.split(".")[1]?.length ?? 0,
      grouped: text.includes(","),
    })
    last = match.index + text.length
  }
  if (last < value.length) parts.push({ text: value.slice(last) })
  return parts
}

const format = (n: number, decimals: number, grouped: boolean) =>
  n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals, useGrouping: grouped })

/**
 * Counts the numbers in a stat up from 0 the first time it scrolls into view
 * ("1,500", "5–7", "1–1.2M"…); text such as "AQL" is left as it is.
 * Screen readers get the real value only. With reduced motion the final value is
 * shown straight away (by CSS, so there is no flash before the script loads).
 */
export function CountUp({ value, delay = 0, duration = 1.6 }: { value: string; delay?: number; duration?: number }) {
  const parts = parse(value)
  const ref = useRef<HTMLSpanElement>(null)
  const numberRefs = useRef<(HTMLSpanElement | null)[]>([])
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" })
  const reduced = useReducedMotion()

  useEffect(() => {
    if (!inView) return
    const nums = parts.flatMap((p, i) => ("target" in p ? [{ ...p, el: numberRefs.current[i] }] : []))
    const show = (progress: number) =>
      nums.forEach(({ el, target, decimals, grouped, text }) => {
        if (el) el.dataset.show = progress >= 1 ? text : format(target * progress, decimals, grouped)
      })
    if (reduced) return show(1)
    const controls = animate(0, 1, { duration, delay, ease: "easeOut", onUpdate: show, onComplete: () => show(1) })
    return () => controls.stop()
    // parts is derived from value; re-run only when the trigger or value changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduced, value, delay, duration])

  // Nothing to count: plain text
  if (!parts.some((p) => "target" in p)) return <>{value}</>

  return (
    <>
      {/* The moving digits are drawn by CSS, so the page text holds only the real value below */}
      <span ref={ref} aria-hidden="true" className="tabular-nums motion-reduce:hidden">
        {parts.map((p, i) =>
          "target" in p ? (
            <span
              key={i}
              ref={(el) => void (numberRefs.current[i] = el)}
              data-show={format(0, p.decimals, p.grouped)}
              className="before:content-[attr(data-show)]"
            />
          ) : (
            <span key={i} data-show={p.text} className="before:content-[attr(data-show)]" />
          ),
        )}
      </span>
      <span className="sr-only motion-reduce:not-sr-only">{value}</span>
    </>
  )
}
