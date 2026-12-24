// ============================================================
// All the page text that repeats lives here. Edit and save.
// ============================================================

// Paste the GoHighLevel inbound webhook URL here once Derek approves it.
// While it's empty, the form runs in "preview mode" and sends nothing.
import type { EliasProps } from "@/components/ui/elias-author-hero"

// Set VITE_FORM_ENDPOINT in Vercel (Settings > Environment Variables) to the GHL inbound webhook URL,
// then redeploy. Nothing to edit in code.
export const FORM_ENDPOINT: string = import.meta.env.VITE_FORM_ENDPOINT ?? ""

// Until FORM_ENDPOINT is set, the form opens the visitor's email app addressed here,
// with everything they typed already filled in. Leave empty to keep preview mode.
export const CONTACT_EMAIL = "hello@brooklyncassidy.online"

// Images live in /public/img. BASE_URL keeps paths working on any host.
export const img = (name: string, ext = "webp") => `${import.meta.env.BASE_URL}img/${name}.${ext}`

// ---------- Hero (Elias layout) ----------
// Every word in the hero is here. Keep the AI line in the description.
export const heroProps: EliasProps = {
  brand: { name: "Brooklyn Cassidy", href: "#top" },
  navLinks: {
    left: [
      { label: "About", href: "#about" },
      { label: "Content", href: "#pillars" },
    ],
    right: [
      { label: "Work", href: "#work" },
      { label: "Rates", href: "#rates" },
    ],
  },
  navCta: { label: "Work with Brooklyn", href: "#inquire" },
  navStatus: { label: "Now booking", detail: "Pilot Packs" },
  name: { first: "Brooklyn", last: "Cassidy" },
  intro: {
    roles: ["AI creator", "Malibu", "UGC"],
    headline: ["Your product,", "in her hands,", "no shoot needed."],
    description:
      "UGC videos and photos from your product shots in about 5 days. A fictional AI creator by Two Valley Studio, always labeled AI. From $500.",
  },
  portrait: {
    src: img("portrait-cutout"),
    width: 900,
    height: 1125,
    alt: "Brooklyn Cassidy, AI-generated, smiling in a white tee with wind-blown blonde waves",
  },
  // The "books" card cycles through the offers. Prices match the rate card.
  books: [
    {
      label: "Start here",
      title: "Pilot Pack, $500",
      coverLines: ["Pilot", "Pack", "$500"],
      topics: ["2 videos", "4 hooks", "5 photos"],
      art: "sunrise",
      colors: { cover: "#f8dccb", type: "#13222c", spine: "#ff6b57" },
      chapter: "What you get",
      chapterTitle: "A low-risk first test",
      text: "2 short videos with 4 hooks to test, a 5-photo set, 30 days of organic usage, and a bonus post on her channels once they launch. You approve the concepts before anything is made.",
    },
    {
      label: "Ongoing",
      title: "Monthly Content Partner, $1,200 a month",
      coverLines: ["Monthly", "partner", "$1,200"],
      topics: ["4 videos", "10 photos", "Priority"],
      art: "days",
      colors: { cover: "#d3e6f1", type: "#13222c", spine: "#9fd6ef" },
      chapter: "What you get",
      chapterTitle: "Content every month",
      text: "Fresh content every month: 4 videos and 10 photos, priority turnaround, rolling 30-day organic usage and 2 posts on her channels once they launch. 3-month minimum.",
    },
    {
      label: "Single pieces",
      title: "Single pieces from $150",
      coverLines: ["Single", "pieces", "from $150"],
      topics: ["Photo set $150", "Video $200", "3-pack $500"],
      art: "path",
      colors: { cover: "#e8d9c3", type: "#13222c", spine: "#17506b" },
      chapter: "What you get",
      chapterTitle: "Just what you need",
      text: "Need one asset fast? A 5-still photo set for $150, one 15 to 30 second UGC video for $200, or a video 3-pack for $500.",
    },
  ],
  bookCard: { href: "#rates", open: "Open", close: "Close and show the next offer", folio: "1" },
  // The self-writing note: real house rules, no invented reviews or results.
  letter: {
    eyebrow: "A note to brands",
    greeting: "Dear brand partner,",
    stamp: "Seal & send",
    postmark: "Malibu",
    seal: "B",
    sealing: "Sealed in Malibu",
    messages: [
      "Every post carries a clear AI label. No guessing.",
      "I will never claim to have tried your product.",
      "You approve the concepts before anything is made.",
      "Start small with one $500 Pilot Pack.",
    ],
    counter: "Note",
  },
  socialLinks: [{ label: "Watch sample ads", href: "/ads" }, { label: "Media kit (PDF)", href: `${import.meta.env.BASE_URL}media-kit.pdf` }],
  motion: { cursor: { readLabel: "Open" } },
}

