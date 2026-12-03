import { motion } from 'motion/react'
import type { Project } from '../content'
import { cx } from '../lib/cx'
import { BracketLink } from './BracketLink'

const toneClass: Record<Project['tone'], string> = {
  signal: 'bg-signal text-ink',
  flare: 'bg-flare text-ink',
  ash: 'bg-[#d8d8d6] text-ink',
}

/** The bold project card: "خانه ۰۱ / توکیو، ژاپن ۲۰۲۶ / خانه بتنی". */
export function ProjectPlate({ project, force, className, interactive = true }: { project: Project; force?: 'hover' | 'focus'; className?: string; interactive?: boolean }) {
  const [a, b] = project.kind.split(' ')
  return (
    <div className={cx('relative flex aspect-square flex-col items-center rounded-[var(--radius-lg)] [container-type:inline-size] px-[6%] pt-[7%] pb-[6%] shadow-[var(--shadow-card)]', toneClass[project.tone], className)}>
      <span aria-hidden className="round absolute top-[5%] end-[5%] size-[clamp(8px,0.8vw,12px)] rounded-full bg-ink" />
      <p className="w-full text-center font-display text-[clamp(1.1rem,9.4cqw,3.15rem)] leading-[1.25]">
        <span className="block">
          {project.noun} {project.index}
        </span>
        <span className="flex justify-center gap-[0.5em]">
          <span>
            {project.city}، {project.country}
          </span>
          <span>{project.year.toLocaleString('fa-IR', { useGrouping: false })}</span>
        </span>
        <span className="block">{a}</span>
        <span className="block">{b}</span>
      </p>
      <div className="mt-auto">
        {interactive ? (
          <BracketLink to={`/work/${project.slug}`} force={force} aria-label={`دیدن پروژه: ${project.name}`} className="text-[13px]">
            دیدن پروژه
          </BracketLink>
        ) : null}
      </div>
    </div>
  )
}

/**
 * Two plates stacked: the front one links to its project, the one peeking out
 * behind is a button that brings it to the front.
 */
export function ProjectStack({ front, back, onBringForward, className }: { front: Project; back: Project; onBringForward: () => void; className?: string }) {
  return (
    <div className={cx('relative', className)}>
      <div className="absolute inset-0 translate-y-[22%] -translate-x-[16%] rtl:translate-x-[16%]">
        <motion.button
          key={`back-${back.slug}`}
          type="button"
          onClick={onBringForward}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ x: 10 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="block size-full rounded-[var(--radius-lg)] text-start focus-visible:outline-offset-4"
        >
          <span className="sr-only">نمایش {back.name}</span>
          <span aria-hidden className="block size-full">
            <ProjectPlate project={back} interactive={false} className="size-full" />
          </span>
        </motion.button>
      </div>
      <motion.div key={`front-${front.slug}`} initial={{ opacity: 0, y: 24, rotate: -1.5 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="relative">
        <ProjectPlate project={front} />
      </motion.div>
    </div>
  )
}
