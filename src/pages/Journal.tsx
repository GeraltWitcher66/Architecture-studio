import { useSearchParams } from 'react-router'

import { Chip } from '../components/Chip'
import { EmptyState } from '../components/EmptyState'
import { Button } from '../components/Button'
import { PageHeader } from '../components/PageHeader'
import { PostCard } from '../components/PostCard'
import { POSTS, type Post } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const CATEGORIES: Post['category'][] = ['مقاله', 'فرآیند', 'خبر', 'جایزه']

export function Journal() {
  useDocumentTitle('مجله')
  const [params, setParams] = useSearchParams()
  const cat = CATEGORIES.find((c) => c === params.get('category')) ?? null
  const list = POSTS.filter((p) => !cat || p.category === cat)
  const [lead, ...rest] = list
  const pick = (c: Post['category'] | null) => setParams(c ? { category: c } : {}, { replace: true, preventScrollReset: true })
  return (
    <>
      <PageHeader eyebrow="مجله" title={['یادداشت‌هایی از', 'میز نقشه‌کشی']} intro="یادداشت‌هایی درباره نور و مصالح، خبرهایی از استودیو و گاهی یک جایزه." />
      <section aria-label="مقاله‌ها" className="container-page py-12">
        <div className="flex flex-wrap gap-2" role="group" aria-label="فیلتر بر پایه دسته">
          <Chip active={!cat} count={POSTS.length} onClick={() => pick(null)}>
            همه
          </Chip>
          {CATEGORIES.map((c) => (
            <Chip key={c} active={cat === c} count={POSTS.filter((p) => p.category === c).length} onClick={() => pick(cat === c ? null : c)}>
              {c}
            </Chip>
          ))}
        </div>
        {!lead ? (
          <EmptyState className="mt-10" title="هنوز مقاله‌ای نیست" body="در این دسته هنوز چیزی منتشر نشده است." action={<Button variant="outline" onClick={() => pick(null)}>نمایش همه مقاله‌ها</Button>} />
        ) : (
          <>
            <PostCard post={lead} size="lg" className="mt-10" />
            {rest.length > 0 && (
              <div className="mt-16 grid gap-x-6 gap-y-14 border-t border-line pt-12 md:grid-cols-2 lg:grid-cols-3">
                {rest.map((p) => (
                  <PostCard key={p.slug} post={p} />
                ))}
              </div>
            )}
          </>
        )}
      </section>
    </>
  )
}
