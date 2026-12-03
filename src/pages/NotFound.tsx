import { ButtonArrow, ButtonLink } from '../components/Button'
import { BracketLabel, BracketLink } from '../components/BracketLink'
import { Photo } from '../components/Photo'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function NotFound() {
  useDocumentTitle('صفحه پیدا نشد')
  return (
    <section className="container-page grid gap-12 py-16 md:py-24 lg:grid-cols-[1.1fr_1fr] lg:items-center">
      <div>
        <BracketLabel>خطای ۴۰۴</BracketLabel>
        <h1 className="mt-8 font-display text-[clamp(2.6rem,1.4rem+5vw,6rem)] leading-[1.15]">
          <span className="block">در این زمین</span>
          <span className="block text-ash">چیزی ساخته نشده</span>
        </h1>
        <p className="mt-8 max-w-md text-[17px] leading-relaxed text-muted">صفحه‌ای که دنبالش بودید جابه‌جا شده یا هرگز کشیده نشده است. کارها را ببینید یا از آغاز شروع کنید.</p>
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <ButtonLink to="/" iconRight={<ButtonArrow />}>
            بازگشت به خانه
          </ButtonLink>
          <BracketLink to="/work">دیدن کارها</BracketLink>
        </div>
      </div>
      <Photo photo="courtyard" grade className="aspect-[4/3] rounded-[var(--radius-lg)]" />
    </section>
  )
}
