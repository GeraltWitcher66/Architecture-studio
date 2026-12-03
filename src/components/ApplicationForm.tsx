import { Check } from 'lucide-react'
import { useState, type FormEvent } from 'react'

import { ROLES, SITE } from '../content'
import { postJson } from '../lib/api'
import { validateApplication, type ApplicationInput, type FieldErrors } from '../shared/validation'
import { Button } from './Button'
import { Field, FormMessage, Input, Select, Textarea } from './Field'

/** Application form for a role. Validates locally, then posts to /api/applications. */
export function ApplicationForm({ role, onDone }: { role: string; onDone?: () => void }) {
  const [v, setV] = useState<ApplicationInput>({ role, name: '', email: '', phone: '', portfolio: '', note: '' })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string>()
  const [loading, setLoading] = useState(false)
  const [reference, setReference] = useState<string>()
  const set = (k: keyof ApplicationInput) => (e: { target: { value: string } }) => {
    setV((x) => ({ ...x, [k]: e.target.value }))
    if (errors[k]) setErrors(({ [k]: _drop, ...rest }) => rest)
  }
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const found = validateApplication(v)
    setErrors(found)
    if (Object.keys(found).length) {
      setFormError('لطفاً بخش‌های مشخص‌شده را بررسی کنید.')
      return
    }
    setFormError(undefined)
    setLoading(true)
    const res = await postJson<{ reference: string }>('/api/applications', v)
    setLoading(false)
    if (res.ok) setReference(res.data.reference)
    else {
      setErrors(res.fieldErrors ?? {})
      setFormError(res.error)
    }
  }
  if (reference)
    return (
      <div role="status" className="flex flex-col items-start gap-5">
        <span className="round inline-flex size-12 items-center justify-center rounded-full bg-signal">
          <Check className="size-5" aria-hidden />
        </span>
        <p className="text-[17px] leading-relaxed">
          سپاس {v.name.split(' ')[0]}. درخواست شما ثبت شد. شماره پیگیری <strong className="font-semibold">{reference}</strong> است؛ تا دو هفته پاسخ می‌دهیم.
        </p>
        <Button variant="outline" onClick={onDone}>
          بستن
        </Button>
      </div>
    )
  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-5">
      {formError && <FormMessage tone="error">{formError}</FormMessage>}
      <Field label="نقش" error={errors.role}>
        {(a) => (
          <Select {...a} value={v.role} onChange={set('role')}>
            {ROLES.map((r) => (
              <option key={r.slug} value={r.slug}>
                {r.title}، {r.city}
              </option>
            ))}
          </Select>
        )}
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="نام و نام خانوادگی" error={errors.name}>
          {(a) => <Input {...a} value={v.name} onChange={set('name')} autoComplete="name" data-autofocus />}
        </Field>
        <Field label="ایمیل" error={errors.email}>
          {(a) => <Input {...a} type="email" value={v.email} onChange={set('email')} autoComplete="email" />}
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="تلفن" optional error={errors.phone}>
          {(a) => <Input {...a} type="tel" value={v.phone} onChange={set('phone')} autoComplete="tel" />}
        </Field>
        <Field label="نشانی نمونه‌کار" error={errors.portfolio} hint="یک وب‌سایت، پیوند PDF یا کانال آرِنا">
          {(a) => <Input {...a} type="url" value={v.portfolio} onChange={set('portfolio')} placeholder="https://" />}
        </Field>
      </div>
      <Field label="یادداشتی کوتاه" error={errors.note} hint={`یا به ${SITE.careers} بنویسید`}>
        {(a) => <Textarea {...a} value={v.note} onChange={set('note')} rows={4} />}
      </Field>
      <Button type="submit" loading={loading} className="self-start" size="lg">
        ارسال درخواست
      </Button>
    </form>
  )
}
