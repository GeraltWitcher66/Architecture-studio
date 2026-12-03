import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

export function EmptyState({ title, body, action, className }: { title: string; body?: ReactNode; action?: ReactNode; className?: string }) {
  return (
    <div className={cx('flex flex-col items-center rounded-[var(--radius-lg)] border border-dashed border-line-strong px-6 py-16 text-center', className)}>
      <svg viewBox="0 0 24 24" aria-hidden className="size-9 text-ash">
        <rect x="7" y="3" width="10" height="13" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <rect x="2" y="18" width="20" height="3" fill="currentColor" />
      </svg>
      <h2 className="mt-5 font-display text-[1.75rem]">{title}</h2>
      {body && <p className="mt-2 max-w-md text-[15px] text-muted">{body}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}
