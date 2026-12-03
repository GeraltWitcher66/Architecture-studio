import type { ButtonHTMLAttributes } from 'react'

import { cx } from '../lib/cx'

/** The three-line menu trigger. `size="hero"` is the oversized one on the home page. */
export function MenuButton({
  open,
  size = 'sm',
  tone = 'ink',
  force,
  className,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { open: boolean; size?: 'sm' | 'hero'; tone?: 'ink' | 'light'; force?: 'hover' | 'focus' }) {
  const hero = size === 'hero'
  return (
    <button
      type="button"
      aria-label={open ? 'بستن منو' : 'باز کردن منو'}
      aria-expanded={open}
      aria-haspopup="dialog"
      data-force={force}
      className={cx(
        'group/menu relative inline-flex shrink-0 flex-col items-start justify-center data-[force=focus]:outline-2 data-[force=focus]:outline-offset-3',
        hero ? 'h-16 w-[clamp(84px,8vw,116px)] gap-[clamp(14px,1.4vw,20px)]' : 'size-11 items-center gap-[5px] rounded-full',
        tone === 'ink' ? 'text-ink data-[force=focus]:outline-ink' : 'on-dark text-white data-[force=focus]:outline-signal',
        className,
      )}
      {...rest}
    >
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          aria-hidden
          className={cx(
            'block bg-current transition-[width,transform] duration-[var(--duration-base)] ease-[var(--ease-out-soft)]',
            hero ? 'h-[3px] w-full group-hover/menu:last:w-2/3 group-data-[force=hover]/menu:last:w-2/3' : 'h-[1.5px] w-5 group-hover/menu:last:w-3 group-data-[force=hover]/menu:last:w-3',
          )}
        />
      ))}
    </button>
  )
}
