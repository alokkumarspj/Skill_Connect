import { cn } from '@/lib/utils'

/**
 * Page background: SVG with warm ambient glow and faint hexagons, centred at the top.
 * - Light mode inverts with hue-rotate(180deg) to keep warm tones.
 * - In dark mode, it renders the authentic near-black honeycomb.
 * - Handled by the `.chai-backdrop` component CSS for 100% reliable rendering.
 */
export function Backdrop({ src = '/brand/background.svg', className }: { src?: string; className?: string }) {
  return (
    <img
      data-chai-backdrop=""
      src={src}
      alt=""
      aria-hidden="true"
      fetchpriority="high"
      decoding="async"
      className={cn('chai-backdrop', className)}
    />
  )
}
