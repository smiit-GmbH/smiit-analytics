"use client"

import * as React from "react"
import { ArrowRight } from "lucide-react"
import { BLOG_CATEGORIES, BLOG_CATEGORY_COLOR, formatBlogDate, type BlogCategory, type BlogPostSummary } from "@/lib/blog"
import type { Dictionary } from "@/lib/dictionary"
import type { Locale } from "@/lib/i18n"
import { blogPostPath } from "@/lib/routes"
import { fill } from "@/lib/text"
import { cn } from "@/lib/utils"
import { CategoryPill } from "./category-pill"

type Filter = BlogCategory | "all"

/**
 * Category filter chips and the posts as a timeline (smiit.de blog): date on
 * the rail, a dot in the category colour, a card with text and cover image.
 * Without JavaScript all posts are listed; the chips only narrow the list.
 */
export function BlogTimeline({ lang, t, posts }: { lang: Locale; t: Dictionary["blog"]; posts: BlogPostSummary[] }) {
  const [filter, setFilter] = React.useState<Filter>("all")
  const visible = filter === "all" ? posts : posts.filter((p) => p.category === filter)
  const count = (f: Filter) => (f === "all" ? posts.length : posts.filter((p) => p.category === f).length)

  return (
    <>
      <div role="group" aria-label={t.filterLabel} className="flex flex-wrap gap-2">
        {(["all", ...BLOG_CATEGORIES] as const).map((f) => {
          const active = filter === f
          return (
            <button
              key={f}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f)}
              className={cn(
                "inline-flex h-10 cursor-pointer items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors",
                active ? "bg-navy text-white" : "bg-white text-ink/80 ring-1 ring-black/10 hover:bg-sand hover:text-ink",
              )}
            >
              {f !== "all" && (
                <span aria-hidden="true" className="size-2 rounded-full" style={{ backgroundColor: BLOG_CATEGORY_COLOR[f] }} />
              )}
              {f === "all" ? t.all : t.categories[f]}
              <span className={cn("tabular-nums", active ? "text-white/70" : "text-ink-muted")}>{count(f)}</span>
            </button>
          )
        })}
      </div>

      <div aria-hidden="true" className="mt-8 h-px w-full bg-black/10" />

      {/* Announces how many posts the filter shows. */}
      <p aria-live="polite" className="sr-only">
        {visible.length === 1 ? t.count.one : fill(t.count.other, { n: visible.length })}
      </p>

      {visible.length > 0 ? (
        <div className="relative mt-12">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-10 bottom-12 left-[5px] w-px bg-gradient-to-b from-black/15 via-black/15 to-transparent min-[1000px]:left-[7.25rem]"
          />
          <ol>
            {visible.map((post, i) => {
              const year = post.datePublished.slice(0, 4)
              const showYear = i === 0 || year !== visible[i - 1].datePublished.slice(0, 4)
              return <TimelineEntry key={post.slug} lang={lang} t={t} post={post} showYear={showYear} />
            })}
          </ol>
        </div>
      ) : (
        <p className="mx-auto mt-16 max-w-[44ch] text-center text-lead text-ink-muted">{t.emptyCategory}</p>
      )}
    </>
  )
}

function TimelineEntry({ lang, t, post, showYear }: { lang: Locale; t: Dictionary["blog"]; post: BlogPostSummary; showYear: boolean }) {
  const color = BLOG_CATEGORY_COLOR[post.category]
  const date = formatBlogDate(post.datePublished, t.date, t.months)
  // "7. Oktober" on the rail, the year above it.
  const dayMonth = date.replace(post.datePublished.slice(0, 4), "").trim()
  const minutes = fill(t.readingTime, { n: post.minutes })

  const cover = (
    <div className="absolute inset-0 flex items-center justify-center bg-white p-5">
      {/* eslint-disable-next-line @next/next/no-img-element -- static export, no image optimizer */}
      <img
        src={post.cover.src}
        alt={post.coverAlt}
        width={post.cover.width}
        height={post.cover.height}
        loading="lazy"
        decoding="async"
        className="h-auto max-h-full w-auto max-w-[92%] object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
    </div>
  )

  return (
    <li style={{ "--area": color } as React.CSSProperties} className="relative flex gap-4 pb-12 last:pb-0 min-[1000px]:gap-7">
      {/* Date on the rail (≥ 1000px) */}
      <div className="hidden w-20 shrink-0 pt-8 text-right min-[1000px]:block">
        {showYear && <span className="block font-serif text-[1.05rem] leading-none text-ink-muted">{post.datePublished.slice(0, 4)}</span>}
        <time dateTime={post.datePublished} className="mt-1 block text-[0.82rem] font-medium text-ink-muted">
          {dayMonth}
        </time>
      </div>

      {/* Rail dot */}
      <div className="relative flex w-3 shrink-0 justify-center pt-8 min-[1000px]:w-4">
        <span aria-hidden="true" className="z-10 mt-1 size-3 rounded-full bg-[var(--area)] ring-4 ring-cream" />
      </div>

      <article className="min-w-0 flex-1">
        <a
          href={blogPostPath(lang, post.slug)}
          className="group grid overflow-hidden rounded-card bg-white shadow-card ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover min-[1000px]:grid-cols-[minmax(0,1.18fr)_minmax(0,0.82fr)]"
        >
          <div className="flex flex-col justify-center p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <time
                dateTime={post.datePublished}
                className="text-[0.72rem] font-medium tracking-wider text-ink-muted uppercase min-[1000px]:hidden"
              >
                {date}
              </time>
              <CategoryPill color={color}>{t.categories[post.category]}</CategoryPill>
              <span className="ml-auto text-[0.72rem] font-medium tracking-wider text-ink-muted uppercase">{minutes}</span>
            </div>

            <h2 className="mt-4 max-w-[30ch] font-serif text-title-lg tracking-tight text-balance text-ink transition-colors duration-300 group-hover:text-[var(--area)]">
              {post.title}
            </h2>
            <p className="mt-3 max-w-[60ch] text-[0.95rem] leading-relaxed text-ink-muted">{post.excerpt}</p>

            {/* Cover between text and footer row (< 1000px) */}
            <div className="relative mt-6 h-48 overflow-hidden rounded-tile ring-1 ring-black/10 min-[1000px]:hidden">{cover}</div>

            <div className="mt-6 flex items-center justify-between gap-4 border-t border-black/[0.07] pt-5">
              <span className="text-[0.8rem] text-ink-muted">
                {t.by} {post.author}
              </span>
              <span className="inline-flex items-center gap-2 text-[0.88rem] font-medium text-ink transition-colors group-hover:text-[var(--area)]">
                {t.readArticle}
                <span className="flex size-8 items-center justify-center rounded-full bg-navy/[0.05] transition-colors duration-300 group-hover:bg-[var(--area)] group-hover:text-white">
                  <ArrowRight className="size-4" aria-hidden="true" />
                </span>
              </span>
            </div>
          </div>

          {/* Cover in the right column (≥ 1000px) */}
          <div className="relative hidden overflow-hidden border-l border-black/5 min-[1000px]:block">{cover}</div>
        </a>
      </article>
    </li>
  )
}
