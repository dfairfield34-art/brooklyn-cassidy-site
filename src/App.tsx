import { lazy, Suspense, useEffect, useRef, useState, type FormEvent } from "react"
import { Clapperboard, Image as ImageIcon, Images, Mail, Megaphone, PlaySquare, ShieldCheck, Smartphone, Sparkles, Tag, UserRound, Video } from "lucide-react"
import FormatHub from "@/components/ui/format-hub"
import Elias from "@/components/ui/elias-author-hero"
import { LiquidGlassTabBar } from "@/components/ui/liquid-glass-tab-bar"
import { LiquidButton } from "@/components/ui/liquid-glass-button"
import type { VitraPlan } from "@/components/ui/vitra-glass-pricing"
// Below-the-fold showpieces load in their own files so the first screen paints faster.
const EdgeBlurMarqueeHero = lazy(() => import("@/components/ui/edge-blur-marquee-hero"))
const VitraPricing = lazy(() => import("@/components/ui/vitra-glass-pricing"))
const HaloRingHero = lazy(() => import("@/components/ui/halo-ring-hero"))
import { FORM_ENDPOINT, CONTACT_EMAIL, img, heroProps, workRows, ringCards, ringSky, pricePlans, pillars, steps, rules, plans, categories } from "@/content"

const MEDIA_KIT = `${import.meta.env.BASE_URL}media-kit.pdf`

export default function App() {
  const [plan, setPlan] = useState(plans[0])
  return (
    <>
      <main id="top">
        <Hero />
        <Facts />
        <About />
        <Pillars />
        <WorkMarquee />
        <Formats />
        <Steps />
        <Rates onPick={setPlan} />
        <Inquiry plan={plan} setPlan={setPlan} />
        <Closer />
      </main>
      <Footer />
      <TabNav />
    </>
  )
}

// The hero: Elias editorial layout, filled with Brooklyn's content (see heroProps in content.ts).
// It brings its own navbar, ink splash intro and cut-out portrait.
function Hero() {
  return (
    <>
      <Elias {...heroProps} className="brooklyn-hero" />
    </>
  )
}

// Floating "liquid glass" tab bar. It appears once you scroll past the hero,
// jumps to a section on tap, and highlights the section you are reading.
const TABS = [
  { id: "about", label: "About", icon: <UserRound className="h-[22px] w-[22px]" aria-hidden="true" /> },
  { id: "pillars", label: "Content", icon: <Sparkles className="h-[22px] w-[22px]" aria-hidden="true" /> },
  { id: "work", label: "Work", icon: <Images className="h-[22px] w-[22px]" aria-hidden="true" /> },
  { id: "rates", label: "Rates", icon: <Tag className="h-[22px] w-[22px]" aria-hidden="true" /> },
  { id: "trust", label: "Brand safety", icon: <ShieldCheck className="h-[22px] w-[22px]" aria-hidden="true" /> },
  { id: "inquire", label: "Contact", icon: <Mail className="h-[22px] w-[22px]" aria-hidden="true" /> },
]

function TabNav() {
  const [active, setActive] = useState(TABS[0].id)
  const [show, setShow] = useState(false)
  const jumping = useRef(false)

  useEffect(() => {
    // Show the bar after the first screen
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    // Highlight the section in the middle of the screen
    const io = new IntersectionObserver(
      (entries) => {
        if (jumping.current) return
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) })
      },
      { rootMargin: "-45% 0px -50% 0px" },
    )
    TABS.forEach((t) => { const el = document.getElementById(t.id); if (el) io.observe(el) })
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect() }
  }, [])

  const go = (id: string) => {
    if (id === "trust") { window.location.href = "/brand-safety"; return }
    setActive(id)
    jumping.current = true
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
    window.setTimeout(() => { jumping.current = false }, 900)
  }

  return (
    <nav
      aria-label="Sections"
      className={`fixed inset-x-0 bottom-3 z-40 flex justify-center px-3 transition-all duration-500 ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-24 opacity-0"}`}
    >
      <LiquidGlassTabBar items={TABS} value={active} onChange={go} className="max-w-[520px]" />
    </nav>
  )
}