// ---------- Concept work ring (Work section) ----------
// 12 different scenes, used twice so the copies sit on opposite sides of the ring.
const ringScenes = ["concept-lip-oil", "cliff-denim", "concept-cold-brew", "truck-front", "coast-miles", "robe-rollers", "concept-tumbler", "boots-sand", "porch-coffee", "patio-dinner", "concept-jewelry", "coast-walk", "golden-hour", "truck-hat", "concept-trail", "coast-profile", "in-my-bag", "truck-side", "concept-beach", "about", "beach-to-country"]
export const ringCards = ringScenes.map((n) => img(n)) // 21 unique scenes (Dec 19 adds), no repeats

// Closer ring: 28 scenes from the Dec 14-15 Higgsfield sets, screened for brand safety (no real logos, no thong/sheer shots)
const closerScenes = ["golden-gate", "tumbler-unbox", "ranch-truck", "latte-art", "bigsur-bridge", "car-gloss", "festival-hat", "serum-shelf", "valley-sunrise", "pantry-reset", "cable-car", "trail-bottle", "ranch-fence", "frother-latte", "pool-coverup", "packing-cubes", "waterfall-smile", "porch-mug", "concert-fringe", "yoga-mat", "market-tulips", "gym-sip", "meadow-peaks", "park-picnic", "river-flannel", "night-out", "camp-lantern", "rooftop-lights"]
export const closerCards = closerScenes.map((n) => img(`c-${n}`))
export const ringSky = img("ring-sky") // simple sunset gradient, made for this section

// ---------- Concept work marquee (old Work section, kept so it can be swapped back) ----------
export const workRows = [
  [
    { src: img("concept-lip-oil"), alt: "Beauty close-up: Brooklyn with a pink lip oil" },
    { src: img("robe-rollers"), alt: "Slow morning: Brooklyn in a robe and hair rollers with coffee" },
    { src: img("concept-tumbler"), alt: "Car selfie: Brooklyn with a sage travel tumbler" },
    { src: img("truck-front"), alt: "Country weekend: Brooklyn by a turquoise pickup holding a straw hat" },
    { src: img("concept-trail"), alt: "Trail hydration: Brooklyn with a water bottle" },
    { src: img("cliff-denim"), alt: "Golden hour: Brooklyn in a denim jacket above the Malibu coast" },
    { src: img("concept-jewelry"), alt: "Unboxing: Brooklyn opening a small jewelry case" },
  ],
  [
    { src: img("concept-beach"), alt: "Beach lifestyle: Brooklyn running into the surf" },
    { src: img("patio-dinner"), alt: "Night out: Brooklyn on a string-lit patio" },
    { src: img("in-my-bag"), alt: "Everyday carry: Brooklyn with a tote and yoga mat" },
    { src: img("boots-sand"), alt: "Beach to country: Brooklyn pouring sand out of a cowboy boot" },
    { src: img("porch-coffee"), alt: "Brooklyn with a yellow mug on her porch" },
    { src: img("truck-hat"), alt: "Country weekend: Brooklyn in a white tank with a straw hat" },
    { src: img("beach-to-country"), alt: "Brooklyn in boots at sunset by hay bales" },
  ],
  [
    { src: img("coast-walk"), alt: "Active: Brooklyn walking the coast path in running gear" },
    { src: img("concept-cold-brew"), alt: "Coffee routine: Brooklyn pouring cold brew" },
    { src: img("truck-side"), alt: "Country weekend: Brooklyn laughing by an old pickup" },
    { src: img("coast-miles"), alt: "Brooklyn running the Malibu coast path" },
    { src: img("coast-profile"), alt: "Active: Brooklyn looking out over the ocean after a run" },
    { src: img("golden-hour"), alt: "Brooklyn on the coast at golden hour" },
    { src: img("about"), alt: "Brooklyn smiling, close-up" },
  ],
]

