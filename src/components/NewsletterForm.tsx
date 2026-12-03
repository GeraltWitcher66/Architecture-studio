import { ArrowRight, Check } from 'lucide-react'
import { useId, useState, type FormEvent } from 'react'

import { FOOTER } from '../content'
import { postJson } from '../lib/api'
import { cx } from '../lib/cx'
import { validateSubscribe } from '../shared/validation'

/** Inline email signup on dark. Validates locally, then posts to /api/subscribe. */
export function NewsletterForm({ className }: { className?: string }) {
  const id = useId()
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string>()
  const [state, setState] = useState<'idle' | 'loading' | 'done'>('idle')
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const errors = validateSubscribe({ email })
    if (errors.email) return setError(errors.email)
    setError(undefined)
    setState('loading')
    const res = await postJson('/api/subscribe', { email })
    if (res.ok) setState('done')
    else {
      setState('idle')
      setError(res.fieldErrors?.email ?? res.error)
    }
  }
  if (state === 'done')
    return (
      <p role="status" className={cx('inline-flex items-center gap-3 text-[15px] text-white', className)}>
        <span className="round inline-flex size-7 items-center justify-center rounded-full bg-signal text-ink">
          <Check className="size-4" aria-hidden />
        </span>
        {FOOTER.newsletter.done}
      </p>
    )
  return (
    <form onSubmit={submit} noValidate className={cx('on-dark', className)}>
      <label htmlFor={id} className="sr-only">
        {FOOTER.newsletter.placeholder}
      </label>
      <div className={cx('flex h-14 items-center gap-2 rounded-full border bg-white/5 pe-1.5 ps-5 transition-colors focus-within:border-white', error ? 'border-[#ff8a7a]' : 'border-white/25')}>
        <input
          id={id}
          type="email"
          autoComplete="email"
          inputMode="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={FOOTER.newsletter.placeholder}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-err` : undefined}
          className="h-full min-w-0 flex-1 bg-transparent text-[15px] text-white placeholder:text-night-muted focus:outline-none"
        />
        <button
          type="submit"
          disabled={state === 'loading'}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-signal px-5 text-sm font-medium text-ink transition-colors hover:bg-white disabled:opacity-60"
        >
          {state === 'loading' ? 'در حال ارسال' : FOOTER.newsletter.button}
          <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden />
        </button>
      </div>
      {error && (
        <p id={`${id}-err`} role="alert" className="mt-2 ps-5 text-[13px] text-[#ff9d8f]">
          {error}
        </p>
      )}
    </form>
  )
}
