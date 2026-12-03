import { ArrowRight, LoaderCircle } from 'lucide-react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router'

import { cx } from '../lib/cx'

export type ButtonVariant = 'solid' | 'outline' | 'ghost' | 'signal' | 'light' | 'outline-light'
export type ButtonSize = 'sm' | 'md' | 'lg'

/** `data-force="hover|focus|pressed"` pins a state (used by the style guide). */
const base =
  'round group/btn relative inline-flex select-none items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-medium transition-[background-color,color,border-color,transform,box-shadow] duration-[var(--duration-fast)] ease-[var(--ease-out-soft)] active:scale-[0.98] data-[force=pressed]:shadow-[inset_0_2px_6px_rgb(0_0_0/0.25)] data-[force=focus]:outline-2 data-[force=focus]:outline-offset-3 data-[force=focus]:outline-ink disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40'

const variants: Record<ButtonVariant, string> = {
  solid: 'bg-ink text-paper hover:bg-ink-2 data-[force=hover]:bg-ink-2 active:bg-black data-[force=pressed]:bg-black',
  outline: 'border border-ink text-ink hover:bg-ink hover:text-paper data-[force=hover]:bg-ink data-[force=hover]:text-paper',
  ghost: 'text-ink hover:bg-mist data-[force=hover]:bg-mist active:bg-line data-[force=pressed]:bg-line',
  signal: 'bg-signal text-ink hover:bg-[#f5d800] data-[force=hover]:bg-[#f5d800] active:bg-[#ebcf00] data-[force=pressed]:bg-[#ebcf00]',
  light: 'on-dark bg-paper text-ink hover:bg-signal data-[force=hover]:bg-signal data-[force=focus]:outline-signal',
  'outline-light': 'on-dark border border-white/60 text-white hover:bg-white hover:text-ink data-[force=hover]:bg-white data-[force=hover]:text-ink data-[force=focus]:outline-signal',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'h-10 px-4 text-[13px]',
  md: 'h-12 px-6 text-sm',
  lg: 'h-14 px-8 text-[15px]',
}

export function buttonClass(variant: ButtonVariant = 'solid', size: ButtonSize = 'md', className?: string) {
  return cx(base, variants[variant], sizes[size], className)
}

/** The arrow that slides on hover. It points the other way in a right-to-left page. */
export function ButtonArrow() {
  return (
    <ArrowRight
      className="size-4 transition-transform duration-[var(--duration-base)] ease-[var(--ease-out-soft)] group-hover/btn:translate-x-1 group-data-[force=hover]/btn:translate-x-1 rtl:-scale-x-100 rtl:group-hover/btn:-translate-x-1 rtl:group-data-[force=hover]/btn:-translate-x-1"
      aria-hidden
    />
  )
}

type Common = { variant?: ButtonVariant; size?: ButtonSize; icon?: ReactNode; iconRight?: ReactNode; force?: 'hover' | 'focus' | 'pressed' }

export function Button({
  variant = 'solid',
  size = 'md',
  loading = false,
  icon,
  iconRight,
  force,
  className,
  children,
  disabled,
  type = 'button',
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement> & { loading?: boolean }) {
  return (
    <button
      type={type}
      data-force={force}
      className={buttonClass(variant, size, className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? <LoaderCircle className="size-4 animate-spin" aria-hidden /> : icon}
      <span>{children}</span>
      {!loading && iconRight}
    </button>
  )
}

export function ButtonLink({ variant = 'solid', size = 'md', icon, iconRight, force, className, children, ...rest }: Common & LinkProps) {
  return (
    <Link data-force={force} className={buttonClass(variant, size, className)} {...rest}>
      {icon}
      <span>{children}</span>
      {iconRight}
    </Link>
  )
}

/** Round icon-only button. Always pass an aria-label. */
export function IconButton({
  className,
  tone = 'default',
  size = 'md',
  force,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  tone?: 'default' | 'ink' | 'glass' | 'bare'
  size?: 'sm' | 'md'
  force?: 'hover' | 'focus' | 'pressed'
  'aria-label': string
}) {
  return (
    <button
      type="button"
      data-force={force}
      className={cx(
        'round inline-flex shrink-0 items-center justify-center rounded-full transition-[background-color,color,border-color,transform] duration-[var(--duration-fast)] active:scale-95 data-[force=pressed]:scale-95 data-[force=focus]:outline-2 data-[force=focus]:outline-offset-3 disabled:pointer-events-none disabled:opacity-40',
        size === 'md' ? 'size-11' : 'size-10',
        tone === 'default' && 'border border-line-strong bg-paper text-ink hover:border-ink data-[force=hover]:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper data-[force=focus]:outline-ink',
        tone === 'ink' && 'bg-ink text-paper hover:bg-ink-2 data-[force=hover]:bg-ink-2 data-[force=focus]:outline-ink',
        tone === 'glass' && 'on-dark border border-white/20 bg-night/50 text-white backdrop-blur hover:bg-night/75 data-[force=hover]:bg-night/75 aria-pressed:bg-signal aria-pressed:text-ink data-[force=focus]:outline-signal',
        tone === 'bare' && 'text-current hover:bg-current/10 data-[force=hover]:bg-current/10',
        className,
      )}
      {...rest}
    />
  )
}
