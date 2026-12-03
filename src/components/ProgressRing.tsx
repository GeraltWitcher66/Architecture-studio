import { cx } from '../lib/cx'

/** A thin ring that fills as `value` goes 0 → 1, with an optional "1/5" label. */
export function ProgressRing({ value, label, tone = 'light', size = 18, className }: { value: number; label?: string; tone?: 'light' | 'ink'; size?: number; className?: string }) {
  const r = 8
  const c = 2 * Math.PI * r
  return (
    <span className={cx('inline-flex items-center gap-2 text-[11px] tabular-nums', tone === 'light' ? 'text-white' : 'text-muted', className)}>
      {label}
      <svg viewBox="0 0 20 20" width={size} height={size} aria-hidden className="-rotate-90">
        <circle cx="10" cy="10" r={r} fill="none" stroke="currentColor" strokeOpacity=".25" strokeWidth="1.6" />
        <circle
          cx="10"
          cy="10"
          r={r}
          fill="none"
          stroke={tone === 'light' ? '#7cc7ff' : 'currentColor'}
          strokeWidth="1.6"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - Math.max(0, Math.min(1, value)))}
          strokeLinecap="round"
          className="transition-[stroke-dashoffset] duration-[var(--duration-slow)] ease-[var(--ease-out-soft)]"
        />
      </svg>
    </span>
  )
}
