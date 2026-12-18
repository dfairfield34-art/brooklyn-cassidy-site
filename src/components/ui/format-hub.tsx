import { useEffect, useId, useState, type ReactNode } from "react"
import { cn } from "@/lib/utils"

/*
  Format hub: one shoot in the middle, wired out to every format a brand gets.
  The circuit-trace idea is adapted from flash-crypto-hero.tsx (parked in
  /component-library). All crypto content, badges, stats and referral links were removed.
*/

export type HubNode = {
  id: string
  label: string
  detail: string
  icon: ReactNode
}

type Props = {
  /** Exactly 6 nodes: the first 3 go on the left (top to bottom), the last 3 on the right. */
  nodes: HubNode[]
  /** Image shown in the hub (a transparent cut-out works best). */
  hubImage: string
  hubAlt: string
  hubLabel?: string
  className?: string
}

// Geometry in a 1000 x 520 viewBox. The hub is a 120 x 120 squircle centred on (500, 260).
const LEFT = [
  { end: [250, 120], path: "M 250 120 L 330 120 L 390 200 L 420 200 L 440 222" },
  { end: [220, 260], path: "M 220 260 L 300 260 L 325 290 L 380 290 L 405 260 L 440 260" },
  { end: [250, 400], path: "M 250 400 L 330 400 L 390 320 L 420 320 L 440 298" },
]
const mirror = (p: string) => p.replace(/(\d+) (\d+)/g, (_, x, y) => `${1000 - Number(x)} ${y}`)
const TRACES = [
  ...LEFT,
  ...LEFT.map((t) => ({ end: [1000 - t.end[0], t.end[1]], path: mirror(t.path) })),
]
const SPEEDS = [2.8, 3.2, 3.0, 2.7, 3.4, 3.1]
const DELAYS = [0, 0.5, 1.0, 0.2, 0.8, 1.4]

function useReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const set = () => setReduced(mq.matches)
    set()
    mq.addEventListener("change", set)
    return () => mq.removeEventListener("change", set)
  }, [])
  return reduced
}

function NodeChip({ node, active, onEnter, onLeave, side }: { node: HubNode; active: boolean; onEnter: () => void; onLeave: () => void; side: "left" | "right" | "grid" }) {
  return (
    <div
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className={cn(
        "group flex items-center gap-3 rounded-2xl bg-white/85 p-3 pr-4 ring-1 ring-ink/10 backdrop-blur-sm transition duration-300",
        "shadow-[0_18px_40px_-28px_rgba(19,34,44,0.45)]",
        active && "ring-sunset/60 -translate-y-0.5 shadow-[0_24px_50px_-26px_rgba(255,107,87,0.55)]",
        side === "right" && "flex-row-reverse text-right",
      )}
    >
      <span className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ocean text-white transition-colors duration-300", active && "bg-sunset")}>
        {node.icon}
      </span>
      <span className="min-w-0">
        <span className="block font-semibold leading-tight">{node.label}</span>
        <span className="block text-[13px] leading-snug text-ink/70">{node.detail}</span>
      </span>
    </div>
  )
}

