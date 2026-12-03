import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'

import { PHOTOS, type PhotoKey } from '../content'
import { faDigits } from '../lib/format'
import { IconButton } from './Button'
import { useFocusTrap } from './Modal'

/** Full-screen image viewer. Arrow keys step, Escape closes, focus returns to the opener. */
export function Lightbox({ photos, index, onIndex, onClose, title }: { photos: PhotoKey[]; index: number | null; onIndex: (i: number) => void; onClose: () => void; title: string }) {
  return createPortal(
    <AnimatePresence>{index !== null && <Panel {...{ photos, index, onIndex, onClose, title }} />}</AnimatePresence>,
    document.body,
  )
}

function Panel({ photos, index, onIndex, onClose, title }: { photos: PhotoKey[]; index: number; onIndex: (i: number) => void; onClose: () => void; title: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useFocusTrap(true, ref, onClose)
  const step = (d: number) => onIndex((index + d + photos.length) % photos.length)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') step(1)
      if (e.key === 'ArrowRight') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })
  const p = PHOTOS[photos[index]]
  return (
    <motion.div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={`${title}: تصویر ${faDigits(String(index + 1))} از ${faDigits(String(photos.length))}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="on-dark fixed inset-0 z-[85] flex flex-col bg-night/95 text-white backdrop-blur"
    >
      <div className="flex h-20 items-center justify-between px-5 md:px-10">
        <p className="text-sm text-night-muted tabular-nums">
          {faDigits(String(index + 1))} / {faDigits(String(photos.length))}
        </p>
        <IconButton tone="glass" aria-label="بستن" onClick={onClose} data-autofocus>
          <X className="size-5" />
        </IconButton>
      </div>
      <div className="relative flex flex-1 items-center justify-center px-5 pb-6 md:px-24">
        <AnimatePresence mode="wait">
          <motion.img
            key={p.src}
            src={p.src}
            alt={p.alt}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="photo-grade max-h-[calc(100svh-10rem)] w-auto max-w-full rounded-[var(--radius-md)] object-contain"
          />
        </AnimatePresence>
        <p className="sr-only" aria-live="polite">
          {p.alt}
        </p>
      </div>
      <div className="flex items-center justify-center gap-3 pb-8">
        <IconButton tone="glass" aria-label="تصویر قبلی" onClick={() => step(-1)}>
          <ArrowRight className="size-4" />
        </IconButton>
        <IconButton tone="glass" aria-label="تصویر بعدی" onClick={() => step(1)}>
          <ArrowLeft className="size-4" />
        </IconButton>
      </div>
    </motion.div>
  )
}
