import { Fragment, type ReactNode } from "react"

/** Resolves a post slug to its path in the current language; `undefined` = not published (yet). */
export type PostHref = (slug: string) => string | undefined

const SPANS = /(\*\*.+?\*\*|`[^`]+`|\[[^\]]+\]\(post:[a-z0-9-]+\))/g
const LINK = /^\[([^\]]+)\]\(post:([a-z0-9-]+)\)$/

/** Renders `**bold**`, `` `code` `` and `[label](post:slug)` spans of a post's prose (see lib/blog.ts). */
export function Prose({ text, postHref }: { text: string; postHref?: PostHref }): ReactNode {
  if (!text.includes("**") && !text.includes("`") && !text.includes("](post:")) return text
  return text.split(SPANS).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={i} className="font-semibold text-ink">
          {part.slice(2, -2)}
        </strong>
      )
    }
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code key={i} className="rounded bg-navy/[0.06] px-1.5 py-0.5 font-mono text-[0.85em] text-ink">
          {part.slice(1, -1)}
        </code>
      )
    }
    const link = LINK.exec(part)
    if (link) {
      const href = postHref?.(link[2])
      if (!href) return <Fragment key={i}>{link[1]}</Fragment>
      return (
        <a
          key={i}
          href={href}
          className="font-medium text-[var(--area)] underline decoration-[var(--area)]/40 underline-offset-4 hover:decoration-[var(--area)]"
        >
          {link[1]}
        </a>
      )
    }
    return <Fragment key={i}>{part}</Fragment>
  })
}

/** Superscript links to the sources list: [3]. The list items carry the ids `ref-<n>`. */
export function Citations({ refs, label }: { refs?: number[]; label: (n: number) => string }) {
  if (!refs?.length) return null
  return (
    <sup className="ml-0.5 font-semibold">
      {refs.map((n) => (
        <a
          key={n}
          href={`#ref-${n}`}
          aria-label={label(n)}
          className="text-[var(--area)] underline decoration-[var(--area)]/40 underline-offset-2 hover:decoration-[var(--area)]"
        >
          [{n}]
        </a>
      ))}
    </sup>
  )
}
