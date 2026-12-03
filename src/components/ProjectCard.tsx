import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'

import type { Project } from '../content'
import { cx } from '../lib/cx'
import { faDigits, formatNumber } from '../lib/format'
import { Tag } from './Chip'
import { Photo } from './Photo'
import { SaveButton } from './SaveButton'

/** Grid card: photo, index, name, place and year. The whole card is a link. */
export function ProjectCard({ project, size = 'md', force, className }: { project: Project; size?: 'md' | 'lg'; force?: 'hover' | 'focus'; className?: string }) {
  return (
    <article data-force={force} className={cx('group/card relative flex flex-col', className)}>
      <div className="relative overflow-hidden rounded-[var(--radius-md)]">
        <Photo
          photo={project.cover}
          alt=""
          grade
          className={cx('w-full', size === 'lg' ? 'aspect-[4/3]' : 'aspect-[5/4]')}
          imgClassName="transition-transform duration-[900ms] ease-[var(--ease-out-soft)] group-hover/card:scale-[1.04] group-data-[force=hover]/card:scale-[1.04]"
        />
        <div className="absolute top-3 start-3 flex gap-2">
          <Tag tone={project.status === 'تکمیلشده' ? 'ink' : 'signal'} size="sm">
            {project.status}
          </Tag>
        </div>
        <div className="absolute top-3 end-3 z-10">
          <SaveButton slug={project.slug} name={project.name} tone="glass" />
        </div>
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-[12px] text-muted tabular-nums">
            {project.index} <span className="mx-1">/</span> {project.typology}
          </p>
          <h3 className="mt-1 font-display text-[clamp(1.3rem,1.2rem+0.7vw,1.75rem)]">
            <Link to={`/work/${project.slug}`} className="inline-flex min-h-10 items-center after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
              {project.name}
            </Link>
          </h3>
          <p className="mt-1.5 text-sm text-muted">
            {project.city}، {project.country} <span className="mx-1">/</span> {faDigits(String(project.year))} <span className="mx-1">/</span> {formatNumber(project.area)} متر مربع
          </p>
        </div>
        <span
          aria-hidden
          className="round mt-1 inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-line-strong transition-colors duration-[var(--duration-fast)] group-hover/card:border-ink group-hover/card:bg-ink group-hover/card:text-paper group-has-[a:focus-visible]/card:border-ink group-has-[a:focus-visible]/card:bg-ink group-has-[a:focus-visible]/card:text-paper group-data-[force=hover]/card:bg-ink group-data-[force=hover]/card:text-paper"
        >
          <ArrowUpRight className="size-4 rtl:-scale-x-100" />
        </span>
      </div>
      <span aria-hidden className="pointer-events-none absolute -inset-2 rounded-[var(--radius-lg)] outline-2 outline-offset-0 outline-transparent group-has-[a:focus-visible]/card:outline-ink group-data-[force=focus]/card:outline-ink" />
    </article>
  )
}

/** Index-table row for the list view of /work. */
export function ProjectRow({ project }: { project: Project }) {
  return (
    <li className="group/row relative grid grid-cols-[3rem_1fr_auto] items-center gap-4 border-b border-line py-5 md:grid-cols-[4rem_1.4fr_1fr_1fr_6rem_auto]">
      <span className="text-[13px] text-muted tabular-nums">{project.index}</span>
      <h3 className="font-display text-[clamp(1.2rem,1.1rem+0.8vw,1.8rem)]">
        <Link to={`/work/${project.slug}`} className="inline-flex min-h-10 items-center after:absolute after:inset-0 after:content-[''] group-hover/row:underline focus-visible:outline-none">
          {project.name}
        </Link>
      </h3>
      <span className="hidden text-sm text-muted md:block">{project.typology}</span>
      <span className="hidden text-sm text-muted md:block">
        {project.city}، {project.country}
      </span>
      <span className="hidden text-sm text-muted tabular-nums md:block">{faDigits(String(project.year))}</span>
      <span className="relative z-10">
        <SaveButton slug={project.slug} name={project.name} />
      </span>
      <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[var(--radius-xs)] outline-2 outline-transparent group-has-[a:focus-visible]/row:outline-ink" />
    </li>
  )
}
