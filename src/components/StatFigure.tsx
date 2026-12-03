import { cx } from '../lib/cx'
import { CountUp } from './CountUp'

/** A giant number with its unit set as a superscript and a short bar beneath. */
export function StatFigure({ value, unit, label, size = 'xl', tone = 'ink', bar = true, className }: { value: number; unit?: string; label?: string; size?: 'md' | 'lg' | 'xl'; tone?: 'ink' | 'light'; bar?: boolean; className?: string }) {
  return (
    <figure className={cx('flex flex-col', tone === 'ink' ? 'text-ink' : 'text-white', className)}>
      <div className="relative inline-flex items-start self-start">
        <span
          className={cx(
            'font-figure',
            size === 'xl' && 'text-[clamp(7rem,3rem+13vw,15.5rem)]',
            size === 'lg' && 'text-[clamp(5rem,2rem+9vw,10rem)]',
            size === 'md' && 'text-[clamp(3rem,2rem+3vw,4.5rem)]',
          )}
        >
          <CountUp value={value} />
        </span>
        {unit && (
          <span className={cx('font-display', size === 'xl' ? 'mt-[0.1em] ms-2 text-[clamp(1.6rem,1rem+2.2vw,2.8rem)]' : size === 'lg' ? 'mt-[0.1em] ms-1.5 text-[clamp(1.3rem,1rem+1.6vw,2.2rem)]' : 'mt-1 ms-1 text-lg')}>
            {unit}
          </span>
        )}
        {bar && (
          <span
            aria-hidden
            className={cx('absolute start-[18%] h-[clamp(8px,1vw,14px)] w-[52%] bg-current', size === 'xl' ? '-bottom-[0.5em] text-[clamp(1.5rem,1rem+2vw,3rem)]' : '-bottom-6')}
          />
        )}
      </div>
      {label && <figcaption className={cx('font-display text-[clamp(1rem,0.8rem+0.6vw,1.35rem)]', size === 'xl' ? 'mt-[clamp(3rem,5vw,5.5rem)]' : 'mt-4')}>{label}</figcaption>}
    </figure>
  )
}
