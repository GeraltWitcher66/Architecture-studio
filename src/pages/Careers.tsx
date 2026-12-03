import { useState } from 'react'

import { Accordion } from '../components/Accordion'
import { ApplicationForm } from '../components/ApplicationForm'
import { BracketLabel } from '../components/BracketLink'
import { Button } from '../components/Button'
import { Tag } from '../components/Chip'
import { EmptyState } from '../components/EmptyState'
import { Modal } from '../components/Modal'
import { PageHeader } from '../components/PageHeader'
import { Photo } from '../components/Photo'
import { Segmented } from '../components/Segmented'
import { ROLES, SITE } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const PERKS = [
  ['جمعه‌های چهارروزه', 'یک جمعه در میان، برای مطالعه، ماکت و بازدید از کارگاه.'],
  ['بودجه سفر', 'سالانه یک سفر مطالعاتی برای دیدن ساختمان‌هایی که دوستشان داریم.'],
  ['تیم‌های کوچک', 'سه یا چهار نفر روی هر پروژه، از طرح تا کارگاه.'],
  ['دو شهر', 'اگر بخواهید، یک فصل را در استودیوی دیگر بگذرانید.'],
] as const

export function Careers() {
  useDocumentTitle('فرصت‌های شغلی')
  const [city, setCity] = useState<'all' | 'توکیو' | 'لیسبون'>('all')
  const [applying, setApplying] = useState<string | null>(null)
  const roles = ROLES.filter((r) => city === 'all' || r.city === city)
  const role = ROLES.find((r) => r.slug === applying)
  return (
    <>
      <PageHeader
        eyebrow="فرصت‌های شغلی"
        title={['با ما بسازید', 'در توکیو و لیسبون']}
        intro="ما ۲۴ معمار، طراح و ماکت‌ساز هستیم. آهسته استخدام می‌کنیم، با دقت آموزش می‌دهیم و تیم‌ها را آن‌قدر کوچک نگه می‌داریم که همه طراحی کنند."
      />
      <section aria-labelledby="perks" className="container-page grid gap-6 py-14 lg:grid-cols-[1.2fr_1fr]">
        <Photo photo="workshop" grade className="aspect-[4/3] rounded-[var(--radius-lg)] lg:aspect-auto" />
        <div>
          <BracketLabel as="h2">
            <span id="perks">کار در اینجا</span>
          </BracketLabel>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {PERKS.map(([t, b]) => (
              <li key={t} className="rounded-[var(--radius-md)] bg-mist p-6">
                <h3 className="font-display text-[1.3rem]">{t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{b}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section aria-labelledby="roles" className="container-page py-14">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="roles" className="font-display text-[clamp(1.9rem,1.4rem+2.4vw,3.4rem)]">
            موقعیت‌های باز
          </h2>
          <Segmented
            label="فیلتر بر پایه استودیو"
            value={city}
            onChange={setCity}
            options={[
              { value: 'all', label: `همه (${ROLES.length})` },
              { value: 'توکیو', label: 'توکیو' },
              { value: 'لیسبون', label: 'لیسبون' },
            ]}
          />
        </div>
        {roles.length === 0 ? (
          <EmptyState className="mt-10" title="موقعیت بازی نیست" body={`با این حال به ${SITE.careers} بنویسید؛ هر نامه را نگه می‌داریم.`} />
        ) : (
          <Accordion
            className="mt-10"
            items={roles.map((r) => ({
              id: r.slug,
              title: r.title,
              meta: (
                <span className="flex items-center gap-2">
                  <Tag size="sm" tone={r.type === 'کارآموزی' ? 'signal' : 'outline'}>
                    {r.type}
                  </Tag>
                  {r.city}
                </span>
              ),
              body: (
                <div className="grid gap-8 md:grid-cols-[1.2fr_1fr_1fr]">
                  <div>
                    <p className="leading-relaxed text-ink">{r.summary}</p>
                    <p className="mt-2 text-sm leading-relaxed">
                      تیم {r.team}، استودیوی {r.city}. <span className="sm:hidden">{r.type}.</span>
                    </p>
                    <Button className="mt-6" onClick={() => setApplying(r.slug)}>
                      درخواست برای این نقش
                    </Button>
                  </div>
                  <div>
                    <h4 className="text-[13px] font-medium text-ink">شما چه می‌کنید</h4>
                    <ul className="mt-2 list-disc space-y-1 ps-5">
                      {r.duties.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-[13px] font-medium text-ink">چه چیزی دارید</h4>
                    <ul className="mt-2 list-disc space-y-1 ps-5">
                      {r.needs.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ),
            }))}
          />
        )}
      </section>
      <Modal open={!!role} onClose={() => setApplying(null)} title="درخواست" description={role ? `${role.title}، ${role.city}` : undefined}>
        {role && <ApplicationForm role={role.slug} onDone={() => setApplying(null)} />}
      </Modal>
    </>
  )
}
