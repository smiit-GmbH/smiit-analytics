import type { BlogPost } from "@/lib/blog"
import { de as aiAnalysisDe } from "./ai-analysis-for-bexio/de"
import { en as aiAnalysisEn } from "./ai-analysis-for-bexio/en"
import { fr as aiAnalysisFr } from "./ai-analysis-for-bexio/fr"
import { it as aiAnalysisIt } from "./ai-analysis-for-bexio/it"
import { de as reportsAndKpisDe } from "./bexio-reporting-reports-and-kpis/de"
import { en as reportsAndKpisEn } from "./bexio-reporting-reports-and-kpis/en"
import { fr as reportsAndKpisFr } from "./bexio-reporting-reports-and-kpis/fr"
import { it as reportsAndKpisIt } from "./bexio-reporting-reports-and-kpis/it"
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
    slug: "ai-analysis-for-bexio",
    category: "features",
    datePublished: "2026-12-10",
    dateModified: "2026-12-10",
    author: "Noah Neßlauer",
    cover: { src: "/blog/ai-analysis-for-bexio/ai-report-editing.webp", width: 1950, height: 1054 },
    text: { de: aiAnalysisDe, en: aiAnalysisEn, fr: aiAnalysisFr, it: aiAnalysisIt },
  },
  {
    slug: "bexio-reporting-reports-and-kpis",
    category: "features",
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
    author: "Noah Neßlauer",
    cover: { src: "/blog/bexio-reporting-reports-and-kpis/account-mapping.webp", width: 1950, height: 1017 },
    text: { de: reportsAndKpisDe, en: reportsAndKpisEn, fr: reportsAndKpisFr, it: reportsAndKpisIt },
  },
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
