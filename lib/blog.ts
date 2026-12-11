import type { Locale } from "@/lib/i18n"

/**
 * Blog types and helpers. Posts live in content/blog/<slug>/ – one file per
 * language (de.ts, en.ts, fr.ts, it.ts) plus an entry in content/blog/index.ts
 * with the language-independent facts (category, dates, author, cover).
 * Every post exists in all four languages: `text` is a Record<Locale, …>, so
 * TypeScript reports a missing translation.
 *
 * Prose conventions (all languages, Swiss spelling – "ss" instead of "ß",
 * «guillemets», 1’800 / CHF 3’722.03):
 * - `**bold**` for lead-ins, `` `code` `` for identifiers.
 * - `[label](post:<slug>)` links to another post in the same language. Until
 *   that post is registered in content/blog/index.ts the label renders as
 *   plain text, so a post may link to one that is not published yet.
 * - Citations are not written into the text: `refs` / `itemRefs` point
 *   (1-based) into `sources` and render as superscript links.
 */

/** Order = order of the filter chips on the blog index. Labels: `blog.categories` in the dictionary. */
export const BLOG_CATEGORIES = ["productStrategy", "features", "experience"] as const
export type BlogCategory = (typeof BLOG_CATEGORIES)[number]

/** Accent colour per category: pills, rail dots, section numbers. All ≥ 6.3:1 on white and cream. */
export const BLOG_CATEGORY_COLOR: Record<BlogCategory, string> = {
  productStrategy: "#21569c",
  features: "#9c0896",
  experience: "#475569",
}

export type BlogBlock =
  | { type: "heading"; text: string }
  | { type: "subheading"; text: string }
  | { type: "paragraph"; text: string; refs?: number[] }
  | { type: "bullets"; items: string[]; itemRefs?: Record<number, number[]> }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "image"; src: string; alt: string; width: number; height: number; caption?: string; maxWidth?: number }
  /** Numbered cards: title + description. */
  | { type: "numbered"; items: { title: string; description: string }[] }
  /** Key facts in a two-column box. */
  | { type: "grid"; items: { title: string; description: string }[] }
  /** Process steps in a numbered grid. */
  | { type: "flow"; steps: string[] }
  /**
   * A screenshot still to be made: what it should show and its future caption.
   * Visible only in `next dev` (dashed box), never in the build. Replace it with
   * an `image` block once the file is in public/blog/<slug>/.
   */
  | { type: "placeholder"; description: string; caption: string }

export type BlogSource = { title: string; url?: string }
export type BlogFaqItem = { question: string; answer: string }

/** Everything of a post that depends on the language. */
export type BlogPostText = {
  /** h1 */
  title: string
  /** Breadcrumb; falls back to `title`. */
  shortTitle?: string
  /** Lead below the h1 and teaser on the index. */
  excerpt: string
  /** `<title>` – the site name is appended by the layout's title template. */
  metaTitle: string
  metaDescription: string
  keywords: string[]
  coverAlt: string
  blocks: BlogBlock[]
  faq?: BlogFaqItem[]
  sources?: BlogSource[]
}

export type BlogPost = {
  /** URL segment, the same in every language. */
  slug: string
  category: BlogCategory
  /** ISO dates (JSON-LD, sitemap). */
  datePublished: string
  dateModified: string
  author: string
  /** Teaser image on the index. */
  cover: { src: string; width: number; height: number }
  text: Record<Locale, BlogPostText>
}

/** What the index needs of a post (no body). */
export type BlogPostSummary = Pick<BlogPost, "slug" | "category" | "datePublished" | "author" | "cover"> &
  Pick<BlogPostText, "title" | "excerpt" | "coverAlt"> & { minutes: number }

const words = (s: string) => s.split(/\s+/).filter(Boolean).length

/** Reading time in minutes (~200 words per minute), from the text blocks. */
export function readingMinutes(text: BlogPostText): number {
  const count = text.blocks.reduce((sum, b) => {
    switch (b.type) {
      case "heading":
      case "subheading":
      case "paragraph":
        return sum + words(b.text)
      case "bullets":
        return sum + words(b.items.join(" "))
      case "numbered":
      case "grid":
        return sum + words(b.items.map((i) => `${i.title} ${i.description}`).join(" "))
      case "flow":
        return sum + words(b.steps.join(" "))
      default:
        return sum
    }
  }, 0)
  return Math.max(1, Math.round(count / 200))
}

/** "2026-10-07" → "7. Oktober 2026" with the language's pattern (`blog.date`) and month names (`blog.months`).
 *  Parsed by hand, not via Date/Intl: no time zone shift, same output on server and client. */
export function formatBlogDate(iso: string, pattern: string, months: readonly string[]) {
  const [year, month, day] = iso.split("-").map(Number)
  return pattern
    .replace("{day}", String(day))
    .replace("{month}", months[month - 1])
    .replace("{year}", String(year))
}

/** `[label](post:slug)` in prose; group 1 = label, group 2 = slug. */
export const POST_LINK = /\[([^\]]+)\]\(post:([a-z0-9-]+)\)/g

/** Slugs a prose string links to, in order. */
export const postLinks = (s: string) => [...s.matchAll(POST_LINK)].map((m) => m[2])

/** Plain text of a prose string: without `**`, backticks and link targets (meta tags, JSON-LD). */
export const plainProse = (s: string) =>
  s
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(POST_LINK, "$1")
