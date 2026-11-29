import * as React from 'react'
import { useInView } from 'motion/react'
import { cn } from '@/lib/utils'

type ParsedStat = {
  prefix: string
  target: number
  decimals: number
  useCommas: boolean
  suffix: string
}

function parseStatValue(raw: string): ParsedStat | null {
  const match = raw.match(/^([^\d-]*)(-?[\d,]+(?:\.\d+)?)(.*)$/)
  if (!match) return null
  const [, prefix, numStr, suffix] = match
  const useCommas = numStr.includes(',')
  const clean = numStr.replace(/,/g, '')
  const target = Number.parseFloat(clean)
  if (!Number.isFinite(target)) return null
  const dotIdx = clean.indexOf('.')
  const decimals = dotIdx === -1 ? 0 : clean.length - dotIdx - 1
  return { prefix, target, decimals, useCommas, suffix }
}

function formatStatNumber(value: number, decimals: number, useCommas: boolean): string {
  const fixed = value.toFixed(decimals)
  if (!useCommas) return fixed
  const [intPart, decPart] = fixed.split('.')
  const formattedInt = Number(intPart).toLocaleString('en-US')
  return decPart !== undefined ? `${formattedInt}.${decPart}` : formattedInt
}

function AnimatedStatValue({ value, duration = 1600 }: { value: string; duration?: number }) {
  const ref = React.useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })
  const parsed = React.useMemo(() => parseStatValue(value), [value])
  const [display, setDisplay] = React.useState<string>(() => {
    if (!parsed) return value
    return `${parsed.prefix}${formatStatNumber(0, parsed.decimals, parsed.useCommas)}${parsed.suffix}`
  })

  React.useEffect(() => {
    if (!parsed) {
      setDisplay(value)
      return
    }

    const prefersReduced =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      setDisplay(value)
      return
    }

    if (!isInView) return

    let rafId = 0
    const start = performance.now()

    const tick = (now: number) => {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      // Smooth ease-out cubic deceleration
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = parsed.target * eased
      setDisplay(`${parsed.prefix}${formatStatNumber(current, parsed.decimals, parsed.useCommas)}${parsed.suffix}`)

      if (progress < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        setDisplay(value)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [isInView, parsed, value, duration])

  return <span ref={ref}>{display}</span>
}

/**
 * Big numbers in a row, each with a short label: "15,000+ Active Learners".
 * Smoothly counts up when scrolled into view while respecting reduced-motion.
 */
export function StatStrip({ stats, className }: { stats: { value: string; label: string }[]; className?: string }) {
  return (
    <dl className={cn('grid grid-cols-2 gap-y-8 sm:flex sm:divide-x sm:divide-card-edge', className)}>
      {stats.map((s) => (
        <div key={s.label} className="flex flex-col-reverse gap-1 sm:flex-1 sm:px-6 sm:first:pl-0 sm:last:pr-0">
          <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">{s.label}</dt>
          <dd className="font-mono text-3xl font-bold tracking-tight tabular-nums sm:text-4xl">
            <AnimatedStatValue value={s.value} />
          </dd>
        </div>
      ))}
    </dl>
  )
}
