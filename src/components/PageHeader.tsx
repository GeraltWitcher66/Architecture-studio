import type { ReactNode } from 'react'

import { cx } from '../lib/cx'
import { BracketLabel } from './BracketLink'

/** Page opener: bracket eyebrow, two-line display title (ink + ash), optional intro and aside. */
export function PageHeader({ eyebrow, title, intro, aside, className }: { eyebrow: string; title: [string, string] | [string]; intro?: ReactNode; aside?: ReactNode; className?: string }) {
  return (
    <header className={cx('container-page grid gap-10 border-b border-line pt-14 pb-14 md:pt-20 md:pb-20 lg:grid-cols-[1.4fr_1fr] lg:gap-16', className)}>
      <div>
        <BracketLabel>{eyebrow}</BracketLabel>
        <h1 className="mt-8 font-display text-[clamp(2.75rem,1.4rem+5vw,6rem)] text-balance">
          <span className="block">{title[0]}</span>
          {title[1] && <span className="block text-ash">{title[1]}</span>}
        </h1>
      </div>
      {(intro || aside) && (
        <div className="flex flex-col justify-end gap-6">
          {intro && <p className="max-w-xl text-[17px] leading-relaxed text-muted text-pretty">{intro}</p>}
          {aside}
        </div>
      )}
    </header>
  )
}

/** In-page section title with an optional action on the right. */
export function SectionHeading({ title, action, eyebrow, tone = 'ink', id, className }: { title: string; action?: ReactNode; eyebrow?: string; tone?: 'ink' | 'light'; id?: string; className?: string }) {
  return (
    <div className={cx('flex flex-wrap items-end justify-between gap-6', className)}>
      <div>
        {eyebrow && <BracketLabel tone={tone}>{eyebrow}</BracketLabel>}
        <h2 id={id} className={cx('font-display text-[clamp(2.25rem,1.4rem+3vw,4.25rem)]', eyebrow && 'mt-6', tone === 'light' && 'text-white')}>
          {title}
        </h2>
      </div>
      {action}
    </div>
  )
}
