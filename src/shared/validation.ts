// Validation shared by the forms (instant feedback) and the Worker (the
// authority). Each validator returns a map of field -> message; empty = valid.
import { BRIEF, ROLES } from '../content'

export type FieldErrors = Record<string, string>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE = /^[+()\d\s-]{7,20}$/
const URL_RE = /^https?:\/\/[^\s.]+\.[^\s]{2,}$/i

const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')
const oneOf = (v: unknown, list: readonly string[]) => list.includes(str(v))

function person(input: Record<string, unknown>, errors: FieldErrors) {
  const name = str(input.name)
  const email = str(input.email)
  const phone = str(input.phone)
  if (name.length < 2) errors.name = 'نام کامل خود را وارد کنید.'
  else if (name.length > 120) errors.name = 'نام را کمتر از ۱۲۰ نویسه بنویسید.'
  if (!EMAIL.test(email)) errors.email = 'نشانی ایمیل معتبر وارد کنید.'
  if (phone && !PHONE.test(phone)) errors.phone = 'شماره تلفن معتبر وارد کنید.'
}

export type BriefInput = {
  typology: string
  stage: string
  location: string
  area: number
  budget: string
  timeline: string
  description: string
  name: string
  email: string
  phone: string
  company: string
  source: string
}

export function validateBriefStep(step: number, input: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = {}
  if (step === 0) {
    if (!oneOf(input.typology, BRIEF.typologies)) errors.typology = 'نوع پروژه را انتخاب کنید.'
    if (!oneOf(input.stage, BRIEF.stages)) errors.stage = 'مرحله‌ای که در آن هستید را انتخاب کنید.'
    const location = str(input.location)
    if (location.length < 2) errors.location = 'شهر یا منطقه را وارد کنید.'
    else if (location.length > 120) errors.location = 'موقعیت را کمتر از ۱۲۰ نویسه بنویسید.'
  }
  if (step === 1) {
    const area = Number(input.area)
    if (!Number.isFinite(area) || area < 20 || area > 20000) errors.area = 'زیربنایی بین ۲۰ تا ۲۰٬۰۰۰ متر مربع وارد کنید.'
    if (!oneOf(input.budget, BRIEF.budgets)) errors.budget = 'بازه بودجه را انتخاب کنید.'
    if (!oneOf(input.timeline, BRIEF.timelines)) errors.timeline = 'بازه زمانی را انتخاب کنید.'
    const description = str(input.description)
    if (description.length < 20) errors.description = 'کمی بیشتر توضیح دهید (حداقل ۲۰ نویسه).'
    else if (description.length > 3000) errors.description = 'توضیح را کمتر از ۳٬۰۰۰ نویسه بنویسید.'
  }
  if (step === 2) {
    person(input, errors)
    if (str(input.company).length > 120) errors.company = 'این بخش را کمتر از ۱۲۰ نویسه بنویسید.'
    if (str(input.source) && !oneOf(input.source, BRIEF.sources)) errors.source = 'یکی از گزینه‌ها را انتخاب کنید.'
  }
  return errors
}

export function validateBrief(input: Record<string, unknown>): FieldErrors {
  return { ...validateBriefStep(0, input), ...validateBriefStep(1, input), ...validateBriefStep(2, input) }
}

export type ApplicationInput = { role: string; name: string; email: string; phone: string; portfolio: string; note: string }

export function validateApplication(input: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = {}
  if (!ROLES.some((r) => r.slug === str(input.role))) errors.role = 'یک نقش انتخاب کنید.'
  person(input, errors)
  if (!URL_RE.test(str(input.portfolio))) errors.portfolio = 'پیوند نمونه‌کار را با https:// وارد کنید.'
  const note = str(input.note)
  if (note.length < 20) errors.note = 'یادداشت کوتاهی بنویسید (حداقل ۲۰ نویسه).'
  else if (note.length > 2000) errors.note = 'یادداشت را کمتر از ۲٬۰۰۰ نویسه بنویسید.'
  return errors
}

export function validateSubscribe(input: Record<string, unknown>): FieldErrors {
  return EMAIL.test(str(input.email)) ? {} : { email: 'نشانی ایمیل معتبر وارد کنید.' }
}
