import type React from "react"
import { ArrowLeft, ArrowRight, ChevronDown, ChevronRight, ExternalLink } from "lucide-react"
import { Container } from "@/components/ui"
import { CtaLink } from "@/components/cta-link"
import { BLOG_CATEGORY_COLOR, formatBlogDate, readingMinutes, type BlogPost as BlogPostData } from "@/lib/blog"
import { blogSlugs } from "@/lib/blog-posts"
import type { Dictionary } from "@/lib/dictionary"
import { HTML_LANG, type Locale } from "@/lib/i18n"
import { LINKS } from "@/lib/links"
import { rich } from "@/lib/rich"
import { blogPostPath, routePath } from "@/lib/routes"
import { fill } from "@/lib/text"
import { BlockRenderer } from "./block-renderer"
import { BlogToc, type TocItem } from "./blog-toc"
import { CategoryPill } from "./category-pill"
import { Prose, type PostHref } from "./prose"

/**
 * A blog post in the style of www.smiit.de/de/blog/…: breadcrumb, category,
 * serif title, lead and byline; below, a sticky numbered table of contents
 * beside the article (desktop) or a collapsible one above it (phones);
 * then FAQ, sources and a closing call to action.
 */
export function BlogPost({ lang, dict, post }: { lang: Locale; dict: Dictionary; post: BlogPostData }) {
  const t = dict.blog
  const text = post.text[lang]
  const color = BLOG_CATEGORY_COLOR[post.category]
  const citation = (n: number) => fill(t.citation, { n })
  // Links to other posts; one that is not published yet renders as plain text.
  const published = new Set(blogSlugs())
  const postHref: PostHref = (slug) => (published.has(slug) ? blogPostPath(lang, slug) : undefined)

  // Number the h2 sections: stable anchor ids for the table of contents.
  const blocks = text.blocks.map((block, i) => {
    if (block.type !== "heading") return { block }
    const number = text.blocks.slice(0, i + 1).filter((b) => b.type === "heading").length
    return { block, id: `section-${number}`, number }
  })
  const toc: TocItem[] = blocks.flatMap(({ block, id, number }) =>
    block.type === "heading" && id && number ? [{ id, text: block.text, number }] : [],
  )

  return (
    <article lang={HTML_LANG[lang]} style={{ "--area": color } as React.CSSProperties} className="pb-section-sm md:pb-section">
      {/* ── Header ── */}
      <Container className="pt-10 md:pt-16">
        <nav aria-label={t.breadcrumb}>
          <ol className="flex flex-wrap items-center gap-1.5 text-[0.8rem] text-ink-muted">
            <li className="flex items-center gap-1.5">
              <a href={routePath(lang)} className="transition-colors hover:text-ink">
                {dict.meta.home}
              </a>
              <ChevronRight className="size-3.5" aria-hidden="true" />
            </li>
            <li className="flex items-center gap-1.5">
              <a href={routePath(lang, "blog")} className="transition-colors hover:text-ink">
                {dict.nav.blog}
              </a>
              <ChevronRight className="size-3.5" aria-hidden="true" />
            </li>
            <li>
              <span aria-current="page" className="font-medium text-ink/80">
                {text.shortTitle ?? text.title}
              </span>
            </li>
          </ol>
        </nav>

        <header className="mt-8 max-w-[62rem]">
          <CategoryPill color={color}>{t.categories[post.category]}</CategoryPill>
          <h1 className="mt-5 font-serif text-heading-lg tracking-tight text-balance [overflow-wrap:anywhere] hyphens-auto text-ink">
            {text.title}
          </h1>
          <p className="mt-6 max-w-[70ch] text-lead text-ink/80">{text.excerpt}</p>
          <p className="mt-6 text-[0.85rem] text-ink-muted">
            {t.by} <span className="font-medium text-ink/80">{post.author}</span>
            {" · "}
            <time dateTime={post.datePublished}>{formatBlogDate(post.datePublished, t.date, t.months)}</time>
            {" · "}
            {fill(t.readingTime, { n: readingMinutes(text) })}
          </p>
        </header>
      </Container>

      {/* ── Table of contents + body ── */}
      <Container className="mt-12 md:mt-16">
        <div className="lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-14 xl:gap-20">
          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <BlogToc items={toc} label={t.contents} />
            </div>
          </aside>

          {/* Text keeps a readable line length; figures and tables (".wide") use the whole column. */}
          <div className="min-w-0 [&>*]:max-w-[48rem] [&>.wide]:max-w-none [&>figure]:max-w-none">
            {/* Phones and tablets: the same table of contents, collapsed above the text. */}
            <details className="group mb-10 rounded-tile bg-white ring-1 ring-black/5 lg:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 text-[0.7rem] font-semibold tracking-[0.22em] text-ink-muted uppercase">
                {t.contents}
                <ChevronDown aria-hidden="true" className="size-4 transition-transform group-open:rotate-180" />
              </summary>
              <nav aria-label={t.contents} className="border-t border-black/5 px-3 py-3">
                <ol>
                  {toc.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="flex items-baseline gap-2.5 rounded-md px-2 py-1.5 text-[0.9rem] leading-snug text-ink/80 hover:bg-sand hover:text-ink"
                      >
                        <span className="font-mono text-[0.7rem] text-[var(--area)]">{String(item.number).padStart(2, "0")}</span>
                        {item.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </details>

            {blocks.map(({ block, id, number }, i) => (
              <BlockRenderer key={i} block={block} id={id} number={number} color={color} citation={citation} postHref={postHref} />
            ))}

            {/* ── FAQ ── */}
            {text.faq && text.faq.length > 0 && (
              <section aria-labelledby="faq-title" className="mt-20">
                <h2 id="faq-title" className="font-serif text-[clamp(1.5rem,1.2rem+0.9vw,2rem)] leading-[1.15] tracking-tight text-ink">
                  {t.faq}
                </h2>
                <div className="mt-8 space-y-3">
                  {text.faq.map((item) => (
                    <details key={item.question} className="group rounded-tile bg-white ring-1 ring-black/5">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[1rem] font-semibold text-ink sm:px-6">
                        {item.question}
                        <ArrowRight
                          aria-hidden="true"
                          className="size-4 shrink-0 text-[var(--area)] transition-transform group-open:rotate-90"
                        />
                      </summary>
                      <p className="px-5 pb-5 text-[0.95rem] leading-relaxed text-ink/75 sm:px-6">
                        <Prose text={item.answer} postHref={postHref} />
                      </p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* ── Sources ── */}
            {text.sources && text.sources.length > 0 && (
              <section aria-labelledby="sources-title" className="mt-20">
                <h2 id="sources-title" className="font-serif text-[clamp(1.5rem,1.2rem+0.9vw,2rem)] leading-[1.15] tracking-tight text-ink">
                  {t.sources}
                </h2>
                <ol className="mt-7 space-y-3">
                  {text.sources.map((source, i) => (
                    <li key={source.title} id={`ref-${i + 1}`} className="flex scroll-mt-28 items-start gap-2.5">
                      <span className="mt-px shrink-0 font-mono text-[0.82rem] font-semibold text-[var(--area)]">[{i + 1}]</span>
                      {source.url ? (
                        <a
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer nofollow"
                          className="group inline-flex items-start gap-1.5 text-[0.92rem] leading-relaxed text-ink/80 transition-colors hover:text-[var(--area)]"
                        >
                          <span className="underline decoration-ink/25 underline-offset-4 group-hover:decoration-[var(--area)]">
                            {source.title}
                          </span>
                          <ExternalLink aria-hidden="true" className="mt-1 size-3.5 shrink-0 text-ink-muted" />
                          <span className="sr-only"> {dict.common.externalHint}</span>
                        </a>
                      ) : (
                        <span className="text-[0.92rem] leading-relaxed text-ink/80">{source.title}</span>
                      )}
                    </li>
                  ))}
                </ol>
              </section>
            )}

            <p className="mt-16">
              <a
                href={routePath(lang, "blog")}
                className="inline-flex items-center gap-2 text-sm font-medium text-brand underline-offset-4 hover:underline"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                {t.backToOverview}
              </a>
            </p>
          </div>
        </div>
      </Container>

      {/* ── Call to action ── */}
      <Container className="mt-16 md:mt-20">
        <div className="relative overflow-hidden rounded-card bg-navy px-6 py-12 text-white sm:px-10 md:flex md:items-center md:justify-between md:gap-10 md:py-14 [&_.hl]:text-brand-light">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 -bottom-40 h-80 w-[40rem] rounded-full bg-[radial-gradient(closest-side,rgba(143,180,230,0.22),transparent)]"
          />
          <div className="relative max-w-xl">
            <h2 className="font-serif text-heading tracking-tight text-balance">{rich(t.cta.title)}</h2>
            <p className="mt-4 text-lead text-white/75">{t.cta.text}</p>
          </div>
          <CtaLink
            externalHint={dict.common.externalHint}
            href={LINKS.signup}
            track="blog_post_signup"
            variant="light"
            size="lg"
            className="relative mt-8 shrink-0 md:mt-0"
          >
            {t.cta.button}
            <ArrowRight aria-hidden="true" />
          </CtaLink>
        </div>
      </Container>
    </article>
  )
}