export default function FormatHub({ nodes, hubImage, hubAlt, hubLabel = "One shoot", className }: Props) {
  const glow = useId().replace(/:/g, "")
  const reduced = useReducedMotion()
  const [active, setActive] = useState<string | null>(null)
  const six = nodes.slice(0, 6)

  return (
    <div className={cn("relative", className)}>
      {/* Desktop and tablet: wired diagram */}
      <div className="relative mx-auto hidden aspect-[1000/520] w-full max-w-5xl md:block">
        <svg viewBox="0 0 1000 520" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <filter id={glow} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="b" />
              <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          {TRACES.map((t, i) => {
            const id = six[i]?.id
            const on = active === id
            const dur = `${on ? 1.6 : SPEEDS[i]}s`
            return (
              <g key={i}>
                <path d={t.path} fill="none" stroke="#e8d9c3" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                <path d={t.path} fill="none" stroke={on ? "#ff6b57" : "rgba(23,80,107,0.35)"} strokeWidth={on ? 2.25 : 1.5} strokeLinecap="round" strokeLinejoin="round" style={{ transition: "stroke 200ms" }} />
                {!reduced && (
                  <>
                    <path d={t.path} fill="none" stroke={on ? "#ff6b57" : "#17506b"} strokeOpacity={on ? 1 : 0.7} strokeWidth={on ? 3 : 2} strokeDasharray="40 290" strokeLinecap="round" filter={`url(#${glow})`}>
                      <animate attributeName="stroke-dashoffset" values="0;330" dur={dur} begin={`${DELAYS[i]}s`} repeatCount="indefinite" />
                    </path>
                    <circle r={on ? 4 : 3} fill={on ? "#ff6b57" : "#ffffff"} stroke="#17506b" strokeOpacity="0.4" filter={`url(#${glow})`}>
                      <animateMotion path={t.path} dur={dur} begin={`${DELAYS[i]}s`} repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear" />
                    </circle>
                  </>
                )}
                <circle cx={t.end[0]} cy={t.end[1]} r="4.5" fill="#f5ecdf" stroke={on ? "#ff6b57" : "#17506b"} strokeWidth="1.5" />
              </g>
            )
          })}
        </svg>

        {/* Hub */}
        <figure className="absolute left-1/2 top-1/2 w-[13%] -translate-x-1/2 -translate-y-1/2">
          <div className="absolute -inset-6 rounded-full bg-sunset/20 blur-2xl" aria-hidden="true" />
          <div className="relative aspect-square overflow-hidden rounded-[30%] bg-gradient-to-b from-sky to-[#f7d9c4] ring-4 ring-white shadow-[0_30px_60px_-30px_rgba(13,50,71,0.6)]">
            <img src={hubImage} alt={hubAlt} className="absolute inset-x-0 bottom-0 h-[115%] w-full object-cover object-top" loading="lazy" />
          </div>
          <figcaption className="absolute left-1/2 top-full mt-3 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-white">
            {hubLabel}
          </figcaption>
        </figure>

        {/* Nodes, pinned to the trace ends */}
        <ul className="contents">
          {six.map((n, i) => {
            const [x, y] = TRACES[i].end
            const left = i < 3
            return (
              <li
                key={n.id}
                className="absolute w-[24%] -translate-y-1/2"
                style={left ? { right: `${100 - x / 10 + 1.2}%`, top: `${(y / 520) * 100}%` } : { left: `${x / 10 + 1.2}%`, top: `${(y / 520) * 100}%` }}
              >
                <NodeChip node={n} side={left ? "left" : "right"} active={active === n.id} onEnter={() => setActive(n.id)} onLeave={() => setActive(null)} />
              </li>
            )
          })}
        </ul>
      </div>

      {/* Phones: hub on top, formats in a grid */}
      <div className="md:hidden">
        <div className="mx-auto w-36">
          <div className="relative aspect-square overflow-hidden rounded-[30%] bg-gradient-to-b from-sky to-[#f7d9c4] ring-4 ring-white shadow-[0_30px_60px_-30px_rgba(13,50,71,0.6)]">
            <img src={hubImage} alt={hubAlt} className="absolute inset-x-0 bottom-0 h-[115%] w-full object-cover object-top" loading="lazy" />
          </div>
          <p className="mx-auto mt-3 w-max rounded-full bg-ink px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-white">{hubLabel}</p>
        </div>
        <div className="mx-auto h-8 w-px bg-ocean/30" aria-hidden="true" />
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {six.map((n) => (
            <li key={n.id}><NodeChip node={n} side="grid" active={active === n.id} onEnter={() => setActive(n.id)} onLeave={() => setActive(null)} /></li>
          ))}
        </ul>
      </div>
    </div>
  )
}
