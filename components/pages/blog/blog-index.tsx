import { Container } from "@/components/ui"
import type { BlogPostSummary } from "@/lib/blog"
import type { Dictionary } from "@/lib/dictionary"
import type { Locale } from "@/lib/i18n"
import { rich } from "@/lib/rich"
import { fill } from "@/lib/text"
import { BlogTimeline } from "./blog-timeline"

/** Blog overview (www.smiit.de/de/blog/ style): editorial header, category filter, posts on a timeline. */
export function BlogIndex({ lang, dict, posts }: { lang: Locale; dict: Dictionary; posts: BlogPostSummary[] }) {
  const t = dict.blog
  return (
    <section aria-labelledby="blog-title" className="pb-section-sm md:pb-section">
      <Container className="pt-12 md:pt-20">
        <header className="max-w-3xl">
          <p className="mb-4 text-[0.7rem] font-semibold tracking-[0.22em] text-brand uppercase">{t.eyebrow}</p>
          <h1 id="blog-title" className="font-serif text-display tracking-tight text-balance text-ink">
            {rich(t.title)}
          </h1>
          <p className="mt-6 max-w-[64ch] text-lead text-ink-muted">{t.intro}</p>
          <p className="mt-7 text-[0.76rem] font-semibold tracking-[0.18em] text-ink-muted uppercase">
            {posts.length === 1 ? t.count.one : fill(t.count.other, { n: posts.length })}
          </p>
        </header>

        <div className="mt-10 md:mt-12">
          <BlogTimeline lang={lang} t={t} posts={posts} />
        </div>
      </Container>
    </section>
  )
}
