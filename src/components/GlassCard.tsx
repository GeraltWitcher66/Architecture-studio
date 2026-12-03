import type { HTMLAttributes } from 'react'

import { cx } from '../lib/cx'

/** Frosted panel that sits over photography. `tone="ash"` is the solid grey stat card. */
export function GlassCard({ tone = 'glass', className, ...rest }: HTMLAttributes<HTMLDivElement> & { tone?: 'glass' | 'ash' }) {
  return (
    <div
      className={cx(
        'rounded-[var(--radius-md)] p-5',
        tone === 'glass' ? 'glass' : 'bg-concrete text-white shadow-[var(--shadow-card)]',
        className,
      )}
      {...rest}
    />
  )
}