export const pillars = [
  { name: "Coast Miles", img: "coast-miles", alt: "Brooklyn running on the Malibu coast path", text: "Coast runs with one-more-mile energy.", fits: "Activewear, running shoes, hydration" },
  { name: "Porch Coffee", img: "porch-coffee", alt: "Brooklyn holding a yellow mug on her porch", text: "Slow mornings, big mugs, zero plans until 9.", fits: "Coffee, cold brew, drinkware, loungewear" },
  { name: "Golden Hour Glow", img: "golden-hour", alt: "Brooklyn with wind-blown hair at golden hour", text: "Easy beauty in the best light of the day.", fits: "Lip oil, gloss, SPF, hair care, jewelry" },
  { name: "In My Bag", img: "in-my-bag", alt: "Brooklyn with a canvas tote and yoga mat", text: "Everyday carry, product in hand.", fits: "Totes, drinkware, SPF, travel gear" },
  { name: "Beach to Country", img: "beach-to-country", alt: "Brooklyn in boots and denim at sunset by hay bales", text: "Weekly series: beach by day, boots by night.", fits: "Western boots, denim, hospitality, travel" },
]

export const gallery = [
  { img: "concept-lip-oil", alt: "Brooklyn applying a pink lip oil in a bright kitchen", cap: "Beauty close-up" },
  { img: "concept-cold-brew", alt: "Brooklyn pouring cold brew at her kitchen counter", cap: "Coffee routine" },
  { img: "concept-tumbler", alt: "Brooklyn in her car holding a sage travel tumbler", cap: "Car selfie, drinkware" },
  { img: "concept-jewelry", alt: "Brooklyn in pajamas opening a small jewelry case", cap: "Jewelry unboxing scene" },
  { img: "concept-trail", alt: "Brooklyn on a coastal trail holding a water bottle", cap: "Trail hydration" },
  { img: "concept-beach", alt: "Brooklyn running into the surf at golden hour", cap: "Beach lifestyle" },
]

export const steps = [
  ["Send your product", "Product images, approved claims and any do's and don'ts. Nothing to ship, no samples to lose."],
  ["Pick your concepts", "We send 2 to 3 scene ideas with hooks. You choose before anything is made, so nothing is a surprise."],
  ["Get ready-to-run files", "Finals in about 5 business days, cropped for feed, stories and ads, with captions written."],
  ["Run it and scale", "Post it, run it as an ad, or both. Test the hooks, then extend usage or order more of what wins."],
]

export const rules = [
  ["Always labeled AI", "Platform AI label on, plus a plain AI-creator line in every caption."],
  ["Paid means #ad", "#ad first, paid-partnership toggle on, and a synthetic performer line."],
  ["No fake experiences", "Brooklyn never claims to taste, wear-test or get results. No fake reviews."],
  ["Your claims only", "Health, beauty and fitness claims come from you in writing, or they don't run."],
  ["Human approval", "A real producer approves every frame, caption and post time."],
]

export const plans = ["Pilot Pack ($500)", "Monthly Content Partner ($1,200/mo)", "Single pieces", "Not sure yet"]

// ---------- Rates (glass pricing cards) ----------
// "monthly" is the price shown; "yearly" must match it (we do not sell yearly).
// formPlan is what gets pre-selected in the inquiry form.
export const pricePlans = [
  {
    id: "single", name: "Single pieces", monthly: 150, yearly: 150, unit: "+", note: "Per piece, paid upfront", formPlan: plans[2],
    features: ["5-still styled photo set: $150", "UGC video, 15 to 30s: $200", "Video 3-pack: $500", "4:5 and 9:16 crops", "30-day organic usage"],
  },
  {
    id: "pilot", name: "Pilot Pack", monthly: 500, yearly: 500, unit: "", note: "One-time, paid upfront", popular: true, formPlan: plans[0],
    features: ["2 UGC-style videos, 15 to 30s", "4 hooks to A/B test", "5-photo styled set (4:5 and 9:16)", "30-day organic usage, 1 revision round", "Bonus: 1 post + 2 stories once her channels launch"],
  },
  {
    id: "monthly", name: "Monthly Content Partner", monthly: 1200, yearly: 1200, unit: "/mo", note: "3-month minimum", formPlan: plans[1],
    features: ["4 videos and 10 photos every month", "Priority turnaround", "Rolling 30-day organic usage", "Concepts approved before production", "2 posts a month once her channels launch"],
  },
]
export const categories = ["Activewear or running", "Coffee or drinks", "Beauty basics", "Drinkware or travel gear", "Bags or jewelry", "Western or boots", "Other"]