function Facts() {
  const facts = [["~5 days", "Brief to finished files"], ["$0", "Shipping or samples"], ["From $500", "Pilot Pack, all in"], ["100%", "Labeled AI, brand-safe"]]
  return (
    <section className="border-y border-ink/10 bg-sand">
      <ul className="mx-auto max-w-6xl px-4 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 md:divide-x md:divide-ink/10">
        {facts.map(([big, small]) => (
          <li key={big} className="md:px-6 first:md:pl-0"><p className="font-display text-3xl font-medium tracking-tight">{big}</p><p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/70">{small}</p></li>
        ))}
      </ul>
    </section>
  )
}

function About() {
  const traits = [["Voice", "Warm, playful, upbeat"], ["Look", "Sun-kissed coastal, real-life light"], ["Palette", "White, denim, sand, navy, soft pink"], ["Made by", "Two Valley Studio"]]
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-20 md:py-32 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
      <img src={img("about")} alt="Brooklyn Cassidy smiling on a blue cottage porch in a white tee" className="w-full aspect-[4/5] object-cover rounded-[2rem] shadow-[0_40px_80px_-40px_rgba(19,34,44,0.45)]" loading="lazy" width={900} height={1125} />
      <div>
        <p className="eyebrow">01 / Meet Brooklyn</p>
        <h2 className="section-title mt-4 !text-4xl md:!text-5xl">The friend who already got coffee and is texting you to come walk the beach.</h2>
        <p className="mt-5 text-lg">Brooklyn is 27, lives in Malibu and runs the coast path for fun, not PRs. Her world is slow mornings, easy beauty, everyday carry and a little country on the weekends.</p>
        <p className="mt-4 text-lg">She is warm, playful and a little goofy. She invites people in instead of lecturing them, which is exactly the energy brands want next to their product.</p>
        <dl className="mt-8 grid grid-cols-2 gap-4">
          {traits.map(([k, v]) => (
            <div key={k} className="rounded-2xl bg-white/70 ring-1 ring-ink/5 p-4"><dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/70">{k}</dt><dd className="font-semibold">{v}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function Pillars() {
  return (
    <section id="pillars" className="bg-sand-dark py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-4">
        <p className="eyebrow">02 / Content pillars</p>
        <h2 className="section-title mt-4 max-w-3xl">Five content pillars. Your product drops right in.</h2>
        <p className="mt-5 text-lg text-ink/75 max-w-2xl">Each pillar is a ready-made world for your product, so the content looks native to the feed instead of staged. That is what makes UGC-style ads perform.</p>
        <div role="region" aria-label="Content pillars, swipe for more" tabIndex={0} className="mt-10 -mx-4 px-4 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-5 sm:overflow-visible [scrollbar-width:none]">
          {pillars.map((p) => (
            <article key={p.name} className="w-[78%] shrink-0 snap-center sm:w-auto group rounded-3xl bg-white overflow-hidden flex flex-col ring-1 ring-ink/5 transition duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(19,34,44,0.4)]">
              <div className="overflow-hidden"><img src={img(p.img)} alt={p.alt} className="w-full aspect-[4/5] object-cover transition duration-700 group-hover:scale-[1.04]" loading="lazy" width={900} height={1125} /></div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-xl font-semibold tracking-tight">{p.name}</h3>
                <p className="mt-1">{p.text}</p>
                <p className="mt-auto pt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-ocean">{p.fits}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

// Work: the Halo ring. Brooklyn's concept scenes build into a ring, the camera dives
// inside it and the ring keeps turning (drag to spin). It mounts when you scroll near,
// so the intro plays on arrival. The old marquee version is WorkMarquee below.
// Dec 19: Derek asked for the halo ring as the page closer, so it now sits after the inquiry form.
export function Closer() {
  const holder = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  useEffect(() => {
    const el = holder.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect() } }, { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <section id="closer" ref={holder} className="brooklyn-halo h-[100svh] min-h-[640px] max-h-[1000px] w-full bg-sand pb-24" aria-label="See you soon">
      <h2 className="sr-only">See you soon: Brooklyn's concept work, one last spin</h2>
      {near && (
        <Suspense fallback={null}>
          {/* TV: wrapped so the floating tab bar never covers the headline and stats */}
          <HaloRingHero
            height="100%"
            name="Brooklyn"
            nameSuffix=" Cassidy"
            cards={ringCards}
            sky={ringSky}
            links={[{ label: "Start a Pilot Pack", href: "#inquire" }, { label: "Read the blog", href: "/blog" }]}
            loadingLabel="One last spin"
            headline={[
              [{ text: "Thanks for scrolling all the way down. Your product could be in the " }, { text: "next ring", underline: true }, { text: "." }],
              [{ text: "Start with a $500 " }, { text: "Pilot Pack", underline: true }, { text: ". All scenes are AI-generated concepts, unsponsored." }],
            ]}
            stats={[
              { value: 21, label: "Concept scenes" },
              { value: 5, label: "Content pillars" },
              { value: 100, suffix: "%", label: "Labeled AI" },
            ]}
          />
        </Suspense>
      )}
    </section>
  )
}

// Work section (Edge Blur marquee). Live again since Dec 18; the halo ring version is <Work /> above, kept for swap-back.
export function WorkMarquee() {
  // Dec 22 speed pass: the marquee's script is heavy, so it loads only when the section is near the screen.
  const holder = useRef<HTMLElement>(null)
  const [near, setNear] = useState(false)
  useEffect(() => {
    const el = holder.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect() } }, { rootMargin: "600px 0px" })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <section id="work" ref={holder} className="h-[86svh] min-h-[560px] max-h-[860px] w-full bg-sand">
      {near && <Suspense fallback={<div className="h-full w-full bg-sand" />}>
      <EdgeBlurMarqueeHero
        rowImages={workRows}
        rows={3}
        speed={28}
        cardWidth={196}
        cardHeight={245}
        phoneCardWidth={112}
        phoneCardHeight={140}
        cardGap={18}
        rowGap={18}
        radius={24}
        sharp={55}
        rainbow={45}
        backdropWidth={58}
        backdropHeight={60}
        backdropOpacity={90}
        background="#f5ecdf"
        backdropColor="#f5ecdf"
        contentWidth={620}
      >
        <div className="flex flex-col items-center text-center gap-4 text-ink">
          <p className="inline-flex items-center gap-2 rounded-full bg-ocean px-4 py-1.5 text-sm font-medium text-white">
            <span className="h-2 w-2 rounded-full bg-sunset" /> 03 / Concept work
          </p>
          <h2 className="text-3xl md:text-5xl font-semibold leading-[1.05] text-balance">Product in hand, in the styles brands buy most.</h2>
          <p className="hidden sm:block text-base sm:text-lg text-ink/80 max-w-lg text-pretty">
            Beauty close-ups, coffee routines, car selfies, beach days and country weekends.
            All unsponsored, generic products, no brand affiliation.
          </p>
          <LiquidButton size="xl" className="mt-2 rounded-full text-ink font-semibold" onClick={() => document.getElementById("rates")?.scrollIntoView({ behavior: "smooth" })}>
            See what a Pilot Pack includes
          </LiquidButton>
          <p className="text-sm text-ink/70">All images are AI-generated concept samples, not paid partnerships.</p>
        </div>
      </EdgeBlurMarqueeHero>
      </Suspense>}
    </section>
  )
}

// One shoot, wired out to every format the brand gets (adapted from the parked crypto hero).
const FORMATS = [
  { id: "reels", label: "Instagram Reels", detail: "9:16 video, hook in 2s", icon: <Clapperboard className="h-5 w-5" aria-hidden="true" /> },
  { id: "tiktok", label: "TikTok", detail: "9:16 video, AIGC label on", icon: <Video className="h-5 w-5" aria-hidden="true" /> },
  { id: "shorts", label: "YouTube Shorts", detail: "9:16 video, same edit", icon: <PlaySquare className="h-5 w-5" aria-hidden="true" /> },
  { id: "feed", label: "Feed photos", detail: "4:5 stills, product in hand", icon: <ImageIcon className="h-5 w-5" aria-hidden="true" /> },
  { id: "stories", label: "Stories", detail: "9:16 frames, link-ready", icon: <Smartphone className="h-5 w-5" aria-hidden="true" /> },
  { id: "ads", label: "Your paid ads", detail: "Raw cuts, usage rights add-on", icon: <Megaphone className="h-5 w-5" aria-hidden="true" /> },
]

function Formats() {
  return (
    <section id="formats" className="bg-sand py-20 md:py-28 overflow-hidden">
      <div className="mx-auto max-w-6xl px-4">
        <div className="max-w-3xl">
          <p className="eyebrow">04 / Every format</p>
          <h2 className="section-title mt-4">One shoot. Every place your customers scroll.</h2>
          <p className="mt-5 text-lg text-ink/75">Each Pilot Pack is shot vertical first and cut for every placement, so one brief covers your social feeds and your ads.</p>
        </div>
        <FormatHub className="mt-12 md:mt-6" nodes={FORMATS} hubImage={img("portrait-cutout")} hubAlt="Brooklyn Cassidy, AI-generated portrait" hubLabel="One Brooklyn shoot" />
        <p className="mt-8 text-center text-sm text-ink/70 md:mt-4">Brooklyn's own channels launch on Instagram and TikTok first. Every post is labeled AI.</p>
      </div>
    </section>
  )
}

function Steps() {
  return (
    <section className="bg-ocean text-white py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-4">
        <p className="eyebrow !text-white/70">05 / How it works</p>
        <h2 className="section-title mt-4">From product to posted in about a week.</h2>
        <ol className="mt-10 grid md:grid-cols-4 gap-4">
          {steps.map(([t, d], i) => (
            <li key={t} className="rounded-3xl bg-white/[0.07] ring-1 ring-white/10 p-6 backdrop-blur-sm">
              <span className="font-mono text-sm text-sky">0{i + 1}</span>
              <h3 className="mt-6 text-xl font-semibold tracking-tight">{t}</h3>
              <p className="mt-2 text-white/80">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

// Rates: Vitra glass cards over a sunset surf photo. The card button pre-fills the inquiry form.
// The section mounts when you scroll near it, so the intro plays when you arrive.
function Rates({ onPick }: { onPick: (p: string) => void }) {
  const holder = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  useEffect(() => {
    const el = holder.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect() } }, { rootMargin: "0px 0px -25% 0px" })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const pick = (plan: VitraPlan) => {
    onPick(pricePlans.find((p) => p.id === plan.id)?.formPlan ?? plans[3])
    window.setTimeout(() => document.getElementById("inquire")?.scrollIntoView({ behavior: "smooth" }), 500)
  }
  return (
    <section id="rates" className="bg-ink">
      <div className="bg-sand">
        <div className="mx-auto max-w-6xl px-4 pt-20 md:pt-28 pb-14 text-center">
          <p className="eyebrow">06 / Rates</p>
          <h2 className="section-title mt-3 mx-auto max-w-3xl">Start with one Pilot Pack. Scale when it works.</h2>
          <p className="mt-5 text-lg text-ink/75 max-w-2xl mx-auto text-pretty">Launch pricing. You get content you can post or run as ads, made in about a week, labeled right, for less than one traditional creator shoot.</p>
        </div>
      </div>
      <div ref={holder} className="min-h-[100svh]">
        {near && (
          <Suspense fallback={null}>
          <VitraPricing
            plans={pricePlans}
            image={img("rates-backdrop")}
            currency="$"
            decimals={0}
            showBilling={false}
            popularLabel="Start here"
            ctaLabel="Choose this"
            tilt={9}
            onSelect={pick}
          />
          </Suspense>
        )}
      </div>
      <div className="bg-sand">
        <div className="mx-auto max-w-6xl px-4 py-14 grid md:grid-cols-[1fr_auto] gap-8 items-center">
          <div>
            <h3 className="font-display text-xl font-semibold">Popular add-ons</h3>
            <ul className="mt-3 grid sm:grid-cols-3 gap-x-8 gap-y-2 text-ink/80">
              <li>Paid-ads usage: +30% (30 days) to +100% (12 months)</li>
              <li>Whitelisting or Spark Ads: +30% per month</li>
              <li>Extra hook $50 · Rush 48 hours +35%</li>
            </ul>
            <p className="mt-5 text-sm text-ink/70">Pilot Packs under $600 are paid upfront. Larger projects: 50% to start, 50% on delivery. Usage starts on delivery.</p>
          </div>
          <LiquidButton size="xl" className="rounded-full text-ink font-semibold" onClick={() => window.open(MEDIA_KIT, "_blank", "noopener")}>
            Download media kit
          </LiquidButton>
        </div>
      </div>
    </section>
  )
}

// Brand safety lives on its own page (/brand-safety) since Dec 19, to keep the home page shorter.
export function Trust() {
  return (
    <section id="trust" className="bg-sand-dark py-16 md:py-28">
      <div className="mx-auto max-w-6xl px-4 grid md:grid-cols-2 gap-12">
        <div className="md:sticky md:top-24 self-start">
          <p className="eyebrow">Brand safety</p>
          <h1 className="section-title mt-4">Brand-safe by design. Labeled every time.</h1>
          <p className="mt-5 text-lg text-ink/75">AI content only works if audiences trust it. Brooklyn follows platform AI-label rules and US "synthetic performer" ad disclosure laws on every post, so your brand never has to explain itself.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="/#inquire" className="btn-primary">Start a Pilot Pack</a>
            <a href="/blog/why-every-post-is-labeled-ai" className="inline-flex items-center rounded-full px-5 py-3 ring-1 ring-ink/20 hover:ring-ink/50">Why every post says AI</a>
          </div>
        </div>
        <ul className="grid gap-3">
          {rules.map(([t, d]) => (
            <li key={t} className="rounded-2xl bg-white/80 ring-1 ring-ink/5 p-6">
              <h2 className="font-semibold text-lg tracking-tight">{t}</h2>
              <p className="mt-1 text-ink/80">{d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

type Status = { text: string; tone: "info" | "ok" | "error" } | null

function Inquiry({ plan, setPlan }: { plan: string; setPlan: (p: string) => void }) {
  const [status, setStatus] = useState<Status>(null)
  const tones = { info: "text-ocean", ok: "text-green-700", error: "text-red-700" }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>
    if (data.company_fax) return // spam bot filled the hidden field
    if (!form.checkValidity()) {
      setStatus({ text: "Please fill in your name, work email and brand, and tick the AI box.", tone: "error" })
      form.reportValidity()
      return
    }
    delete data.company_fax
    data.source = "brooklyncassidy-website"
    // Fields GoHighLevel maps straight onto a contact
    const [first, ...rest] = (data.name || "").trim().split(/\s+/)
    data.first_name = first || ""
    data.last_name = rest.join(" ")
    data.company_name = data.brand || ""
    data.tags = "brooklyn-inquiry"
    if (!FORM_ENDPOINT && CONTACT_EMAIL) {
      // No CRM hook yet: hand the inquiry to the visitor's email app, pre-filled.
      const body = Object.entries(data).filter(([k]) => !["source", "first_name", "last_name", "company_name", "tags"].includes(k)).map(([k, v]) => `${k}: ${v}`).join("\n")
      const subject = `Brooklyn Cassidy inquiry: ${data.brand || data.name || "new brand"}`
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      setStatus({ text: `Your email app should open with this filled in. If it doesn't, write to ${CONTACT_EMAIL}.`, tone: "ok" })
      return
    }
    if (!FORM_ENDPOINT) {
      setStatus({ text: "Preview mode: the form isn't connected yet, so nothing was sent.", tone: "info" })
      return
    }
    try {
      setStatus({ text: "Sending...", tone: "info" })
      const res = await fetch(FORM_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) })
      if (!res.ok) throw new Error(String(res.status))
      form.reset()
      setStatus({ text: "Thanks! We'll reply within 2 business days.", tone: "ok" })
    } catch {
      setStatus({ text: `Something went wrong on our side. Please email ${CONTACT_EMAIL} and we'll pick it up.`, tone: "error" })
    }
  }

  return (
    <section id="inquire" className="bg-ocean-deep text-white py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-4 grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] gap-10">
        <div>
          <p className="eyebrow !text-white/70">07 / Contact</p>
          <h2 className="section-title mt-4">Get concepts for your product in 2 business days.</h2>
          <p className="mt-5 text-lg text-white/85">Tell us what you sell. We reply with 2 to 3 scene ideas and a fixed quote. No call needed, no commitment.</p>
          <a href={MEDIA_KIT} className="btn-ghost mt-8" target="_blank" rel="noopener">Download media kit (PDF)</a>
          <p className="mt-8 text-sm text-white/70">Brooklyn's Instagram and TikTok launch soon. Early brands get their bonus posts in her first weeks.</p>
        </div>
        <form onSubmit={submit} noValidate className="rounded-[2rem] bg-white text-ink p-6 md:p-10 grid sm:grid-cols-2 gap-5 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.6)]">
          <div><label className="label" htmlFor="f-name">Your name</label><input className="field" id="f-name" name="name" autoComplete="name" required /></div>
          <div><label className="label" htmlFor="f-email">Work email</label><input className="field" id="f-email" name="email" type="email" autoComplete="email" required /></div>
          <div><label className="label" htmlFor="f-brand">Brand</label><input className="field" id="f-brand" name="brand" autoComplete="organization" required /></div>
          <div><label className="label" htmlFor="f-site">Website</label><input className="field" id="f-site" name="website" type="url" placeholder="https://" /></div>
          <div><label className="label" htmlFor="f-plan">Interested in</label>
            <select className="field" id="f-plan" name="plan" value={plan} onChange={(e) => setPlan(e.target.value)}>
              {plans.map((p) => <option key={p}>{p}</option>)}
            </select></div>
          <div><label className="label" htmlFor="f-category">Product category</label>
            <select className="field" id="f-category" name="category">
              {categories.map((c) => <option key={c}>{c}</option>)}
            </select></div>
          <div className="sm:col-span-2"><label className="label" htmlFor="f-msg">What do you want to make?</label>
            <textarea className="field min-h-28" id="f-msg" name="message" rows={4} placeholder="Product, timing, where the content will run" /></div>
          <label className="sm:col-span-2 flex gap-3 items-start text-sm">
            <input id="f-ok" name="ai_ack" type="checkbox" className="mt-1 h-5 w-5 accent-[#ff6b57]" required />
            I understand Brooklyn is an AI creator and every post is labeled AI-generated (and #ad when paid).
          </label>
          <input type="text" name="company_fax" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button type="submit" className="btn-primary sm:col-span-2">Send inquiry</button>
          <p className={`sm:col-span-2 text-sm ${status ? tones[status.tone] : ""}`} role="status" aria-live="polite">{status?.text}</p>
        </form>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="bg-ink text-white/75 text-sm">
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-8 flex flex-col md:flex-row gap-6 justify-between">
        <div className="space-y-2 max-w-xl">
          <p>Brooklyn Cassidy is a fictional AI creator. She is not a real person and does not personally use, taste or test products.</p>
          <p>Created and managed by Two Valley Studio. All images © 2026 Two Valley Studio. Please don't copy or reuse them without written permission.</p>
        </div>
        <div className="shrink-0 space-y-2 md:text-right">
          <p><a href={"mailto:" + CONTACT_EMAIL} className="underline underline-offset-4 hover:text-white">{CONTACT_EMAIL}</a></p>
          <p><a href="/blog" className="underline underline-offset-4 hover:text-white mr-4">Blog</a><a href="/brand-safety" className="underline underline-offset-4 hover:text-white mr-4">Brand safety</a>© 2026 Two Valley Studio · A Fairfield Kr8tive LLC brand</p>
        </div>
      </div>
      {/* Family of sites (Derek, Dec 23, 2026: connect all his sites) + standing credit on every site. */}
      <div className="mx-auto max-w-6xl px-4 pb-28 space-y-2 text-xs text-white/60">
        <p>
          Created in Fairfield Kr8tive Lab · A <a href="https://fairfieldmedia.online/ai-influencers" target="_blank" rel="noopener" className="underline underline-offset-4 hover:text-white">Fairfield Media influencer</a>
          {" "}· Also from Derek M Fairfield: <a href="https://fairfieldmedia.online" target="_blank" rel="noopener" className="underline underline-offset-4 hover:text-white">Fairfield Media</a>
          {" "}· <a href="https://relentlessfaith.app" target="_blank" rel="noopener" className="underline underline-offset-4 hover:text-white">Relentless Faith</a>
        </p>
        <p>Designed and Managed by <a href="https://twovalleyintelligence.com" target="_blank" rel="noopener" className="underline underline-offset-4 hover:text-white">Two Valley Intelligence</a></p>
      </div>
    </footer>
  )
}
