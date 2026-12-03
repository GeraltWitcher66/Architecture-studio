import { ArrowRight, Check } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router'

import { BracketLabel } from '../components/BracketLink'
import { Button, ButtonArrow, ButtonLink } from '../components/Button'
import { ChoiceGroup, Field, FormMessage, Input, Select, Textarea } from '../components/Field'
import { PageHeader } from '../components/PageHeader'
import { Spark } from '../components/Spark'
import { Stepper } from '../components/Stepper'
import { useToast } from '../components/Toast'
import { BRIEF, SITE } from '../content'
import { postJson } from '../lib/api'
import { faDigits, formatNumber } from '../lib/format'
import { readJson, removeKey, writeJson } from '../lib/storage'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { validateBriefStep, type BriefInput, type FieldErrors } from '../shared/validation'

const DRAFT_KEY = 'plinth:brief-draft'
const EMPTY: BriefInput = { typology: '', stage: '', location: '', area: 200, budget: '', timeline: '', description: '', name: '', email: '', phone: '', company: '', source: '' }

type Draft = { values: BriefInput; step: number }

export function Contact() {
  useDocumentTitle('شروع یک پروژه')
  const [params] = useSearchParams()
  const toast = useToast()
  const [{ values: v, step }, setDraft] = useState<Draft>(() => {
    const saved = readJson<Partial<Draft> | null>(DRAFT_KEY, null)
    const values = { ...EMPTY, ...(saved?.values ?? {}) }
    const pre = params.get('typology')
    if (pre && BRIEF.typologies.includes(pre) && !values.typology) values.typology = pre
    return { values, step: Math.min(Math.max(Number(saved?.step) || 0, 0), 3) }
  })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string>()
  const [loading, setLoading] = useState(false)
  const [reference, setReference] = useState<string>()
  const headingRef = useRef<HTMLHeadingElement>(null)
  const dirty = JSON.stringify(v) !== JSON.stringify(EMPTY)

  useEffect(() => {
    if (!reference) writeJson(DRAFT_KEY, { values: v, step })
  }, [v, step, reference])

  const set = <K extends keyof BriefInput>(k: K, value: BriefInput[K]) => {
    setDraft((d) => ({ ...d, values: { ...d.values, [k]: value } }))
    if (errors[k]) setErrors(({ [k]: _drop, ...rest }) => rest)
  }
  const goTo = (n: number) => {
    setDraft((d) => ({ ...d, step: n }))
    setErrors({})
    setFormError(undefined)
    requestAnimationFrame(() => headingRef.current?.focus())
  }
  const next = (e: FormEvent) => {
    e.preventDefault()
    if (step < 3) {
      const found = validateBriefStep(step, v)
      setErrors(found)
      if (Object.keys(found).length) {
        setFormError('لطفاً بخش‌های مشخص‌شده را بررسی کنید.')
        return
      }
      goTo(step + 1)
      return
    }
    void submit()
  }
  const submit = async () => {
    setLoading(true)
    setFormError(undefined)
    const res = await postJson<{ reference: string }>('/api/enquiries', v)
    setLoading(false)
    if (res.ok) {
      setReference(res.data.reference)
      removeKey(DRAFT_KEY)
      return
    }
    setFormError(res.error)
    if (res.fieldErrors) {
      setErrors(res.fieldErrors)
      const first = [0, 1, 2].find((s) => Object.keys(validateBriefStep(s, v)).length)
      if (first !== undefined) setDraft((d) => ({ ...d, step: first }))
    }
  }
  const reset = () => {
    setDraft({ values: EMPTY, step: 0 })
    setErrors({})
    setFormError(undefined)
    setReference(undefined)
    removeKey(DRAFT_KEY)
  }

  return (
    <>
      <PageHeader
        eyebrow="شروع یک پروژه"
        title={['از زمین خود', 'برای ما بگویید']}
        intro="چهار قدم کوتاه. هر درخواست را می‌خوانیم و تا سه روز کاری پاسخ می‌دهیم. پاسخ‌های شما تا زمانی که نفرستید در همین مرورگر می‌ماند، پس می‌توانید بعداً برگردید."
      />
      <section className="container-page grid gap-12 py-14 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
        <div>
          {reference ? (
            <div role="status" className="flex flex-col items-start gap-6 rounded-[var(--radius-lg)] bg-signal p-8 md:p-12">
              <span className="round inline-flex size-14 items-center justify-center rounded-full bg-ink text-signal">
                <Check className="size-6" aria-hidden />
              </span>
              <h2 className="font-display text-[clamp(1.9rem,1.6rem+1.6vw,3rem)]">درخواست دریافت شد</h2>
              <p className="max-w-lg text-[17px] leading-relaxed">
                سپاس {v.name.split(' ')[0]}. شماره پیگیری شما <strong className="font-semibold">{reference}</strong> است. یکی از شرکا درخواست را می‌خواند و تا سه روز کاری به {v.email} پاسخ می‌دهد.
              </p>
              <div className="flex flex-wrap gap-3">
                <ButtonLink to="/work" iconRight={<ButtonArrow />}>
                  نگاهی به کارها
                </ButtonLink>
                <Button variant="outline" onClick={reset}>
                  درخواست تازه
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={next} noValidate className="flex flex-col gap-8">
              <Stepper steps={BRIEF.steps} current={step} onSelect={goTo} />
              <h2 ref={headingRef} tabIndex={-1} className="font-display text-[clamp(1.8rem,1.5rem+1.2vw,2.6rem)] focus:outline-none">
                {['پروژه', 'دامنه کار و بودجه', 'درباره شما', 'بررسی و ارسال'][step]}
              </h2>
              {formError && <FormMessage tone="error">{formError}</FormMessage>}

              {step === 0 && (
                <>
                  <ChoiceGroup name="typology" label="چه چیزی در سر دارید؟" options={BRIEF.typologies} value={v.typology} onChange={(x) => set('typology', x)} error={errors.typology} />
                  <ChoiceGroup name="stage" label="در چه مرحله‌ای از زمین هستید؟" options={BRIEF.stages} value={v.stage} onChange={(x) => set('stage', x)} error={errors.stage} />
                  <Field label="موقعیت" hint="نام شهر یا منطقه کافی است" error={errors.location}>
                    {(a) => <Input {...a} value={v.location} onChange={(e) => set('location', e.target.value)} placeholder="کاماکورا، ژاپن" autoComplete="address-level2" />}
                  </Field>
                </>
              )}

              {step === 1 && (
                <>
                  <Field label={`زیربنای تقریبی: ${formatNumber(v.area)} متر مربع`} error={errors.area} hint="بکشید یا از کلیدهای جهت استفاده کنید">
                    {(a) => (
                      <input
                        {...a}
                        type="range"
                        min={20}
                        max={5000}
                        step={10}
                        value={v.area}
                        onChange={(e) => set('area', Number(e.target.value))}
                        className="h-10 w-full cursor-pointer accent-ink"
                        aria-valuetext={`${formatNumber(v.area)} متر مربع`}
                      />
                    )}
                  </Field>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="بودجه ساخت" error={errors.budget}>
                      {(a) => (
                        <Select {...a} value={v.budget} onChange={(e) => set('budget', e.target.value)}>
                          <option value="">یک بازه انتخاب کنید</option>
                          {BRIEF.budgets.map((b) => (
                            <option key={b}>{b}</option>
                          ))}
                        </Select>
                      )}
                    </Field>
                    <Field label="چه زمانی می‌خواهید شروع کنید؟" error={errors.timeline}>
                      {(a) => (
                        <Select {...a} value={v.timeline} onChange={(e) => set('timeline', e.target.value)}>
                          <option value="">یک بازه زمانی انتخاب کنید</option>
                          {BRIEF.timelines.map((b) => (
                            <option key={b}>{b}</option>
                          ))}
                        </Select>
                      )}
                    </Field>
                  </div>
                  <Field label="برایمان بگویید" error={errors.description} hint={`${faDigits(String(v.description.trim().length))} از ۳٬۰۰۰ نویسه`}>
                    {(a) => <Textarea {...a} value={v.description} onChange={(e) => set('description', e.target.value)} rows={6} placeholder="چه کسانی از آن استفاده می‌کنند، زمین چه حالی دارد، چه چیزی برایتان مهم‌تر است." />}
                  </Field>
                </>
              )}

              {step === 2 && (
                <>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="نام و نام خانوادگی" error={errors.name}>
                      {(a) => <Input {...a} value={v.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" />}
                    </Field>
                    <Field label="ایمیل" error={errors.email}>
                      {(a) => <Input {...a} type="email" value={v.email} onChange={(e) => set('email', e.target.value)} autoComplete="email" />}
                    </Field>
                    <Field label="تلفن" optional error={errors.phone}>
                      {(a) => <Input {...a} type="tel" value={v.phone} onChange={(e) => set('phone', e.target.value)} autoComplete="tel" />}
                    </Field>
                    <Field label="شرکت" optional error={errors.company}>
                      {(a) => <Input {...a} value={v.company} onChange={(e) => set('company', e.target.value)} autoComplete="organization" />}
                    </Field>
                  </div>
                  <Field label="از کجا ما را شناختید؟" optional error={errors.source}>
                    {(a) => (
                      <Select {...a} value={v.source} onChange={(e) => set('source', e.target.value)}>
                        <option value="">یکی را انتخاب کنید</option>
                        {BRIEF.sources.map((b) => (
                          <option key={b}>{b}</option>
                        ))}
                      </Select>
                    )}
                  </Field>
                </>
              )}

              {step === 3 && (
                <dl className="grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line sm:grid-cols-2">
                  {(
                    [
                      ['پروژه', v.typology],
                      ['زمین', v.stage],
                      ['موقعیت', v.location],
                      ['زیربنا', `${formatNumber(v.area)} متر مربع`],
                      ['بودجه', v.budget],
                      ['زمان', v.timeline],
                      ['نام', v.name],
                      ['ایمیل', v.email],
                    ] as const
                  ).map(([k, val]) => (
                    <div key={k} className="bg-paper p-4">
                      <dt className="text-[13px] text-muted">{k}</dt>
                      <dd className="mt-1 font-medium break-words">{val}</dd>
                    </div>
                  ))}
                  <div className="bg-paper p-4 sm:col-span-2">
                    <dt className="text-[13px] text-muted">درباره پروژه</dt>
                    <dd className="mt-1 leading-relaxed whitespace-pre-line">{v.description}</dd>
                  </div>
                </dl>
              )}

              <div className="flex flex-wrap items-center gap-3 border-t border-line pt-6">
                {step > 0 && (
                  <Button variant="ghost" icon={<ArrowRight className="size-4" aria-hidden />} onClick={() => goTo(step - 1)}>
                    بازگشت
                  </Button>
                )}
                <Button type="submit" size="lg" loading={loading} iconRight={<ButtonArrow />} className="ms-auto">
                  {step < 3 ? 'ادامه' : 'ارسال درخواست'}
                </Button>
              </div>
              {dirty && (
                <p className="text-[13px] text-muted">
                  پیش‌نویس در این مرورگر ذخیره شد.{' '}
                  <button
                    type="button"
                    className="inline-flex min-h-10 items-center font-medium text-ink underline underline-offset-2"
                    onClick={() => {
                      reset()
                      toast('پیش‌نویس پاک شد')
                    }}
                  >
                    پاک کردن پیش‌نویس
                  </button>
                </p>
              )}
            </form>
          )}
        </div>
        <aside className="flex flex-col gap-10">
          <div className="rounded-[var(--radius-lg)] bg-night p-8 text-white on-dark">
            <BracketLabel tone="light">یا برای ما بنویسید</BracketLabel>
            <a href={`mailto:${SITE.email}`} className="link-underline mt-6 inline-flex min-h-10 items-center font-display text-[clamp(1.1rem,1rem+0.6vw,1.4rem)]">
              {SITE.email}
            </a>
            <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="link-underline mt-1 block text-night-muted hover:text-white">
              <span className="inline-flex min-h-10 items-center">{SITE.phone}</span>
            </a>
          </div>
          {SITE.offices.map((o) => (
            <div key={o.city} className="border-t border-line pt-6">
              <h2 className="flex items-center gap-2 label-track">
                <Spark className="size-4" /> استودیوی {o.city}
              </h2>
              <address className="mt-4 text-[15px] leading-relaxed not-italic">
                {o.lines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
                <span className="mt-1 block text-muted">{o.hours}</span>
              </address>
            </div>
          ))}
        </aside>
      </section>
    </>
  )
}
