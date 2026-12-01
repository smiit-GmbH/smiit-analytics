import type { BlogPost } from "@/lib/blog"
import { de as powerBiToSaasDe } from "./smiit-analytics-from-power-bi-to-saas/de"
import { en as powerBiToSaasEn } from "./smiit-analytics-from-power-bi-to-saas/en"
import { fr as powerBiToSaasFr } from "./smiit-analytics-from-power-bi-to-saas/fr"
import { it as powerBiToSaasIt } from "./smiit-analytics-from-power-bi-to-saas/it"

/**
 * All blog posts. A new post: a folder content/blog/<slug>/ with de.ts, en.ts,
 * fr.ts and it.ts (see lib/blog.ts) and an entry here. Images go to
 * public/blog/<slug>/. The index lists posts newest first; routes, sitemap
 * and hreflang pick new entries up automatically.
 */
export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "smiit-analytics-from-power-bi-to-saas",
    category: "productStrategy",
    datePublished: "2026-10-07",
    dateModified: "2026-10-07",
    author: "Noah Neßlauer",
    cover: { src: "/blog/smiit-analytics-from-power-bi-to-saas/screenshot-standard-report.webp", width: 1916, height: 941 },
    text: { de: powerBiToSaasDe, en: powerBiToSaasEn, fr: powerBiToSaasFr, it: powerBiToSaasIt },
  },
]
