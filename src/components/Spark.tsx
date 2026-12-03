import { cx } from '../lib/cx'

/** The orange eight-point spark that separates marquee items. Decorative. */
export function Spark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cx('size-5 shrink-0 text-flare', className)}>
      <g fill="currentColor">
        {[0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5].map((r) => (
          <path key={r} d="M11.1 0h1.8l-.4 24h-1z" transform={`rotate(${r} 12 12)`} />
        ))}
      </g>
      <circle cx="12" cy="12" r="2.6" fill="currentColor" />
    </svg>
  )
}
