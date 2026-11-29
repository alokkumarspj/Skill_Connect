import * as AccordionPrimitive from '@radix-ui/react-accordion'
import { Plus } from 'lucide-react'
import * as React from 'react'

import { cn } from '@/lib/utils'

/**
 * Accordion component for FAQs and collapsible course modules.
 * High-contrast, accessible cards in Montserrat typography with smooth expansion.
 */
function Accordion({ className, ...props }: React.ComponentProps<typeof AccordionPrimitive.Root>) {
  return <AccordionPrimitive.Root data-slot="accordion" className={cn('grid w-full gap-3', className)} {...props} />
}

function AccordionItem({ className, style, ...props }: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn(
        'overflow-hidden rounded-2xl border shadow-sm transition-colors duration-200',
        className,
      )}
      style={{
        backgroundColor: 'var(--accordion-bg)',
        borderColor: 'var(--accordion-border)',
        ...style,
      }}
      {...props}
    />
  )
}

function AccordionTrigger({ className, children, ...props }: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          'group flex min-h-14 flex-1 cursor-pointer items-center gap-3 px-5 py-4 text-left font-montserrat font-semibold tracking-[-0.02em] outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-inset sm:px-6 transition-colors',
          className,
        )}
        style={{ color: 'var(--foreground)' }}
        {...props}
      >
        <span className="flex-1" style={{ color: 'inherit' }}>{children}</span>
        <Plus className="size-4 shrink-0 transition-transform duration-300 group-data-[state=open]:rotate-45" style={{ color: 'var(--muted-foreground)' }} aria-hidden="true" />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

function AccordionContent({ className, children, ...props }: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="overflow-hidden motion-safe:data-[state=closed]:animate-accordion-up motion-safe:data-[state=open]:animate-accordion-down"
      {...props}
    >
      <div className={cn('px-5 pb-5 text-sm sm:text-base leading-relaxed tracking-[-0.015em] sm:px-6', className)} style={{ color: 'var(--muted-foreground)' }}>{children}</div>
    </AccordionPrimitive.Content>
  )
}

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger }
