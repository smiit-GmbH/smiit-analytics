import { BlogIndex } from "@/components/pages/blog/blog-index"
import { JsonLd } from "@/components/seo/json-ld"
import { listBlogSummaries } from "@/lib/blog-posts"
import { getDictionary } from "@/lib/dictionary"
import { resolveLocale, type LocaleParams } from "@/lib/locale-params"
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo"

export async function generateMetadata({ params }: LocaleParams) {
  const lang = await resolveLocale(params)
  const { title, description } = getDictionary(lang).blog.meta
  return buildPageMetadata({ lang, route: "blog", title, description })
}

export default async function BlogPage({ params }: LocaleParams) {
  const lang = await resolveLocale(params)
  const dict = getDictionary(lang)
  return (
    <>
      <BlogIndex lang={lang} dict={dict} posts={listBlogSummaries(lang)} />
      <JsonLd data={buildBreadcrumbJsonLd(lang, [{ name: dict.nav.blog, route: "blog" }])} />
    </>
  )
}
