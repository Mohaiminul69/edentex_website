"use client"

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react"
import {
  LazyMotion,
  MotionConfig,
  animate,
  domMax,
  m,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
  type AnimationPlaybackControls,
} from "motion/react"
import { cn } from "cn"

// Dragging is for mouse and trackpad only: on touch screens a draggable card this
// size would swallow the swipe that scrolls the page.
const FINE_POINTER = "(hover: hover) and (pointer: fine)"
function subscribe(onChange: () => void) {
  const mq = window.matchMedia(FINE_POINTER)
  mq.addEventListener("change", onChange)
  return () => mq.removeEventListener("change", onChange)
}
const useFinePointer = () =>
  useSyncExternalStore(subscribe, () => window.matchMedia(FINE_POINTER).matches, () => false)

type Point = { x: number; y: number }

/*
 * Geometry, all in px.
 * - The thread is drawn in its own SVG box; it starts at THREAD_START (fixed) and ends
 *   in the tag's punched hole.
 * - `offset` is the tag box's top-left corner in the thread's SVG coordinates.
 * - `hole` is the hole's centre in the tag box (including the tag's -4° tilt).
 * The defaults are the desktop (lg) layout, so the server-rendered thread is already
 * right there; the real values are measured after load and on resize.
 */
const THREAD_START: Point = { x: 8, y: 0 }
type Geometry = { offset: Point; hole: Point }
const DESKTOP: Geometry = { offset: { x: -160, y: 98 }, hole: { x: 166.5, y: 32.5 } }

// The thread's two curve handles, relative to the line from start to end
// (`along` it and `across` it), so it keeps the same gentle S-curve at any angle.
const HANDLES = [
  { along: 0.435, across: 0.1105 },
  { along: 0.5597, across: -0.2224 },
] as const

/**
 * Path from the fixed start to `end`. Pulled past `restLength` the curve straightens;
 * `bend` bows it sideways (used so the thread trails behind as the tag swings).
 */
function threadPath(end: Point, restLength: number, bend = 0) {
  const s = THREAD_START
  const dx = end.x - s.x
  const dy = end.y - s.y
  const slack = 1 - Math.min(1, Math.max(0, (Math.hypot(dx, dy) - restLength) / 120))
  const [c1, c2] = HANDLES.map(({ along, across }) => {
    const a = across * slack + bend
    return { x: s.x + along * dx - a * dy, y: s.y + along * dy + a * dx }
  })
  const r = (n: number) => n.toFixed(1)
  return `M${s.x} ${s.y} C ${r(c1.x)} ${r(c1.y)}, ${r(c2.x)} ${r(c2.y)}, ${r(end.x)} ${r(end.y)}`
}

const holeInThread = (g: Geometry): Point => ({ x: g.offset.x + g.hole.x, y: g.offset.y + g.hole.y })
const restLengthOf = (g: Geometry) => {
  const h = holeInThread(g)
  return Math.hypot(h.x - THREAD_START.x, h.y - THREAD_START.y)
}

/**
 * Hole centre in the tag box, from layout sizes (unaffected by any animation).
 * Null while the tag is hidden (display: none has no offsetParent).
 */
function measureHole(holeEl: HTMLElement): Point | null {
  const tag = holeEl.offsetParent as HTMLElement | null
  if (!tag) return null
  const w = tag.offsetWidth
  const h = tag.offsetHeight
  const rot = parseFloat(getComputedStyle(tag).rotate) || 0
  const a = (rot * Math.PI) / 180
  const vx = holeEl.offsetLeft + holeEl.offsetWidth / 2 - w / 2
  const vy = holeEl.offsetTop + holeEl.offsetHeight / 2 - h / 2
  return {
    x: tag.offsetLeft + w / 2 + vx * Math.cos(a) - vy * Math.sin(a),
    y: tag.offsetTop + h / 2 + vx * Math.sin(a) + vy * Math.cos(a),
  }
}

/**
 * Hangs the hero spec tag from a dashed thread through its punched hole.
 * - Tag and thread swing gently all the time, pivoting on the thread's top end,
 *   so it reads as something you can pull.
 * - Mouse users can drag the tag: the thread stretches with it and the tag leans as
 *   it moves; on release it springs back to its spot.
 * All motion is off for reduced-motion users. The tag itself stays server-rendered
 * HTML, passed in as children.
 */
