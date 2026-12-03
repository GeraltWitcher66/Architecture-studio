import { ArrowLeft, ArrowRight, Expand } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router'

import { BracketLabel, BracketLink } from '../components/BracketLink'
import { ButtonArrow, ButtonLink } from '../components/Button'
import { Tag } from '../components/Chip'
import { GlassCard } from '../components/GlassCard'
import { Lightbox } from '../components/Lightbox'
import { MetaRow } from '../components/MetaRow'
import { Photo } from '../components/Photo'
import { ProgressRing } from '../components/ProgressRing'
import { Reveal } from '../components/Reveal'
import { SaveButton } from '../components/SaveButton'
import { StatFigure } from '../components/StatFigure'
import { HOME, PHOTOS, PROJECTS } from '../content'
import { faDigits, formatNumber, pad2 } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { NotFound } from './NotFound'

/** Which brief typology a finished project maps to. */
const BRIEF_TYPE: Record<string, string> = {
  مسکونی: 'خانه جدید',
  داخلی: 'طراحی داخلی',
  فرهنگی: 'فرهنگی یا عمومی',
}

export function ProjectPage() {
  const { slug } = useParams()
  const i = PROJECTS.findIndex((p) => p.slug === slug)
  const p = PROJECTS[i]
  useDocumentTitle(p?.name ?? 'صفحه پیدا نشد')
  const [shown, setShown] = useState<number | null>(null)
  if (!p) return <NotFound />
  const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length]
  const next = PROJECTS[(i + 1) % PROJECTS.length]
  return (
    <article>
      <header className="on-dark overflow-hidden bg-night text-white">
        <div className="container-page pt-6">
          <MetaRow
            items={[
              { label: 'پروژه', value: p.name },
              { label: 'موقعیت', value: `${p.city}، ${p.country}` },
              { label: 'زیربنا', value: `${formatNumber(p.area)} متر مربع` },
              { label: 'سال', value: faDigits(String(p.year)) },
            ]}
          />
        </div>
        <div className="container-page grid gap-10 pt-14 pb-16 lg:grid-cols-[1fr_1.3fr] lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <Link to="/work" className="link-underline inline-flex min-h-10 items-center gap-2 text-sm text-night-muted hover:text-white">
                <ArrowRight className="size-4" aria-hidden /> همه کارها
              </Link>
            </div>
            <h1 className="mt-6 font-display text-[clamp(3rem,1rem+7vw,8rem)] leading-[1.1]">
              {p.name.split(' ').map((w) => (
                <span key={w} className="block text-silver">
                  {w}
                </span>
              ))}
            </h1>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Tag tone="signal">{p.typology}</Tag>
              <Tag tone="glass">{p.status}</Tag>
              <SaveButton slug={p.slug} name={p.name} tone="glass" />
            </div>
          </div>
          <div className="relative">
            <button type="button" onClick={() => setShown(0)} className="group/cover relative block w-full overflow-hidden rounded-[var(--radius-lg)]">
              <span className="sr-only">باز کردن گالری: {PHOTOS[p.cover].alt}</span>
              <Photo photo={p.cover} alt="" grade className="aspect-[16/10]" imgClassName="transition-transform duration-[900ms] group-hover/cover:scale-[1.03]" />
              <span className="absolute end-4 bottom-4 inline-flex items-center gap-2 rounded-full bg-night/70 px-4 py-2 text-[13px] text-white backdrop-blur">
                <Expand className="size-3.5" aria-hidden /> {faDigits(String(p.gallery.length))} تصویر
              </span>
            </button>
            <GlassCard className="mt-4 lg:absolute lg:top-[10%] lg:-start-[14%] lg:mt-0 lg:w-[320px]">
              <div className="flex items-center justify-between text-[13px] text-white/90">
                <span>پروژه {p.index}</span>
                <ProgressRing value={(i + 1) / PROJECTS.length} label={`${faDigits(String(i + 1))}/${faDigits(String(PROJECTS.length))}`} />
              </div>
              <p className="mt-3 flex items-start font-figure text-[3.4rem] leading-none">
                {formatNumber(p.area)}
                <span className="ms-2 font-display text-[0.45em] text-white/80">متر مربع</span>
              </p>
              <p className="mt-3 text-[12px] leading-relaxed text-white/85">{p.summary}</p>
            </GlassCard>
          </div>
        </div>
        <div className="container-page pb-6">
          <MetaRow items={p.principles.map(([k]) => ({ label: k, value: k }))} />
        </div>
      </header>

      <section aria-labelledby="overview" className="container-page grid gap-12 py-20 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <div>
          <BracketLabel as="h2">
            <span id="overview">نگاه کلی</span>
          </BracketLabel>
          <dl className="mt-10 grid grid-cols-2 gap-6 text-sm lg:grid-cols-1">
            {[
              ['کارفرما', p.client],
              ['وضعیت', p.status],
              ['گونه', p.kind],
              ['تیم', p.team.join('، ')],
            ].map(([k, v]) => (
              <div key={k} className="border-t border-line pt-3">
                <dt className="text-muted">{k}</dt>
                <dd className="mt-1 font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <p className="font-display text-[clamp(1.6rem,1.2rem+1.4vw,2.4rem)] leading-[1.55]">{p.summary}</p>
          <div className="mt-10 grid gap-6 text-[17px] leading-[1.9] text-muted md:grid-cols-2">
            {p.body.map((t) => (
              <p key={t.slice(0, 20)}>{t}</p>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="اعداد کلیدی" className="border-y border-line">
        <div className="container-page grid gap-12 py-16 md:grid-cols-3">
          {p.metrics.map((m) => (
            <Reveal key={m.label}>
              <p className="font-display text-[1.2rem]">{m.label}</p>
              <StatFigure value={m.value} unit={m.unit || undefined} size="lg" bar={false} className="mt-6" />
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="principles" className="container-page py-20">
        <BracketLabel as="h2">
          <span id="principles">اصول</span>
        </BracketLabel>
        <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {p.principles.map(([k, v], n) => (
            <li key={k} className="flex min-h-56 flex-col justify-between rounded-[var(--radius-md)] bg-mist p-6">
              <span className="text-[13px] text-muted tabular-nums">{pad2(n + 1)}</span>
              <div>
                <h3 className="font-display text-[1.7rem]">{k}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{v}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="gallery" className="container-page pb-20">
        <h2 id="gallery" className="sr-only">
          گالری
        </h2>
        <ul className="grid gap-4 md:grid-cols-2">
          {p.gallery.map((g, n) => (
            <li key={g} className={n === 0 ? 'md:col-span-2' : undefined}>
              <button type="button" onClick={() => setShown(n)} className="group/g block w-full overflow-hidden rounded-[var(--radius-lg)]" aria-label={`بزرگ‌کردن تصویر ${faDigits(String(n + 1))}: ${PHOTOS[g].alt}`}>
                <Photo photo={g} alt="" grade className={n === 0 ? 'aspect-[21/9]' : 'aspect-[4/3]'} imgClassName="transition-transform duration-[900ms] group-hover/g:scale-[1.03]" />
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-6 rounded-[var(--radius-lg)] bg-signal p-8 md:p-10">
          <p className="font-display text-[clamp(1.6rem,1.2rem+1.4vw,2.4rem)]">چیزی شبیه این در سر دارید؟</p>
          <ButtonLink to={`/contact?typology=${encodeURIComponent(BRIEF_TYPE[p.typology] ?? p.typology)}`} size="lg" iconRight={<ButtonArrow />}>
            {HOME.cta.button}
          </ButtonLink>
        </div>
      </section>

      <nav aria-label="پروژه‌های دیگر" className="grid border-t border-line md:grid-cols-2">
        {[
          { p: prev, label: 'پروژه قبلی', icon: <ArrowRight className="size-4" aria-hidden /> },
          { p: next, label: 'پروژه بعدی', icon: <ArrowLeft className="size-4" aria-hidden /> },
        ].map(({ p: q, label, icon }, n) => (
          <Link key={label} to={`/work/${q.slug}`} className={`group/n flex items-center gap-6 px-5 py-10 transition-colors hover:bg-mist md:px-10 ${n === 1 ? 'md:flex-row-reverse md:border-s md:border-line' : ''}`}>
            <Photo photo={q.cover} alt="" grade className="size-20 shrink-0 rounded-[var(--radius-sm)]" />
            <div>
              <p className="flex items-center gap-2 text-sm text-muted">
                {icon} {label}
              </p>
              <p className="mt-1 font-display text-[clamp(1.4rem,1.2rem+0.8vw,2rem)]">{q.name}</p>
            </div>
          </Link>
        ))}
      </nav>
      <div className="container-page pb-16">
        <BracketLink to="/work">همه پروژه‌ها</BracketLink>
      </div>
      <Lightbox photos={p.gallery} index={shown} onIndex={setShown} onClose={() => setShown(null)} title={p.name} />
    </article>
  )
}
