import type React from "react"
import { cn } from "@/lib/utils"

/** Category label in the category colour on a light tint of it (as on smiit.de). */
export function CategoryPill({ color, className, children }: { color: string; className?: string; children: React.ReactNode }) {
  return (
    <span
      style={{ color, backgroundColor: `${color}14` }}
      className={cn("inline-flex rounded-full px-3 py-1 text-[0.68rem] font-semibold tracking-wider uppercase", className)}
    >
      {children}
    </span>
  )
}
