import { Check } from 'lucide-react'
import { useState } from 'react'

import { Accordion } from '../components/Accordion'
import { BracketLabel } from '../components/BracketLink'
import { ButtonArrow, ButtonLink } from '../components/Button'
import { PageHeader, SectionHeading } from '../components/PageHeader'
import { Spark } from '../components/Spark'
import { FAQS, HOME, PROCESS, SERVICES } from '../content'
import { cx } from '../lib/cx'
import { pad2 } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Services() {
  useDocumentTitle('خدمات')
  const [stage, setStage] = useState(0)
  return (
    <>
      <PageHeader
        eyebrow="خدمات"
        title={['از نخستین طرح', 'تا آخرین کلید']}
        intro="یک تیم از امکان‌سنجی تا تحویل. در مرحله‌های روشن کار می‌کنیم، هر مرحله با حق‌الزحمه ثابتی که پیش از شروع توافق می‌شود؛ پس همیشه می‌دانید قدم بعدی چیست و چه هزینه‌ای دارد."
        aside={
          <ButtonLink to="/contact" iconRight={<ButtonArrow />} className="self-start">
            {HOME.cta.button}
          </ButtonLink>
        }
      />
      <section aria-labelledby="disciplines" className="container-page py-16">
        <h2 id="disciplines" className="sr-only">
          رشته‌ها
        </h2>
        <ul className="grid gap-4 md:grid-cols-2">
          {SERVICES.map((s, i) => (
            <li key={s.title} className={cx('flex flex-col gap-8 rounded-[var(--radius-lg)] p-8', i === 0 ? 'on-dark bg-night text-white' : 'bg-mist')}>
              <div className="flex items-start justify-between">
                <h3 className="font-display text-[clamp(1.8rem,1.5rem+1.2vw,2.6rem)]">{s.title}</h3>
                <span className={cx('text-sm tabular-nums', i === 0 ? 'text-night-muted' : 'text-muted')}>{pad2(i + 1)}</span>
              </div>
              <p className={cx('max-w-md text-[16px] leading-relaxed', i === 0 ? 'text-white/85' : 'text-muted')}>{s.body}</p>
              <ul className="grid gap-2 sm:grid-cols-2">
                {s.items.map((it) => (
                  <li key={it} className="flex items-center gap-2 text-[15px]">
                    <Check className={cx('size-4 shrink-0', i === 0 ? 'text-signal' : 'text-ink')} aria-hidden /> {it}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="process" className="border-y border-line">
        <div className="container-page grid gap-12 py-20 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionHeading id="process" eyebrow="فرآیند" title="شش مرحله" />
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-muted">یک مرحله را انتخاب کنید تا ببینید در آن چه می‌گذرد و معمولاً چقدر طول می‌کشد.</p>
          </div>
          <div className="grid gap-8 md:grid-cols-[14rem_1fr]">
            <ol role="tablist" aria-label="مرحله‌ها" aria-orientation="vertical" className="flex gap-1 overflow-x-auto md:flex-col">
              {PROCESS.map((p, i) => (
                <li key={p.title} role="presentation">
                  <button
                    type="button"
                    role="tab"
                    id={`stage-tab-${i}`}
                    aria-selected={stage === i}
                    aria-controls="stage-panel"
                    tabIndex={stage === i ? 0 : -1}
                    onClick={() => setStage(i)}
                    onKeyDown={(e) => {
                      const d = e.key === 'ArrowDown' || e.key === 'ArrowLeft' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowRight' ? -1 : 0
                      if (!d) return
                      e.preventDefault()
                      const n = (i + d + PROCESS.length) % PROCESS.length
                      setStage(n)
                      document.getElementById(`stage-tab-${n}`)?.focus()
                    }}
                    className={cx('flex h-12 w-full items-center gap-3 rounded-full px-4 text-start text-[15px] whitespace-nowrap transition-colors', stage === i ? 'bg-ink text-paper' : 'text-muted hover:bg-mist hover:text-ink')}
                  >
                    <span className={cx('text-[12px] tabular-nums', stage === i ? 'text-signal' : '')}>{pad2(i + 1)}</span>
                    {p.title}
                  </button>
                </li>
              ))}
            </ol>
            <div id="stage-panel" role="tabpanel" aria-labelledby={`stage-tab-${stage}`} className="flex min-h-72 flex-col justify-between rounded-[var(--radius-lg)] bg-signal p-8">
              <div className="flex items-center justify-between">
                <BracketLabel>{`مرحله ${pad2(stage + 1)}`}</BracketLabel>
                <Spark className="size-6 text-ink" />
              </div>
              <div>
                <h3 className="font-display text-[clamp(2.2rem,2rem+1.6vw,3.4rem)]">{PROCESS[stage].title}</h3>
                <p className="mt-3 max-w-lg text-[17px] leading-relaxed">{PROCESS[stage].body}</p>
                <p className="mt-5 text-sm font-medium">معمولاً {PROCESS[stage].weeks}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="faq" className="container-page grid gap-12 py-20 lg:grid-cols-[1fr_1.6fr]">
        <SectionHeading id="faq" eyebrow="پرسش‌ها" title="دستمزد و زمان" />
        <Accordion items={FAQS.map((f, i) => ({ id: `faq-${i}`, title: f.q, body: f.a }))} defaultOpen="faq-0" />
      </section>
    </>
  )
}
