// Sample ads page: /ads. Four silent video ads made from Brooklyn's approved photos.
// To add one: put name.mp4 and name.webp (first-look picture) in public/ads, then add it to CAMPAIGNS.
import { useRef, useState } from "react"
import { Play } from "lucide-react"
import { Footer } from "@/App"
import { AiNote, BlogHeader, useMeta } from "@/Blog"

type Ad = { file: string; hook: string; angle: string }

const CAMPAIGNS: { title: string; about: string; ads: Ad[] }[] = [
  {
    title: "Lip oil",
    about: "One ad, two openings. Everything after the first 3 seconds is the same, so the test tells you which opening works.",
    ads: [
      { file: "lip-oil-hook-a", hook: "Okay, can we talk about this pink?", angle: "Opens like a friend talking" },
      { file: "lip-oil-hook-b", hook: "3 things to check before you buy a lip oil", angle: "Opens with a useful list" },
    ],
  },
  {
    title: "Cold brew",
    about: "Same idea for a kitchen product. The steps are the ad, and the last screen is where your product and link go.",
    ads: [
      { file: "cold-brew-hook-a", hook: "Skip the drive-thru line.", angle: "Opens with a problem" },
      { file: "cold-brew-hook-b", hook: "Iced coffee at home in two steps", angle: "Opens with a how-to" },
    ],
  },
]

function AdCard({ ad, label }: { ad: Ad; label: string }) {
  const video = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)
  const src = `${import.meta.env.BASE_URL}ads/${ad.file}`
  return (
    <figure className="min-w-0">
      <div className="relative overflow-hidden rounded-3xl bg-ink aspect-[9/16]">
        <video
          ref={video}
          src={`${src}.mp4`}
          poster={`${src}.webp`}
          preload="none"
          muted
          playsInline
          controls={started}
          aria-label={`Silent sample ad. Opening line: ${ad.hook}`}
          className="h-full w-full object-cover"
          onPlay={(e) => {
            setStarted(true)
            // Only one ad plays at a time.
            document.querySelectorAll("video").forEach((v) => { if (v !== e.currentTarget) v.pause() })
          }}
        />
        {!started && (
          <button
            type="button"
            onClick={() => video.current?.play()}
            aria-label={`Play sample ad: ${ad.hook}`}
            className="absolute inset-0 grid place-items-center cursor-pointer focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-sunset"
          >
            <span className="grid h-14 w-14 md:h-16 md:w-16 place-items-center rounded-full bg-white text-ink shadow-lg">
              <Play className="h-6 w-6 translate-x-0.5 fill-current" aria-hidden="true" />
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-4">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink/70">{label}</p>
        <p className="mt-2 font-display text-lg md:text-xl font-medium leading-snug text-pretty">“{ad.hook}”</p>
        <p className="mt-1 text-sm text-ink/75">{ad.angle}</p>
      </figcaption>
    </figure>
  )
}

export function AdsPage() {
  useMeta("Sample video ads · Brooklyn Cassidy, AI creator", "Watch 4 sample video ads with Brooklyn Cassidy, a labeled AI creator. 2 videos with 4 opening hooks, the same set a $500 Pilot Pack includes.")
  return (
    <>
      <BlogHeader />
      <main id="top" className="bg-sand">
        <section className="mx-auto max-w-6xl px-4 pt-16 pb-14 md:pt-24">
          <p className="eyebrow">Sample ads</p>
          <h1 className="section-title mt-4 max-w-3xl">2 videos, 4 opening hooks. Press play.</h1>
          <p className="mt-6 max-w-2xl text-lg text-ink/80">
            This is the video set a $500 Pilot Pack includes, with your product in place of ours. You approve the concepts before anything is made.
          </p>
          <a href="/#inquire" className="btn-primary mt-8">Ask about a Pilot Pack</a>
        </section>

        {CAMPAIGNS.map((c, i) => (
          <section key={c.title} className="mx-auto max-w-6xl px-4 py-12 border-t border-ink/10 grid gap-8 md:grid-cols-[1fr_1.6fr] md:gap-12">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-medium tracking-[-0.02em]">Video {i + 1}: {c.title}</h2>
              <p className="mt-4 max-w-md text-ink/80">{c.about}</p>
            </div>
            <div className="grid grid-cols-2 gap-4 md:gap-6">
              {c.ads.map((ad, n) => <AdCard key={ad.file} ad={ad} label={`Hook ${n + 1}`} />)}
            </div>
          </section>
        ))}

        <section className="mx-auto max-w-6xl px-4 pt-8 pb-24 grid gap-4 md:grid-cols-2">
          <p className="rounded-2xl bg-white/70 border border-ink/10 px-4 py-3 text-sm text-ink/80">
            The products are made up and no brand paid for these. They are silent, and made by animating AI-generated photos in the edit.
          </p>
          <AiNote />
        </section>
      </main>
      <Footer />
    </>
  )
}
