import { Slot, Slottable } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { ArrowUpRight } from 'lucide-react'
import * as React from 'react'

import { cn } from '@/lib/utils'

/**
 * SkillConnect high-contrast buttons with asymmetric accents.
 *
 * Uses inline `style` via CSS custom properties (--btn-*-bg / --btn-*-fg)
 * to guarantee background and text contrast across light and dark themes,
 * independent of Tailwind `dark:` class resolution or `asChild` Slot merging.
 *
 */

const VARIANT_STYLES: Record<string, React.CSSProperties> = {
  soft: {
    backgroundColor: 'var(--btn-soft-bg)',
    color: 'var(--btn-soft-fg)',
  },
  solid: {
    backgroundColor: 'var(--btn-solid-bg)',
    color: 'var(--btn-solid-fg)',
  },
  outline: {
    backgroundColor: 'var(--btn-outline-bg)',
    borderColor: 'var(--btn-outline-border)',
    color: 'var(--btn-outline-fg)',
  },
  muted: {
    backgroundColor: 'var(--btn-muted-bg)',
    color: 'var(--btn-muted-fg)',
  },
  ghost: {
    color: 'var(--btn-ghost-fg)',
  },
  danger: {
    backgroundColor: 'var(--btn-danger-bg)',
    color: 'var(--btn-danger-fg)',
  },
}

const buttonVariants = cva(
  "group inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 text-sm font-medium whitespace-nowrap transition-all duration-200 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 hover:-translate-y-0.5 active:translate-y-0",
  {
    variants: {
      variant: {
        soft: 'rounded-md font-semibold border border-border/60 hover:shadow-sm',
        solid: 'btn-asym shadow-md hover:shadow-lg hover:opacity-95 font-semibold',
        outline: 'btn-asym-mirror border shadow-sm hover:shadow-md hover:!border-orange-500/50 font-semibold',
        muted: 'rounded-md font-montserrat hover:opacity-90',
        ghost: 'rounded-md hover:bg-accent',
        danger: 'rounded-md font-semibold hover:opacity-90',
      },
      size: {
        sm: 'h-8 gap-1.5 px-3',
        md: 'h-9 px-4',
        lg: 'h-10 px-6',
        icon: 'size-9',
      },
    },
    defaultVariants: {
      variant: 'soft',
      size: 'md',
    },
  },
)

type ButtonProps = React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
    /** An icon after the label, tucked in with -ml-1. `solid` defaults to ArrowUpRight; pass null to drop it. */
    iconRight?: React.ReactNode
  }

const SlottableNode = Slottable as unknown as React.ComponentType<{ children?: React.ReactNode }>

function Button({ className, variant, size, asChild = false, iconRight, style, children, ...props }: ButtonProps) {
  const Comp = (asChild ? Slot : 'button') as React.ElementType
  const icon = iconRight === undefined && variant === 'solid' && size !== 'icon' ? <ArrowUpRight /> : iconRight

  const v = variant ?? 'soft'
  const variantStyle = VARIANT_STYLES[v] ?? VARIANT_STYLES.soft
  const mergedStyle = { ...variantStyle, ...style }

  return (
    <Comp data-slot="button" className={cn(buttonVariants({ variant, size }), className)} style={mergedStyle} {...props}>
      <SlottableNode>{children}</SlottableNode>
      {icon ? (
        <span aria-hidden="true" className="-ml-1 inline-flex transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" style={{ color: 'inherit' }}>
          {icon}
        </span>
      ) : null}
    </Comp>
  )
}

export { Button, buttonVariants }
