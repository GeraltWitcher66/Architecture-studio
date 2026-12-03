import { X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useRef } from 'react'
import { createPortal } from 'react-dom'
import { Link, NavLink } from 'react-router'

import { NAV, SITE } from '../content'
import { useSaved } from '../lib/saved'
import { faDigits } from '../lib/format'
import { cx } from '../lib/cx'
import { ButtonLink, IconButton } from './Button'
import { useFocusTrap } from './Modal'
import { Spark } from './Spark'
import { Wordmark } from './Wordmark'

/** Full-screen black menu, opened by the three-line button. */
export function MenuOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  return createPortal(<AnimatePresence>{open && <Panel onClose={onClose} />}</AnimatePresence>, document.body)
}

function Panel({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const { saved } = useSaved()
  useFocusTrap(true, ref, onClose)
  return (
    <motion.div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label="منوی سایت"
      initial={{ clipPath: 'inset(0 0 100% 0)' }}
      animate={{ clipPath: 'inset(0 0 0% 0)' }}
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}
      className="on-dark fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-night text-white"
    >
      <div className="container-page flex h-20 shrink-0 items-center justify-between">
        <Wordmark tone="light" />
        <IconButton tone="glass" aria-label="بستن منو" onClick={onClose}>
          <X className="size-5" />
        </IconButton>
      </div>
      <div className="container-page grid flex-1 gap-12 pt-6 pb-10 lg:grid-cols-[1.6fr_1fr]">
        <nav aria-label="اصلی">
          <ul className="flex flex-col">
            {[{ to: '/', label: 'خانه' }, ...NAV].map((n, i) => (
              <motion.li
                key={n.to}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18 + i * 0.04, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="border-b border-night-line"
              >
                <NavLink
                  to={n.to}
                  end={n.to === '/'}
                  onClick={onClose}
                  className={({ isActive }) =>
                    cx(
                      'group/mi flex items-baseline gap-5 py-3 font-display text-[clamp(2rem,1.5rem+3vw,4rem)] transition-colors hover:text-signal',
                      isActive ? 'text-signal' : 'text-white',
                    )
                  }
                >
                  <span className="font-sans text-[13px] tracking-normal text-night-muted tabular-nums">{faDigits(String(i).padStart(2, '0'))}</span>
                  {n.label}
                </NavLink>
              </motion.li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col justify-end gap-10">
          <ButtonLink to="/work?saved=1" variant="outline-light" onClick={onClose} className="self-start">
            پروژه‌های ذخیره‌شده ({faDigits(String(saved.length))})
          </ButtonLink>
          {SITE.offices.map((o) => (
            <div key={o.city}>
              <p className="flex items-center gap-2 label-track text-night-muted">
                <Spark className="size-4" /> {o.city}
              </p>
              <address className="mt-3 text-[15px] leading-relaxed text-white not-italic">
                {o.lines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
            </div>
          ))}
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
            <a href={`mailto:${SITE.email}`} className="link-underline inline-flex min-h-10 items-center">
              {SITE.email}
            </a>
            <Link to="/styleguide" onClick={onClose} className="link-underline inline-flex min-h-10 items-center text-night-muted hover:text-white">
              راهنمای سبک
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
