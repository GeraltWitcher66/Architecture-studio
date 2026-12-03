import { cx } from '../lib/cx'

/** The tiny line-and-markers chart in the glass project card. Decorative. */
export function Sparkline({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 48" aria-hidden className={cx('h-12 w-30', className)}>
      <path d="M4 44 L44 18 L68 18" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="1.2" />
      <path d="M68 18 L104 18" fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="1.2" strokeDasharray="3 3" />
      <circle cx="4" cy="44" r="3" fill="none" stroke="#fff" strokeOpacity=".8" />
      <circle cx="44" cy="18" r="3" fill="none" stroke="#fff" strokeOpacity=".8" />
      <rect x="110" y="2" width="3" height="18" rx="1.5" fill="#ffe500" />
      <rect x="110" y="26" width="3" height="18" rx="1.5" fill="#32d39a" />
    </svg>
  )
}
