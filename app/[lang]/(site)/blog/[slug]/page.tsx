import { notFound } from "next/navigation"
import { BlogPost } from "@/components/pages/blog/blog-post"
import { JsonLd } from "@/components/seo/json-ld"
import { blogSlugs, getBlogPost } from "@/lib/blog-posts"
import { getDictionary } from "@/lib/dictionary"
import { locales } from "@/lib/i18n"
import { resolveLocale } from "@/lib/locale-params"
import { blogPostPath } from "@/lib/routes"
import { buildBlogFaqJsonLd, buildBlogPostMetadata, buildBlogPostingJsonLd, buildBreadcrumbJsonLd } from "@/lib/seo"

type PostParams = { params: Promise<{ lang: string; slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return locales.flatMap((lang) => blogSlugs().map((slug) => ({ lang, slug })))
}

async function resolvePost(params: PostParams["params"]) {
  const lang = await resolveLocale(params)
  const post = getBlogPost((await params).slug)
  if (!post) notFound()
  return { lang, post }
}

export async function generateMetadata({ params }: PostParams) {
  const { lang, post } = await resolvePost(params)
  return buildBlogPostMetadata(lang, post)
}

export default async function BlogPostPage({ params }: PostParams) {
  const { lang, post } = await resolvePost(params)
  const dict = getDictionary(lang)
  const text = post.text[lang]
  return (
    <>
      <BlogPost lang={lang} dict={dict} post={post} />
      <JsonLd data={buildBlogPostingJsonLd(lang, post)} />
      <JsonLd
        data={buildBreadcrumbJsonLd(lang, [
          { name: dict.nav.blog, route: "blog" },
          { name: text.shortTitle ?? text.title, path: blogPostPath(lang, post.slug) },
        ])}
      />
      {text.faq && text.faq.length > 0 && <JsonLd data={buildBlogFaqJsonLd(lang, text.faq)} />}
    </>
  )
}
