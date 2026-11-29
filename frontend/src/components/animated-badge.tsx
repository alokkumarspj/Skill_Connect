import * as React from 'react'

/**
 * Animated badge with rotating subtle highlight glint around the border.
 */
export function AnimatedBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-flex w-fit overflow-hidden rounded-full p-px select-none">
      <span
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 h-5 w-[320px] rounded-full bg-gradient-to-r from-transparent via-transparent to-amber-500 dark:to-orange-400 motion-safe:animate-[chai-spin_4s_linear_infinite]"
        style={{ transform: 'translate(-50%, -50%)' }}
      />
      <span className="relative z-10 flex items-center gap-1.5 rounded-full bg-secondary/90 px-3.5 py-1 text-xs font-semibold text-foreground backdrop-blur-sm border border-border/40">
        {children}
      </span>
    </span>
  )
}
