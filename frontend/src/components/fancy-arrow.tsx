import * as React from 'react'
import { cn } from '@/lib/utils'

/**
 * Hand-drawn playful looping arrow pointing down-right toward the CTA.
 * Clean, organic SVG with balanced stroke and arrowhead.
 */
export function FancyArrow({ className, ...props }: React.ComponentProps<'svg'>) {
  return (
    <svg
      width="110"
      height="65"
      viewBox="0 0 110 65"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn('text-orange-500 dark:text-orange-400', className)}
      {...props}
    >
      {/* Looping graceful curve */}
      <path
        d="M 8,14 C 30,3 52,2 64,18 C 72,29 60,42 49,36 C 40,29 48,15 70,25 C 84,32 94,45 102,54"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Arrowhead */}
      <path
        d="M 88,54 L 103,55 L 102,40"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