export function SwingTag({
  children,
  className,
  threadClassName,
}: {
  children: ReactNode
  /** Positions the tag (relative to the hero art box) */
  className?: string
  /** Positions the thread's SVG box (relative to the hero art box) */
  threadClassName?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const canDrag = useFinePointer()
  const reduced = useReducedMotion()
  const inView = useInView(ref)

  // Drag offset from the resting spot
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  // Swing (degrees) around the thread's top end, and how fast it is moving
  const wave = useMotionValue(0)
  const waveSpeed = useVelocity(wave)

  // Lean while dragged: the tag lags behind the direction it is moved, pivoting on the hole
  const lean = useSpring(useTransform(useVelocity(x), [-1500, 0, 1500], [-12, 0, 12], { clamp: true }), {
    stiffness: 220,
    damping: 18,
  })

  const [geo, setGeo] = useState<Geometry>(DESKTOP)
  const geoRef = useRef(geo)

  useEffect(() => {
    const root = ref.current
    const path = pathRef.current
    const svg = path?.ownerSVGElement
    const holeEl = root?.querySelector<HTMLElement>("[data-tag-hole]")
    const box = root?.offsetParent
    if (!root || !path || !svg || !holeEl || !box) return

    const draw = () => {
      const g = geoRef.current
      const h = holeInThread(g)
      const t = (wave.get() * Math.PI) / 180
      const rx = h.x - THREAD_START.x
      const ry = h.y - THREAD_START.y
      const end = {
        x: THREAD_START.x + x.get() + rx * Math.cos(t) - ry * Math.sin(t),
        y: THREAD_START.y + y.get() + rx * Math.sin(t) + ry * Math.cos(t),
      }
      // Trail behind the swing a little: bow against the direction of travel
      path.setAttribute("d", threadPath(end, restLengthOf(g), -waveSpeed.get() * 0.012))
    }

    const measure = () => {
      // Next keeps a page you navigate away from mounted but hidden (display: none);
      // nothing has a layout then, so keep the last geometry until it is shown again.
      const hole = root.offsetParent ? measureHole(holeEl) : null
      if (!hole) return
      const b = box.getBoundingClientRect()
      const s = svg.getBoundingClientRect()
      const next: Geometry = {
        offset: { x: root.offsetLeft - (s.left - b.left), y: root.offsetTop - (s.top - b.top) },
        hole,
      }
      geoRef.current = next
      setGeo(next)
      draw()
    }

    const ro = new ResizeObserver(measure)
    ro.observe(root)
    ro.observe(box)
    const unsubscribe = [x, y, wave, waveSpeed].map((v) => v.on("change", draw))
    return () => {
      ro.disconnect()
      unsubscribe.forEach((off) => off())
    }
  }, [x, y, wave, waveSpeed])

  // A constant, gentle swing while the tag is on screen; paused while it is being dragged
  const swinging = useRef<AnimationPlaybackControls | null>(null)
  useEffect(() => {
    if (reduced || !inView) return
    const controls = animate(wave, [0, 2.4, 0, -2.4, 0], { duration: 3.6, ease: "easeInOut", repeat: Infinity })
    swinging.current = controls
    return () => {
      controls.stop()
      swinging.current = null
      wave.set(0)
    }
  }, [reduced, inView, wave])

  const pivot = { x: THREAD_START.x - geo.offset.x, y: THREAD_START.y - geo.offset.y }
  const hole = `${geo.hole.x}px ${geo.hole.y}px`

  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user">
        <m.div
          ref={ref}
          className={cn(canDrag && "cursor-grab touch-none select-none active:cursor-grabbing", className)}
          // Scale (while held) around the hole, so the thread stays tied on
          style={{ x, y, transformOrigin: hole }}
          drag={canDrag}
          dragSnapToOrigin
          dragTransition={{ bounceStiffness: 260, bounceDamping: 14 }}
          whileDrag={{ scale: 1.03, zIndex: 20 }}
          onDragStart={() => swinging.current?.pause()}
          onDragEnd={() => swinging.current?.play()}
        >
          <m.div style={{ rotate: wave, transformOrigin: `${pivot.x}px ${pivot.y}px` }}>
            <m.div style={{ rotate: lean, transformOrigin: hole }}>{children}</m.div>
          </m.div>
        </m.div>

        {/* The thread: above the tag (z-20 while dragged) so it visibly runs into the hole,
            but below the sticky header (z-30) */}
        <svg
          aria-hidden="true"
          className={cn("pointer-events-none z-[25] overflow-visible", threadClassName)}
          width="130"
          height="120"
          viewBox="0 0 130 120"
        >
          <path
            ref={pathRef}
            d={threadPath(holeInThread(DESKTOP), restLengthOf(DESKTOP))}
            fill="none"
            stroke="var(--teal)"
            strokeWidth="2.5"
            strokeDasharray="7 6"
            strokeLinecap="round"
          />
        </svg>
      </MotionConfig>
    </LazyMotion>
  )
}
