import { BLOG_POSTS } from "@/content/blog"
import { readingMinutes, type BlogPost, type BlogPostSummary } from "@/lib/blog"
import type { Locale } from "@/lib/i18n"

/*
 * Access to the posts in content/blog. Server-side only (pages, sitemap):
 * importing this from a client component would ship every post to the browser.
 * Client components get `BlogPostSummary` objects instead.
 */

/** Newest first. */
const sorted = [...BLOG_POSTS].sort((a, b) => b.datePublished.localeCompare(a.datePublished))

export const blogSlugs = (): string[] => sorted.map((p) => p.slug)

export const getBlogPost = (slug: string): BlogPost | undefined => sorted.find((p) => p.slug === slug)

export function listBlogSummaries(lang: Locale): BlogPostSummary[] {
  return sorted.map((p) => ({
    slug: p.slug,
    category: p.category,
    datePublished: p.datePublished,
    author: p.author,
    cover: p.cover,
    title: p.text[lang].title,
    excerpt: p.text[lang].excerpt,
    coverAlt: p.text[lang].coverAlt,
    minutes: readingMinutes(p.text[lang]),
  }))
}
