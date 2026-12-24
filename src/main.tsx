import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./fonts.css"
import "./index.css"
import App from "./App"
import { BlogIndex, BlogPost, BrandSafetyPage } from "./Blog"
import { AdsPage } from "./Ads"

// Tiny router: /ads shows the sample ads, /blog shows the post list, /blog/<slug> shows one post, everything else is the main page.
const path = window.location.pathname.replace(/\/+$/, "")
const m = path.match(/^\/blog(?:\/([a-z0-9-]+))?$/)
const page = path === "/ads" ? <AdsPage /> : path === "/brand-safety" ? <BrandSafetyPage /> : m ? (m[1] ? <BlogPost slug={m[1]} /> : <BlogIndex />) : <App />

// Light image protection: no right-click "Save image" and no dragging photos off the page.
// Screenshots still work; the watermark in each file (tools/watermark.py) is the real proof.
const guard = (e: Event) => { const t = e.target as HTMLElement | null; if (t && (t.tagName === "IMG" || t.tagName === "CANVAS")) e.preventDefault() }
document.addEventListener("contextmenu", guard)
document.addEventListener("dragstart", guard)

createRoot(document.getElementById("root")!).render(<StrictMode>{page}</StrictMode>)
