import type { BlogBlock } from "@/lib/blog"
import { cn } from "@/lib/utils"
import { Citations, Prose, type PostHref } from "./prose"

/** Accent tile behind a step number (category colour, ~8 % tint). */
const tint = (color: string) => ({ color, backgroundColor: `${color}14` })

/**
 * One block of a post body. Headings carry their running number ("01") and an
 * id for the table of contents; colours come from the category (`--area`).
 */
export function BlockRenderer({
  block,
  id,
  number,
  color,
  citation,
  postHref,
}: {
  block: BlogBlock
  id?: string
  number?: number
  color: string
  citation: (n: number) => string
  postHref: PostHref
}) {
  switch (block.type) {
    case "heading":
      return (
        <div className="mt-16 mb-5 first:mt-0">
          <span aria-hidden="true" className="font-mono text-[0.8rem] font-semibold tracking-[0.2em] text-[var(--area)]">
            {String(number ?? 0).padStart(2, "0")}
          </span>
          <h2
            id={id}
            className="mt-3 scroll-mt-28 font-serif text-[clamp(1.5rem,1.2rem+0.9vw,2rem)] leading-[1.15] tracking-tight text-balance text-ink"
          >
            {block.text}
          </h2>
        </div>
      )
    case "subheading":
      return <h3 className="mt-10 mb-4 font-serif text-title-lg tracking-tight text-ink">{block.text}</h3>
    case "paragraph":
      return (
        <p className="mb-5 text-[1.0625rem] leading-[1.75] text-ink/85">
          <Prose text={block.text} postHref={postHref} />
          <Citations refs={block.refs} label={citation} />
        </p>
      )
    case "bullets":
      return (
        <ul className="mb-6 space-y-3">
          {block.items.map((item, i) => (
            <li key={i} className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-[0.7rem] size-1.5 shrink-0 rounded-full bg-[var(--area)]" />
              <span className="text-[1.0625rem] leading-[1.75] text-ink/85">
                <Prose text={item} postHref={postHref} />
                <Citations refs={block.itemRefs?.[i]} label={citation} />
              </span>
            </li>
          ))}
        </ul>
      )
    case "table":
      return (
        // Scrolls sideways on phones; focusable so keyboard users can scroll it too.
        <div tabIndex={0} className="wide my-8 overflow-x-auto rounded-tile bg-white ring-1 ring-black/10">
          <table className="w-full min-w-[620px] border-collapse text-left">
            <thead>
              <tr className="bg-navy/[0.03]">
                {block.headers.map((header) => (
                  <th
                    key={header}
                    scope="col"
                    className="border-b border-black/10 px-4 py-3 text-[0.7rem] font-semibold tracking-wider text-ink-muted uppercase"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className="border-b border-black/[0.06] last:border-b-0">
                  {row.map((cell, c) => (
                    <td
                      key={c}
                      className={cn("px-4 py-3 align-top text-[0.9rem] leading-snug", c === 0 ? "font-semibold text-ink" : "text-ink/75")}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    case "image":
      return (
        <figure className="my-10" style={{ maxWidth: block.maxWidth ?? 760 }}>
          <div className="overflow-hidden rounded-tile bg-white p-3 ring-1 ring-black/10 sm:p-5">
            {/* Plain <img>: the static export has no image optimizer. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={block.src}
              alt={block.alt}
              width={block.width}
              height={block.height}
              loading="lazy"
              decoding="async"
              className="mx-auto h-auto w-full"
            />
          </div>
          {block.caption && (
            <figcaption className="mt-3 text-center text-[0.85rem] leading-relaxed text-ink-muted">{block.caption}</figcaption>
          )}
        </figure>
      )
    case "placeholder":
      // Screenshot still to be made: shown while writing (next dev), left out of the build.
      if (process.env.NODE_ENV !== "development") return null
      return (
        <figure className="my-10 max-w-[1040px]">
          <div className="flex aspect-[2/1] flex-col items-center justify-center gap-2 rounded-tile border-2 border-dashed border-[var(--area)]/40 bg-white/60 p-6 text-center">
            <span className="font-mono text-[0.7rem] font-semibold tracking-[0.2em] text-[var(--area)] uppercase">Screenshot folgt</span>
            <span className="max-w-[52ch] text-[0.95rem] leading-snug text-ink/80">{block.description}</span>
          </div>
          <figcaption className="mt-3 text-center text-[0.85rem] leading-relaxed text-ink-muted">{block.caption}</figcaption>
        </figure>
      )
    case "numbered":
      return (
        <ol className="my-8 space-y-2.5">
          {block.items.map((item, i) => (
            <li key={i} className="flex items-start gap-3.5 rounded-tile bg-white px-4 py-3.5 shadow-card ring-1 ring-black/5">
              <span
                aria-hidden="true"
                className="mt-px flex size-7 shrink-0 items-center justify-center rounded-full font-mono text-[0.8rem] font-semibold"
                style={tint(color)}
              >
                {i + 1}
              </span>
              <span className="min-w-0">
                <span className="block text-[0.98rem] font-semibold text-ink">{item.title}</span>
                <span className="mt-0.5 block text-[0.9rem] leading-snug text-ink-muted">{item.description}</span>
              </span>
            </li>
          ))}
        </ol>
      )
    case "grid":
      return (
        <div className="my-8 rounded-card bg-sand p-6 sm:p-7">
          <ul className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
            {block.items.map((item) => (
              <li key={item.title}>
                <span className="block font-serif text-title-lg tracking-tight text-[var(--area)] lining-nums">{item.title}</span>
                <span className="mt-1 block text-[0.9rem] leading-snug text-ink-muted">{item.description}</span>
              </li>
            ))}
          </ul>
        </div>
      )
    case "flow":
      return (
        <ol className="my-8 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {block.steps.map((step, i) => (
            <li key={i} className="flex items-start gap-3 rounded-tile bg-white px-4 py-3 shadow-card ring-1 ring-black/5">
              <span
                aria-hidden="true"
                className="mt-px flex size-6 shrink-0 items-center justify-center rounded-full font-mono text-[0.72rem] font-semibold"
                style={tint(color)}
              >
                {i + 1}
              </span>
              <span className="text-[0.93rem] leading-snug text-ink/85">{step}</span>
            </li>
          ))}
        </ol>
      )
  }
}
