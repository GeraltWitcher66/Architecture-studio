import { LayoutGrid, List } from 'lucide-react'
import { useMemo } from 'react'
import { useSearchParams } from 'react-router'

import { Button } from '../components/Button'
import { Chip } from '../components/Chip'
import { EmptyState } from '../components/EmptyState'
import { Field, Select } from '../components/Field'
import { PageHeader } from '../components/PageHeader'
import { ProjectCard, ProjectRow } from '../components/ProjectCard'
import { Reveal } from '../components/Reveal'
import { Segmented } from '../components/Segmented'
import { PROJECTS, TYPOLOGIES, type Typology } from '../content'
import { formatNumber } from '../lib/format'
import { useSaved } from '../lib/saved'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const SORTS = { newest: 'جدیدترین', oldest: 'قدیمی‌ترین', largest: 'بزرگ‌ترین' } as const
type Sort = keyof typeof SORTS

export function Work() {
  useDocumentTitle('کارها')
  const [params, setParams] = useSearchParams()
  const { saved, clear } = useSaved()
  const type = TYPOLOGIES.includes(params.get('type') as Typology) ? (params.get('type') as Typology) : null
  const onlySaved = params.get('saved') === '1'
  const view = params.get('view') === 'list' ? 'list' : 'grid'
  const sort: Sort = (params.get('sort') as Sort) in SORTS ? (params.get('sort') as Sort) : 'newest'

  const set = (key: string, value: string | null) =>
    setParams(
      (p) => {
        const next = new URLSearchParams(p)
        if (value === null) next.delete(key)
        else next.set(key, value)
        return next
      },
      { replace: true, preventScrollReset: true },
    )

  const list = useMemo(() => {
    const filtered = PROJECTS.filter((p) => (!type || p.typology === type) && (!onlySaved || saved.includes(p.slug)))
    return [...filtered].sort((a, b) => (sort === 'largest' ? b.area - a.area : sort === 'oldest' ? a.year - b.year : b.year - a.year))
  }, [type, onlySaved, saved, sort])

  const count = (t: Typology) => PROJECTS.filter((p) => p.typology === t).length

  return (
    <>
      <PageHeader
        eyebrow="کارها"
        title={['کارهای گزیده', 'از سال ۲۰۱۲']}
        intro="خانه، پاویون، هتل و فضای کار در پنج کشور. بر پایه گونه فیلتر کنید، به فهرست بروید و پروژه‌هایی را که می‌خواهید بعداً ببینید ذخیره کنید."
      />
      <section aria-label="پروژه‌ها" className="container-page py-10 md:py-14">
        <div className="flex flex-col gap-6 border-b border-line pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="فیلتر بر پایه گونه">
            <Chip active={!type && !onlySaved} count={PROJECTS.length} onClick={() => setParams({}, { replace: true, preventScrollReset: true })}>
              همه
            </Chip>
            {TYPOLOGIES.map((t) => (
              <Chip key={t} active={type === t} count={count(t)} onClick={() => set('type', type === t ? null : t)}>
                {t}
              </Chip>
            ))}
            <Chip active={onlySaved} count={saved.length} onClick={() => set('saved', onlySaved ? null : '1')}>
              ذخیره‌شده
            </Chip>
          </div>
          <div className="flex flex-wrap items-end gap-3">
            <Field label="ترتیب" className="w-48">
              {(a) => (
                <Select {...a} value={sort} onChange={(e) => set('sort', e.target.value === 'newest' ? null : e.target.value)} className="h-11">
                  {Object.entries(SORTS).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v}
                    </option>
                  ))}
                </Select>
              )}
            </Field>
            <Segmented
              label="چیدمان"
              value={view}
              onChange={(v) => set('view', v === 'grid' ? null : v)}
              options={[
                { value: 'grid', label: 'شبکه', icon: <LayoutGrid className="size-3.5" aria-hidden /> },
                { value: 'list', label: 'فهرست', icon: <List className="size-3.5" aria-hidden /> },
              ]}
            />
          </div>
        </div>
        <p aria-live="polite" className="mt-6 text-sm text-muted">
          {formatNumber(list.length)} پروژه
          {type ? ` در ${type}` : ''}
          {onlySaved ? '، ذخیره‌شده' : ''}
        </p>
        {list.length === 0 ? (
          <EmptyState
            className="mt-8"
            title={onlySaved ? 'هنوز چیزی ذخیره نشده' : 'هنوز پروژه‌ای اینجا نیست'}
            body={onlySaved ? 'با نشانک هر پروژه آن را اینجا نگه دارید. پروژه‌های ذخیره‌شده در همین مرورگر می‌مانند.' : 'گونه دیگری را امتحان کنید.'}
            action={
              <Button variant="outline" onClick={() => setParams({}, { replace: true, preventScrollReset: true })}>
                نمایش همه پروژه‌ها
              </Button>
            }
          />
        ) : view === 'grid' ? (
          <div className="mt-8 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {list.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 0.06}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        ) : (
          <ul className="mt-6 border-t border-line">
            {list.map((p) => (
              <ProjectRow key={p.slug} project={p} />
            ))}
          </ul>
        )}
        {onlySaved && saved.length > 0 && (
          <div className="mt-10">
            <Button variant="ghost" size="sm" onClick={clear}>
              پاک کردن پروژه‌های ذخیره‌شده
            </Button>
          </div>
        )}
      </section>
    </>
  )
}
