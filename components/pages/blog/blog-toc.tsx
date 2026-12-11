"use client"

import * as React from "react"
import { useScrollListener } from "@/components/smooth-scroll"
import { cn } from "@/lib/utils"

export type TocItem = { id: string; text: string; number: number }

/** Distance below the top of the viewport at which a heading counts as "reached" (sticky header + air). */
const THRESHOLD = 140

/**
 * Sticky table of contents beside the article (desktop). Real anchor links –
 * the smooth-scroll provider glides to them – and the section being read is
 * marked: the last heading whose top has passed the threshold line.
 */
export function BlogToc({ items, label }: { items: TocItem[]; label: string }) {
  const [active, setActive] = React.useState<string | undefined>(items[0]?.id)

  useScrollListener(
    React.useCallback(() => {
      let current: string | undefined = items[0]?.id
      for (const item of items) {
        const el = document.getElementById(item.id)
        if (el && el.getBoundingClientRect().top <= THRESHOLD) current = item.id
        else break
      }
      // At the very bottom the last section may never reach the line.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = items.at(-1)?.id
      setActive(current)
    }, [items]),
  )

  return (
    <nav aria-label={label}>
      <p className="mb-4 text-[0.7rem] font-semibold tracking-[0.22em] text-ink-muted uppercase">{label}</p>
      <ol className="border-l border-black/10">
        {items.map((item) => {
          const isActive = item.id === active
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "-ml-px flex items-baseline gap-2.5 border-l-2 py-1.5 pl-4 transition-colors duration-200",
                  isActive ? "border-[var(--area)] text-ink" : "border-transparent text-ink-muted hover:text-ink",
                )}
              >
                <span className={cn("font-mono text-[0.68rem]", isActive ? "text-[var(--area)]" : "text-ink-muted")}>
                  {String(item.number).padStart(2, "0")}
                </span>
                <span className="text-[0.85rem] leading-snug">{item.text}</span>
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
