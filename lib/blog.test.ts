import { describe, expect, it } from "vitest"
import { BLOG_POSTS } from "@/content/blog"
import { formatBlogDate, plainProse, postLinks, readingMinutes } from "@/lib/blog"
import { listBlogSummaries } from "@/lib/blog-posts"
import { locales } from "@/lib/i18n"
import { blogPostPath } from "@/lib/routes"
import { blogPostAlternates, buildBlogFaqJsonLd, buildBreadcrumbJsonLd } from "@/lib/seo"
import { SITE_URL } from "@/lib/site"

describe("blog helpers", () => {
  it("builds post paths below the blog", () => {
    expect(blogPostPath("fr", "my-post")).toBe("/fr/blog/my-post/")
  })

  it("formats dates without time zone shifts", () => {
    expect(formatBlogDate("2026-10-07", "{day}. {month} {year}", ["", "", "", "", "", "", "", "", "", "Oktober"])).toBe("7. Oktober 2026")
  })

  it("strips prose markup", () => {
    expect(plainProse("**Fett** und `code`")).toBe("Fett und code")
    expect(plainProse("Siehe [diesen Beitrag](post:my-post).")).toBe("Siehe diesen Beitrag.")
    expect(postLinks("[a](post:x) und [b](post:y-2)")).toEqual(["x", "y-2"])
  })

  it("links every language version of a post", () => {
    expect(blogPostAlternates("it", "x")?.languages).toEqual({
      de: "/de/blog/x/",
      en: "/en/blog/x/",
      fr: "/fr/blog/x/",
      it: "/it/blog/x/",
      "x-default": "/de/blog/x/",
    })
  })

  it("puts a post path into the breadcrumb JSON-LD", () => {
    const ld = buildBreadcrumbJsonLd("de", [
      { name: "Blog", route: "blog" },
      { name: "Post", path: "/de/blog/x/" },
    ])
    expect(ld.itemListElement.map((i) => i.item)).toEqual([`${SITE_URL}/de/`, `${SITE_URL}/de/blog/`, `${SITE_URL}/de/blog/x/`])
  })
})

/*
 * Every post in every language: same structure as German (citations point to the same sources, images in the same
 * places) and Swiss spelling.
 */
describe.each(BLOG_POSTS.map((p) => [p.slug, p] as const))("post %s", (_, post) => {
  const shape = (lang: (typeof locales)[number]) => {
    const t = post.text[lang]
    return {
      blocks: t.blocks.map((b) => [
        b.type,
        "refs" in b ? b.refs : undefined,
        "itemRefs" in b ? b.itemRefs : undefined,
        "items" in b ? b.items.length : "steps" in b ? b.steps.length : "rows" in b ? b.rows.length : undefined,
      ]),
      faq: t.faq?.length,
      sources: t.sources?.map((s) => s.url),
      // Links to other posts: same targets in the same order.
      links: [
        ...t.blocks.flatMap((b) => (b.type === "paragraph" ? postLinks(b.text) : b.type === "bullets" ? b.items.flatMap(postLinks) : [])),
        ...(t.faq ?? []).flatMap((f) => postLinks(f.answer)),
      ],
    }
  }

  it.each(locales)("%s has the structure of the German version", (lang) => {
    expect(shape(lang)).toEqual(shape("de"))
  })

  it.each(locales)("%s uses Swiss spelling (no ß, «guillemets» outside English, no straight-quote thousands)", (lang) => {
    const json = JSON.stringify(post.text[lang])
    expect(json).not.toMatch(lang === "en" ? /ß/ : /ß|„|“/)
    expect(json).not.toMatch(/\d'\d{3}/)
  })

  it.each(locales)("%s citations point to existing sources", (lang) => {
    const t = post.text[lang]
    const refs = t.blocks.flatMap((b) => ("refs" in b && b.refs) || ("itemRefs" in b && b.itemRefs ? Object.values(b.itemRefs).flat() : []))
    for (const n of refs) expect(t.sources?.[n - 1]).toBeDefined()
  })

  it("has a reading time and teaser in every language", () => {
    for (const lang of locales) {
      expect(readingMinutes(post.text[lang])).toBeGreaterThan(0)
      expect(listBlogSummaries(lang).find((s) => s.slug === post.slug)?.title).toBe(post.text[lang].title)
    }
  })

  it("emits FAQ JSON-LD without markup", () => {
    for (const lang of locales) expect(JSON.stringify(buildBlogFaqJsonLd(lang, post.text[lang].faq ?? []))).not.toMatch(/\*\*|`|\]\(post:/)
  })
})
