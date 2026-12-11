import type { MetadataRoute } from "next"
import type { Metadata } from "next"
import { blogSlugs, getBlogPost } from "@/lib/blog-posts"
import { locales } from "@/lib/i18n"
import { PUBLIC_ROUTES, blogPostPath, routeLocales, routePath } from "@/lib/routes"
import { alternates, blogPostAlternates } from "@/lib/seo"
import { SITE_URL } from "@/lib/site"

export const dynamic = "force-static"

/** hreflang alternates as absolute URLs. */
const absolute = (a: Metadata["alternates"]) =>
  Object.fromEntries(Object.entries(a?.languages ?? {}).map(([l, path]) => [l, `${SITE_URL}${path}`]))

/**
 * Every public route in every language it exists in, plus every blog post,
 * each with its hreflang alternates (the same ones the page's metadata names).
 * Pages have no `lastModified`: the build date would change on every deploy
 * without the content changing, and search engines learn to ignore an
 * unreliable lastmod. Blog posts have a real one (`dateModified`).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = PUBLIC_ROUTES.flatMap(({ route, priority, changeFrequency }) => {
    const langs = routeLocales(route)
    const languages = absolute(alternates(langs[0], route))
    return langs.map((lang) => ({
      url: `${SITE_URL}${routePath(lang, route)}`,
      changeFrequency,
      priority,
      alternates: { languages },
    }))
  })
  const posts = blogSlugs().flatMap((slug) => {
    const post = getBlogPost(slug)!
    const languages = absolute(blogPostAlternates(locales[0], slug))
    return locales.map((lang) => ({
      url: `${SITE_URL}${blogPostPath(lang, slug)}`,
      lastModified: post.dateModified,
      changeFrequency: "yearly" as const,
      priority: 0.6,
      alternates: { languages },
    }))
  })
  return [...pages, ...posts]
}
