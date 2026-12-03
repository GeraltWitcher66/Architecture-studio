import type { ButtonHTMLAttributes, ReactNode } from 'react'

import { cx } from '../lib/cx'

export type TagTone = 'signal' | 'outline' | 'ink' | 'flare' | 'glass' | 'mist'

const tagTones: Record<TagTone, string> = {
  signal: 'bg-signal text-ink border-signal',
  outline: 'border-ink text-ink bg-paper',
  ink: 'bg-ink text-paper border-ink',
  flare: 'bg-flare text-ink border-flare',
  glass: 'bg-white/12 text-white border-white/20 backdrop-blur',
  mist: 'bg-mist text-ink border-mist',
}

/** Small pill label ("Light first", "4.9 rating"). */
export function Tag({ tone = 'outline', className, children, size = 'md' }: { tone?: TagTone; className?: string; children: ReactNode; size?: 'sm' | 'md' }) {
  return (
    <span className={cx('round inline-flex items-center gap-1.5 rounded-full border font-medium whitespace-nowrap', size === 'md' ? 'h-8 px-3.5 text-[13px]' : 'h-6 px-2.5 text-[11px]', tagTones[tone], className)}>
      {children}
    </span>
  )
}

/** A toggleable filter chip with a count. */
export function Chip({
  active,
  count,
  force,
  className,
  children,
  tone = 'ink',
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean; count?: number; force?: 'hover' | 'focus'; tone?: 'ink' | 'light' }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      data-force={force}
      className={cx(
        'round inline-flex h-10 items-center gap-2 rounded-full border px-4 text-[14px] font-medium whitespace-nowrap transition-[background-color,color,border-color] duration-[var(--duration-fast)] data-[force=focus]:outline-2 data-[force=focus]:outline-offset-3 disabled:pointer-events-none disabled:opacity-40',
        tone === 'ink'
          ? active
            ? 'border-ink bg-ink text-paper'
            : 'border-line-strong text-ink hover:border-ink data-[force=hover]:border-ink data-[force=focus]:outline-ink'
          : active
            ? 'on-dark border-signal bg-signal text-ink'
            : 'on-dark border-white/25 text-white hover:border-white data-[force=hover]:border-white',
        className,
      )}
      {...rest}
    >
      {children}
      {count !== undefined && <span className={cx('text-[12px] tabular-nums', active ? 'opacity-70' : 'text-muted')}>{count}</span>}
    </button>
  )
}
