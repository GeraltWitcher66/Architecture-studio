import { Plus } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useId, useState, type ReactNode } from 'react'

import { cx } from '../lib/cx'

export type AccordionItem = { id: string; title: ReactNode; meta?: ReactNode; body: ReactNode }

/** Disclosure list. One open at a time unless `multiple`. */
export function Accordion({ items, defaultOpen, multiple = false, className }: { items: AccordionItem[]; defaultOpen?: string; multiple?: boolean; className?: string }) {
  const [open, setOpen] = useState<string[]>(defaultOpen ? [defaultOpen] : [])
  const base = useId()
  const toggle = (id: string) => setOpen((o) => (o.includes(id) ? o.filter((x) => x !== id) : multiple ? [...o, id] : [id]))
  return (
    <ul className={cx('border-t border-line', className)}>
      {items.map((it) => {
        const isOpen = open.includes(it.id)
        return (
          <li key={it.id} className="border-b border-line">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${base}-${it.id}`}
                onClick={() => toggle(it.id)}
                className="group/acc flex min-h-16 w-full items-center gap-6 py-5 text-start"
              >
                <span className="flex-1 font-display text-[clamp(1.1rem,1rem+0.7vw,1.5rem)] leading-[1.6]">{it.title}</span>
                {it.meta && <span className="hidden text-sm text-muted sm:block">{it.meta}</span>}
                <span
                  aria-hidden
                  className={cx(
                    'round inline-flex size-10 shrink-0 items-center justify-center rounded-full border transition-[transform,background-color,color,border-color] duration-[var(--duration-base)] ease-[var(--ease-out-soft)]',
                    isOpen ? 'rotate-45 border-ink bg-ink text-paper' : 'border-line-strong group-hover/acc:border-ink',
                  )}
                >
                  <Plus className="size-4" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${base}-${it.id}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pb-7 pe-16 text-[15px] leading-relaxed text-muted">{it.body}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        )
      })}
    </ul>
  )
}
