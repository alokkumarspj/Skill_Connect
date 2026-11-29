import * as React from 'react'

import { cn } from '@/lib/utils'

/**
 * Highlight phrase: warm Montserrat phrase per paragraph, guiding the eye
 * to key focal points with tasteful typographic contrast.
 */
function Highlight({ className, ...props }: React.ComponentProps<'span'>) {
  return <span data-slot="highlight" className={cn('highlight', className)} {...props} />
}

export { Highlight }
