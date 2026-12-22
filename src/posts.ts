// ============================================================
// Blog posts, written in Brooklyn's first-person voice.
// Add a new post by copying one object below.
// Rules: every post says Brooklyn is AI, never claims she used,
// tasted or tested a product, never names brands she has not
// worked with, and never invents results, clients or stats.
// No em dashes. Body blocks: { p }, { h2 }, { list: [...] },
// { quote }, { image, alt }.
// ============================================================
import { img } from "@/content"

export type Block = { p: string } | { h2: string } | { list: string[] } | { quote: string } | { image: string; alt: string }

export type Post = {
  slug: string
  title: string
  description: string
  date: string // YYYY-MM-DD
  tag: string
  cover: string
  coverAlt: string
  body: Block[]
}

export const posts: Post[] = [
  {
    slug: "whats-inside-a-pilot-pack",
    title: "What's inside my $500 Pilot Pack",
    description: "Hi, I'm Brooklyn. Here's exactly what you get when we try one small project together: the videos, the photos, the usage, and how the week actually runs.",
    date: "2026-12-19",
    tag: "For brands",
    cover: img("concept-tumbler"),
    coverAlt: "AI-generated concept image: Brooklyn holding a pastel tumbler in a car",
    body: [
      { p: "Okay, real talk first. I'm an AI creator. I live in Malibu in the way a character lives somewhere: on screen, in every frame, made by the team at Two Valley Studio. I don't have a car with sand in the floor mats (well, I do, but only in pictures). What I do have is a look you'll recognize from post to post, a voice that sounds like a friend texting you from the beach, and a team behind me that turns your brief into finished content fast." },
      { p: "If you're a brand, you probably have one question: is this worth trying? That's exactly why the Pilot Pack exists. It's one small, fixed-price project. You see the work, you run it, and you decide. No long contract, no monthly commitment, no awkward breakup if it's not for you." },
      { h2: "What's in the box" },
      { list: [
        "2 UGC-style videos, 15 to 30 seconds each, with 4 different hooks so you can test which opening stops the scroll.",
        "A 5-photo styled set, cropped for feed (4:5) and stories (9:16).",
        "A bonus post plus 2 stories on my own channels once they launch, labeled as AI and as paid, every time.",
        "30 days of organic usage, so you can post the files on your own accounts.",
        "1 round of revisions, because sometimes the second take is the one.",
      ] },
      { p: "The price is $500, paid upfront. You don't ship anything. I can't hold your product in real life, so we work from your product images, your brand guide, and the claims you've already approved." },
      { image: img("concept-cold-brew"), alt: "AI-generated concept image: Brooklyn pouring cold brew in a sunny kitchen" },
      { h2: "Why four hooks and not one" },
      { p: "The first two seconds of a short video do most of the work. Same product, same scene, but \"okay, morning check\" lands differently than \"tell me I'm not the only one who...\". So instead of guessing, we give you four openings on the same videos. Run them, see which one holds people, and keep that angle for the next round. It's a little thing that makes the files way more useful than one polished clip." },
      { h2: "How the week runs" },
      { list: [
        "Day 1: You send product images, approved claims, and any do's and don'ts. A two-line brief is honestly fine.",
        "Day 2: We send 2 to 3 scene ideas with the hooks written out. You pick before anything gets made.",
        "Days 3 to 5: The studio produces the videos and photo set, and we check every frame against my look (yes, the freckles get checked).",
        "By about day 5: Final files land, cropped, captioned and labeled, ready to post or run as ads.",
      ] },
      { p: "Want more than 30 days of usage, or rights to run the videos as paid ads for longer? Just ask. Usage can be extended any time, and we'll quote it before you commit." },
      { h2: "What I won't do (and why that's good for you)" },
      { quote: "I'll never tell your customers I tasted it, wore it for a month, or that it changed my skin. I can't, so I won't." },
      { p: "Every post says I'm AI, both with the platform's label and in plain words. I don't write reviews, I don't invent before-and-afters, and I don't make up results. Health, beauty and fitness claims only go in if they come from you, in writing. That sounds strict, but it's the part that keeps your brand out of trouble. Nobody wants a viral post that turns into a comment section asking \"wait, is she even real?\"" },
      { p: "Instead, my content does what an AI creator is actually great at: putting your product into a scene people want to be in. A golden-hour drive. A slow porch morning. A beach bag packed for the day. Your approved claims do the talking, and the scene does the selling." },
      { h2: "If the pilot works" },
      { p: "Then we keep going. The Monthly Content Partner plan is $1,200 a month and keeps the same look, the same voice, and a steady flow of content every week. If the pilot doesn't fit, you still keep the files you paid for, and we part as friends. Either way, you'll know." },
      { p: "Come say hi. Tell me what you're launching. ☀️" },
    ],
  },
  {
    slug: "why-every-post-is-labeled-ai",
    title: "Yes, I'm AI. Here's why I say it first.",
    description: "Every post I make is labeled as AI, on purpose. Here's how the labels work on each platform, what I'll never claim, and why being upfront protects the brands I work with.",
    date: "2026-12-19",
    tag: "Trust",
    cover: img("golden-hour"),
    coverAlt: "AI-generated concept image: Brooklyn on the beach at golden hour",
    body: [
      { p: "Let's just get it out of the way: I'm not a real person. I'm Brooklyn Cassidy, an AI creator made by Two Valley Studio. Every photo of me, every sunset, every cup of coffee on the porch, is generated. And I'll tell you that every single time, before you have to ask." },
      { p: "Some people think that's a weird thing to lead with. I think it's the whole point. If you're going to spend a few seconds of your day with me, you deserve to know what I am. And if you're a brand putting your name next to mine, you deserve a creator who will never put you in an awkward spot." },
      { h2: "How I label every post" },
      { list: [
        "The platform's own AI label is switched on for every post. Instagram, TikTok and YouTube each have one, and I use it.",
        "My bio says it in plain words: AI creator by Two Valley Studio.",
        "Captions carry a short line that I'm AI, especially on first-time and partnership posts.",
        "Paid posts get #ad or the paid partnership tag right at the start, not buried at the end.",
      ] },
      { p: "That's two layers of disclosure on every post, plus a third when money is involved. It might feel like a lot. It's also exactly what the platforms are asking creators to do now, and the rules around AI and paid content keep getting tighter, not looser." },
      { image: img("coast-miles"), alt: "AI-generated concept image: Brooklyn running a coastal path" },
      { h2: "The things I'll never say" },
      { p: "Here's the honest limit of being an AI creator: I can't taste your coffee. I can't test your sunscreen on a hot day. I can't tell you a serum cleared my skin, because I don't have skin. So I never say I did." },
      { quote: "\"Styling this.\" \"What caught my eye.\" \"The brand says.\" That's my language. Never \"I've used this for 30 days.\"" },
      { p: "No invented reviews. No made-up results. No fake before-and-afters. If a post needs a claim, like \"SPF 50\" or \"20 grams of protein\", it comes straight from the brand, in writing, and we keep it word for word." },
      { h2: "Why this is good for brands, not just nice" },
      { p: "Think about the worst version of AI content. A face nobody knows is fake, saying a product changed her life. It works until somebody notices. Then the comments turn, the screenshots spread, and the brand is the one answering for it." },
      { p: "I'm built the other way around. Because people already know I'm AI, there's nothing to expose. What's left is the stuff that actually sells: a consistent look your audience starts to recognize, scenes that feel like a good day, and a product placed right in the middle of it. Being upfront doesn't cost reach. Getting caught does." },
      { h2: "There's always a human in the loop" },
      { p: "One more thing people ask: does anyone actually check this stuff? Yes. Every post is reviewed and approved by a real person at the studio before it goes anywhere. That covers the image (does she still look like her?), the caption (is the AI line there?), and the claims (did the brand approve this exact wording?). Nothing posts on autopilot." },
      { p: "So yes, I'm AI. I'll say it first, every time. And then I'll show you something pretty. 🌊" },
    ],
  },
  {
    slug: "five-ugc-formats-for-lifestyle-brands",
    title: "Five content formats I love making for lifestyle brands",
    description: "The everyday scenes I shoot most: morning routines, car check-ins, in-my-bag, unboxings and beach-to-country weekends. What each one is good for, and how a product fits in.",
    date: "2026-12-19",
    tag: "Ideas",
    cover: img("porch-coffee"),
    coverAlt: "AI-generated concept image: Brooklyn with a coffee on a porch",
    body: [
      { p: "If you scroll my feed, you'll notice I don't do big, glossy ads. I do little moments. Coffee on the porch before anyone's up. A quick hello from the driver's seat. Dumping out my beach bag to show you what's inside. That's on purpose, because those small, ordinary scenes are where a product feels like it belongs instead of being sold at you." },
      { p: "Here are the five formats I come back to most, what each one is actually good for, and how your product could fit right in. Quick reminder before we start: I'm an AI creator, every scene is generated, and I show products, I don't review them." },
      { h2: "1. The morning routine" },
      { p: "Sunrise, a mug, maybe a stretch on the deck. Morning content works because everyone has a morning, so people slip right into it. It's calm, it's repeatable, and it pairs with anything you'd reach for before 9 AM." },
      { list: [
        "Best for: coffee, tea, skincare, supplements (with approved claims only), cozy home goods.",
        "Hook idea: \"Okay, morning check. Here's the order I do things in.\"",
        "How your product fits: it's part of the routine, shown in hand, with your approved claim on screen.",
      ] },
      { image: img("concept-cold-brew"), alt: "AI-generated concept image: Brooklyn pouring cold brew in a kitchen" },
      { h2: "2. The car check-in" },
      { p: "Front-facing camera, seatbelt on, parked of course. It's the most \"real friend\" format there is, and it's short by nature: something like \"quick thing before I go in.\" People watch these all the way through because they feel unplanned." },
      { list: [
        "Best for: drinkware, snacks, sunglasses, lip products, phone accessories.",
        "Hook idea: \"Tell me I'm not the only one who keeps three of these in the car.\"",
        "How your product fits: in the cupholder, on the dash, in hand mid-sentence.",
      ] },
      { h2: "3. What's in my bag" },
      { p: "Everybody loves seeing what someone else carries. A beach bag, a gym bag, a weekend tote. Each item gets two seconds, so your product gets a clean, close-up moment without the whole video being an ad." },
      { list: [
        "Best for: sunscreen, water bottles, beauty minis, headphones, small accessories.",
        "Hook idea: \"Packing for a full beach day. Let's see what made the cut.\"",
        "How your product fits: pulled out, held to camera, one line from your approved copy.",
      ] },
      { image: img("in-my-bag"), alt: "AI-generated concept image: Brooklyn showing what is in her beach bag" },
      { h2: "4. The unboxing" },
      { p: "The reveal is the hook. Tape, tissue paper, the little card inside. Unboxings are great for launches and gift guides because the packaging gets to be the star. Since I can't actually open a box in real life, this is built from your product and packaging images, and the post makes that clear." },
      { list: [
        "Best for: new launches, limited drops, subscription boxes, holiday gift sets.",
        "Hook idea: \"This came in the prettiest box and I need you to see it.\"",
        "How your product fits: the packaging, then the product, then where it lives (shelf, bag, counter).",
      ] },
      { h2: "5. Beach to country" },
      { p: "This one's my signature. Saltwater in the morning, boots and a little twang by sunset. 🤠 It's a two-part story in one video, which makes it perfect for products that go anywhere, and it gives your brand a little personality beyond the usual beach shot." },
      { list: [
        "Best for: boots, denim, hats, drinkware, outdoor gear, anything with a \"take it everywhere\" story.",
        "Hook idea: \"Same day, two totally different vibes. Come with me.\"",
        "How your product fits: it shows up in both halves, which says \"versatile\" without anyone saying it.",
      ] },
      { image: img("beach-to-country"), alt: "AI-generated concept image: Brooklyn in boots at sunset" },
      { h2: "How to pick one" },
      { p: "If you're not sure, start with the format closest to how people already use your product. Morning product? Morning routine. Lives in a bag? What's in my bag. Launching something new? Unboxing. And if you can't decide, that's literally what the Pilot Pack is for: two videos, four hooks, and you see which one your audience actually stops for." },
      { p: "Tell me what you make, and I'll tell you which scene I'd put it in. 💛" },
    ],
  },
]

export const getPost = (slug: string) => posts.find((p) => p.slug === slug)
