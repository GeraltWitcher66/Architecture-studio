import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router'

import { cx } from '../lib/cx'

/** The studio's signature label: `{  EXPLORE THE WORK  }`. Braces spread on hover. */
function Inner({ children }: { children: ReactNode }) {
  return (
    <>
      <span aria-hidden className="transition-transform duration-[var(--duration-base)] ease-[var(--ease-out-soft)] group-hover/br:-translate-x-1.5 group-focus-visible/br:-translate-x-1.5 group-data-[force=hover]/br:-translate-x-1.5 rtl:group-hover/br:translate-x-1.5 rtl:group-focus-visible/br:translate-x-1.5 rtl:group-data-[force=hover]/br:translate-x-1.5">
        {'{'}
      </span>
      <span className="label-track">{children}</span>
      <span aria-hidden className="transition-transform duration-[var(--duration-base)] ease-[var(--ease-out-soft)] group-hover/br:translate-x-1.5 group-focus-visible/br:translate-x-1.5 group-data-[force=hover]/br:translate-x-1.5 rtl:group-hover/br:-translate-x-1.5 rtl:group-focus-visible/br:-translate-x-1.5 rtl:group-data-[force=hover]/br:-translate-x-1.5">
        {'}'}
      </span>
    </>
  )
}

const cls = (tone: 'ink' | 'light', className?: string) =>
  cx(
    'group/br inline-flex min-h-10 items-center gap-6 text-[15px] font-medium transition-colors duration-[var(--duration-fast)] disabled:pointer-events-none disabled:opacity-40 data-[force=focus]:outline-2 data-[force=focus]:outline-offset-3',
    tone === 'ink' ? 'text-ink data-[force=focus]:outline-ink' : 'on-dark text-white data-[force=focus]:outline-signal',
    className,
  )

export function BracketLink({ tone = 'ink', force, className, children, ...rest }: LinkProps & { tone?: 'ink' | 'light'; force?: 'hover' | 'focus' }) {
  return (
    <Link data-force={force} className={cls(tone, className)} {...rest}>
      <Inner>{children}</Inner>
    </Link>
  )
}

export function BracketButton({ tone = 'ink', force, className, children, type = 'button', ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { tone?: 'ink' | 'light'; force?: 'hover' | 'focus' }) {
  return (
    <button type={type} data-force={force} className={cls(tone, className)} {...rest}>
      <Inner>{children}</Inner>
    </button>
  )
}

/** Non-interactive bracket label for section eyebrows. */
export function BracketLabel({ children, tone = 'ink', className, as: Tag = 'p' }: { children: ReactNode; tone?: 'ink' | 'light'; className?: string; as?: 'p' | 'h2' | 'span' }) {
  return (
    <Tag className={cx('inline-flex items-center gap-6 text-[15px] font-medium', tone === 'ink' ? 'text-ink' : 'text-white', className)}>
      <span aria-hidden>{'{'}</span>
      <span className="label-track">{children}</span>
      <span aria-hidden>{'}'}</span>
    </Tag>
  )
}
