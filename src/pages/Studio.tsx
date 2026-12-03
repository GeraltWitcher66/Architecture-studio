import { Star } from 'lucide-react'

import { Avatar } from '../components/Avatar'
import { BracketLabel, BracketLink } from '../components/BracketLink'
import { ButtonArrow, ButtonLink } from '../components/Button'
import { Tag } from '../components/Chip'
import { PageHeader, SectionHeading } from '../components/PageHeader'
import { Photo } from '../components/Photo'
import { StatFigure } from '../components/StatFigure'
import { AWARDS, HOME, REVIEWS, STUDIO, TEAM } from '../content'
import { faDigits } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Studio() {
  useDocumentTitle('استودیو')
  return (
    <>
      <PageHeader eyebrow="استودیو" title={STUDIO.title as [string, string]} intro={STUDIO.intro} />
      <section aria-label="استودیو در چند عدد" className="container-page py-14">
        <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
          <Photo photo="lobby" grade className="aspect-[16/10] rounded-[var(--radius-lg)]" />
          <div className="grid grid-cols-2 gap-4">
            {STUDIO.stats.map((s, i) => (
              <div key={s.label} className={i === 0 ? 'flex flex-col justify-between rounded-[var(--radius-lg)] bg-signal p-6' : 'flex flex-col justify-between rounded-[var(--radius-lg)] bg-mist p-6'}>
                <StatFigure value={s.value} size="md" bar={false} />
                <p className="mt-6 font-display text-[1.05rem]">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="values" className="container-page py-16">
        <SectionHeading id="values" eyebrow="شیوه کار ما" title="سه قاعده" />
        <ol className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-lg)] border border-line bg-line md:grid-cols-3">
          {STUDIO.values.map((v, i) => (
            <li key={v.title} className="flex flex-col gap-10 bg-paper p-8">
              <Tag tone={HOME.approach.tags[i].tone} className="self-start">
                {v.title}
              </Tag>
              <p className="font-display text-[1.35rem] leading-[1.7]">{v.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="team" className="container-page py-16">
        <SectionHeading id="team" eyebrow="آدم‌ها" title="تیم" action={<BracketLink to="/careers">با ما کار کنید</BracketLink>} />
        <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-6">
          {TEAM.map((t) => (
              <li key={t.name}>
                <Photo photo={t.photo} alt={`پرتره ${t.name}`} grade className="aspect-[3/4] rounded-[var(--radius-md)]" />
                <p className="mt-4 font-medium">{t.name}</p>
                <p className="text-sm text-muted">
                  {t.role}، {t.city}
                </p>
              </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="awards" className="on-dark bg-night text-white">
        <div className="container-page grid gap-12 py-20 lg:grid-cols-[1fr_2fr]">
          <div>
            <BracketLabel tone="light" as="h2">
              <span id="awards">قدردانی‌ها</span>
            </BracketLabel>
            <p className="mt-8 max-w-sm text-[15px] leading-relaxed text-night-muted">جایزه دلیل ساختن ما نیست، اما از هیئت داوران و کارفرمایانی که این کار را ممکن کردند سپاسگزاریم.</p>
          </div>
          <ul className="border-t border-night-line">
            {AWARDS.map((a) => (
              <li key={a.name} className="grid grid-cols-[4rem_1fr] gap-4 border-b border-night-line py-5 md:grid-cols-[5rem_1fr_14rem]">
                <span className="text-sm text-night-muted tabular-nums">{faDigits(String(a.year))}</span>
                <span className="font-display text-[1.2rem] leading-[1.6]">{a.name}</span>
                <span className="col-start-2 text-sm text-night-muted md:col-start-auto md:text-end">{a.project}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="reviews" className="container-page py-20">
        <SectionHeading id="reviews" eyebrow="کارفرمایان" title="به زبان خودشان" />
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {REVIEWS.map((r) => (
            <li key={r.name} className="flex flex-col justify-between gap-10 rounded-[var(--radius-lg)] border border-line p-7">
              <div>
                <p role="img" className="flex items-center gap-1" aria-label={`امتیاز ${faDigits(String(r.rating))} از ۵`}>
                  {[0, 1, 2, 3, 4].map((n) => (
                    <Star key={n} aria-hidden className="size-4" fill={n < Math.round(r.rating) ? 'currentColor' : 'none'} />
                  ))}
                </p>
                <blockquote className="mt-5 font-display text-[1.25rem] leading-[1.75]">«{r.quote}»</blockquote>
              </div>
              <div className="flex items-center gap-3">
                <Avatar photo={r.photo} size={44} />
                <div>
                  <p className="font-medium">{r.name}</p>
                  <p className="text-sm text-muted">{r.role}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-14">
          <ButtonLink to="/contact" size="lg" iconRight={<ButtonArrow />}>
            {HOME.cta.button}
          </ButtonLink>
        </div>
      </section>
    </>
  )
}
