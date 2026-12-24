// Blog pages: /blog (list) and /blog/<slug> (one post). Posts live in src/posts.ts.
import { useEffect } from "react"
import { Footer, Trust } from "@/App"
import { posts, getPost, type Post } from "@/posts"

const nice = (d: string) =>
  new Date(d + "T12:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })

export function useMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute("content", description)
    const url = "https://brooklyncassidy.online" + window.location.pathname.replace(/\/+$/, "")
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", url)
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", url)
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", title)
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", description)
  }, [title, description])
}

export function BlogHeader() {
  return (
    <header className="border-b border-ink/10 bg-sand">
      <nav aria-label="Main" className="mx-auto max-w-6xl px-4 h-20 flex items-center justify-between gap-4">
        <a href="/" className="font-display font-black uppercase tracking-[-0.045em] text-ink text-xl md:text-2xl">Brooklyn Cassidy</a>
        <div className="flex items-center gap-5 md:gap-8 text-sm uppercase tracking-[0.12em]">
          <a href="/ads" className="hover:text-sunset">Ads</a>
          <a href="/blog" className="hidden sm:inline hover:text-sunset">Blog</a>
          <a href="/brand-safety" className="hidden md:inline hover:text-sunset">Brand safety</a>
          <a href="/#rates" className="hidden sm:inline hover:text-sunset">Rates</a>
          <a href="/#inquire" className="btn-primary !py-2 !px-4 !text-sm normal-case tracking-normal">Work with Brooklyn</a>
        </div>
      </nav>
    </header>
  )
}

export function AiNote() {
  return (
    <p className="rounded-2xl bg-white/70 border border-ink/10 px-4 py-3 text-sm text-ink/80">
      Brooklyn Cassidy is a fictional AI creator by Two Valley Studio. Every image of her is AI-generated, and she never claims to use, taste or test products.
    </p>
  )
}

function Card({ post }: { post: Post }) {
  return (
    <li>
      <a href={`/blog/${post.slug}`} className="group block rounded-[2rem] overflow-hidden bg-white shadow-[0_30px_80px_-50px_rgba(19,34,44,0.5)] h-full">
        <img src={post.cover} alt={post.coverAlt} className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none" loading="lazy" />
        <div className="p-6">
          <p className="eyebrow">{post.tag} · {nice(post.date)}</p>
          <h2 className="mt-3 font-display text-2xl font-medium leading-tight tracking-[-0.02em] group-hover:text-ocean">{post.title}</h2>
          <p className="mt-3 text-ink/75">{post.description}</p>
        </div>
      </a>
    </li>
  )
}

export function BlogIndex() {
  useMeta("Blog · Brooklyn Cassidy, AI creator", "Notes for brands from Brooklyn Cassidy's studio: pilot packs, AI labeling and UGC formats that fit lifestyle brands.")
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date))
  return (
    <>
      <BlogHeader />
      <main id="top" className="bg-sand min-h-screen">
        <section className="mx-auto max-w-6xl px-4 pt-16 pb-24 md:pt-24">
          <p className="eyebrow">Blog</p>
          <h1 className="section-title mt-4 max-w-3xl">Notes for brands, from the studio.</h1>
          <div className="mt-6 max-w-2xl"><AiNote /></div>
          <ul className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {sorted.map((p) => <Card key={p.slug} post={p} />)}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  )
}

export function BlogPost({ slug }: { slug: string }) {
  const post = getPost(slug)
  useMeta(post ? `${post.title} · Brooklyn Cassidy` : "Post not found · Brooklyn Cassidy", post?.description ?? "")
  if (!post) {
    return (
      <>
        <BlogHeader />
        <main id="top" className="bg-sand min-h-[70vh] mx-auto max-w-3xl px-4 py-24">
          <h1 className="section-title">That post isn't here.</h1>
          <a href="/blog" className="mt-8 inline-block underline underline-offset-4">Back to the blog</a>
        </main>
        <Footer />
      </>
    )
  }
  const others = posts.filter((p) => p.slug !== post.slug).slice(0, 2)
  return (
    <>
      <BlogHeader />
      <main id="top" className="bg-sand">
        <article className="mx-auto max-w-3xl px-4 pt-14 pb-16 md:pt-20">
          <a href="/blog" className="block w-fit text-sm uppercase tracking-[0.12em] text-ink/70 hover:text-sunset">← All posts</a>
          <p className="eyebrow mt-8">{post.tag} · {nice(post.date)}</p>
          <h1 className="section-title mt-4">{post.title}</h1>
          <p className="mt-5 text-xl text-ink/80">{post.description}</p>
          <p className="mt-6 text-sm text-ink/70">By Brooklyn Cassidy · {readTime(post)} min read · Written in her voice by the Two Valley Studio team</p>
          <img src={post.cover} alt={post.coverAlt} className="mt-10 w-full rounded-[2rem] aspect-[16/10] object-cover" />
          <div className="mt-10 space-y-6 text-lg leading-relaxed text-ink/90">
            {post.body.map((b, i) => {
              if ("h2" in b) return <h2 key={i} className="pt-4 font-display text-3xl font-medium tracking-[-0.02em] text-ink">{b.h2}</h2>
              if ("quote" in b) return <blockquote key={i} className="border-l-4 border-sunset pl-6 font-display text-2xl leading-snug text-ink">{b.quote}</blockquote>
              if ("list" in b) return <ul key={i} className="list-disc pl-6 space-y-2 marker:text-sunset">{b.list.map((li) => <li key={li}>{li}</li>)}</ul>
              if ("image" in b) return <img key={i} src={b.image} alt={b.alt} loading="lazy" className="w-full rounded-[1.5rem] aspect-[4/3] object-cover" />
              return <p key={i}>{b.p}</p>
            })}
          </div>
          <div className="mt-12"><AiNote /></div>
          <div className="mt-10 rounded-[2rem] bg-ocean-deep text-white p-8 md:p-10">
            <h2 className="font-display text-3xl font-medium tracking-[-0.02em]">Try Brooklyn with a $500 Pilot Pack.</h2>
            <p className="mt-3 text-white/85">Two videos, a five-photo set and one post. Files in about 5 business days.</p>
            <a href="/#inquire" className="btn-primary mt-6">Start a Pilot Pack</a>
          </div>
        </article>
        {others.length > 0 && (
          <section className="mx-auto max-w-6xl px-4 pb-24">
            <p className="eyebrow">Keep reading</p>
            <ul className="mt-6 grid gap-8 md:grid-cols-2">{others.map((p) => <Card key={p.slug} post={p} />)}</ul>
          </section>
        )}
      </main>
      <Footer />
    </>
  )
}

function readTime(post: Post) {
  const words = post.body.map((b) => ("p" in b ? b.p : "quote" in b ? b.quote : "list" in b ? b.list.join(" ") : "h2" in b ? b.h2 : "")).join(" ").split(/\s+/).length
  return Math.max(1, Math.round(words / 220))
}

export function BrandSafetyPage() {
  useMeta("Brand safety · Brooklyn Cassidy", "How Brooklyn Cassidy keeps brands safe: AI labels on every post, paid-post disclosures, no invented product claims, and human approval before anything posts.")
  return (
    <>
      <BlogHeader />
      <main id="top"><Trust /></main>
      <Footer />
    </>
  )
}
