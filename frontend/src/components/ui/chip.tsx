import { cva, type VariantProps } from 'class-variance-authority'
import * as React from 'react'

import { cn } from '@/lib/utils'

/**
 * Meta chip ("8 Weeks", "English").
 * Uses CSS custom properties via inline style so light-theme text is guaranteed black (#09090b).
 */
const CHIP_STYLES: Record<string, React.CSSProperties> = {
  default: {
    backgroundColor: 'var(--chip-default-bg)',
    borderColor: 'var(--chip-default-border)',
    color: 'var(--chip-default-fg)',
  },
  amber: {
    backgroundColor: 'var(--chip-amber-bg)',
    borderColor: 'var(--chip-amber-border)',
    color: 'var(--chip-amber-fg)',
  },
  blue: {
    backgroundColor: 'var(--chip-blue-bg)',
    borderColor: 'var(--chip-blue-border)',
    color: 'var(--chip-blue-fg)',
  },
  success: {
    backgroundColor: 'var(--chip-success-bg)',
    borderColor: 'var(--chip-success-border)',
    color: 'var(--chip-success-fg)',
  },
  danger: {
    backgroundColor: 'var(--chip-danger-bg)',
    borderColor: 'var(--chip-danger-border)',
    color: 'var(--chip-danger-fg)',
  },
  special: {
    backgroundColor: 'var(--chip-special-bg)',
    borderColor: 'var(--chip-special-border)',
    color: 'var(--chip-special-fg)',
  },
}

const chipVariants = cva('inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold leading-4 whitespace-nowrap', {
  variants: {
    tone: {
      default: '',
      amber: '',
      blue: '',
      success: '',
      danger: '',
      special: '',
    },
  },
  defaultVariants: { tone: 'default' },
})

function Chip({ className, tone, style, ...props }: React.ComponentProps<'span'> & VariantProps<typeof chipVariants>) {
  const t = tone ?? 'default'
  const toneStyle = CHIP_STYLES[t] ?? CHIP_STYLES.default
  return <span data-slot="chip" className={cn(chipVariants({ tone }), className)} style={{ ...toneStyle, ...style }} {...props} />
}

export { Chip, chipVariants }
