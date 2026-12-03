import { ChevronDown } from 'lucide-react'
import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react'

import { cx } from '../lib/cx'

const control =
  'w-full rounded-[var(--radius-sm)] border border-line-strong bg-paper px-4 text-[15px] text-ink placeholder:text-muted/80 transition-[border-color,box-shadow] duration-[var(--duration-fast)] hover:border-ink/50 data-[force=hover]:border-ink/50 focus:border-ink focus:shadow-[var(--shadow-focus)] focus:outline-none focus-visible:outline-none data-[force=focus]:border-ink data-[force=focus]:shadow-[var(--shadow-focus)] disabled:cursor-not-allowed disabled:bg-mist disabled:text-muted aria-[invalid=true]:border-danger aria-[invalid=true]:focus:shadow-[0_0_0_3px_rgb(180_35_24/0.2)]'

type FieldProps = {
  label: string
  hint?: string
  error?: string
  optional?: boolean
  className?: string
  children: (props: { id: string; 'aria-invalid'?: boolean; 'aria-describedby'?: string }) => ReactNode
}

/** Label + control + hint/error, wired for screen readers. */
export function Field({ label, hint, error, optional, className, children }: FieldProps) {
  const id = useId()
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined
  return (
    <div className={cx('flex flex-col gap-2', className)}>
      <label htmlFor={id} className="flex items-baseline justify-between text-[13px] font-medium text-ink">
        {label}
        {optional && <span className="text-xs font-normal text-muted">اختیاری</span>}
      </label>
      {children({ id, 'aria-invalid': error ? true : undefined, 'aria-describedby': describedBy })}
      {error ? (
        <p id={`${id}-error`} className="text-[13px] text-danger">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-[13px] text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

type Force = { force?: 'hover' | 'focus' }

export function Input({ className, force, ...rest }: InputHTMLAttributes<HTMLInputElement> & Force) {
  return <input data-force={force} className={cx(control, 'h-12', className)} {...rest} />
}

export function Textarea({ className, force, ...rest }: TextareaHTMLAttributes<HTMLTextAreaElement> & Force) {
  return <textarea data-force={force} className={cx(control, 'min-h-32 resize-y py-3 leading-relaxed', className)} {...rest} />
}

export function Select({ className, children, force, ...rest }: SelectHTMLAttributes<HTMLSelectElement> & Force) {
  return (
    <div className="relative">
      <select data-force={force} className={cx(control, 'h-12 appearance-none pe-10', className)} {...rest}>
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute top-1/2 end-4 size-4 -translate-y-1/2 text-muted" aria-hidden />
    </div>
  )
}

/** A radio group drawn as selectable tiles (used by the brief form). */
export function ChoiceGroup({
  label,
  options,
  value,
  onChange,
  error,
  columns = 2,
  name,
}: {
  label: string
  options: readonly string[]
  value: string
  onChange: (v: string) => void
  error?: string
  columns?: 1 | 2 | 3
  name: string
}) {
  const id = useId()
  return (
    <fieldset className="flex flex-col gap-2" aria-describedby={error ? `${id}-error` : undefined}>
      <legend className="mb-2 text-[13px] font-medium text-ink">{label}</legend>
      <div className={cx('grid gap-2', columns === 2 && 'sm:grid-cols-2', columns === 3 && 'sm:grid-cols-3')}>
        {options.map((o) => {
          const checked = value === o
          return (
            <label
              key={o}
              className={cx(
                'relative flex min-h-12 cursor-pointer items-center gap-3 rounded-[var(--radius-sm)] border px-4 py-3 text-[15px] transition-colors duration-[var(--duration-fast)] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink',
                checked ? 'border-ink bg-ink text-paper' : 'border-line-strong hover:border-ink/50',
                error && !checked && 'border-danger/60',
              )}
            >
              <input type="radio" name={name} value={o} checked={checked} onChange={() => onChange(o)} className="sr-only" aria-invalid={error ? true : undefined} />
              <span aria-hidden className={cx('round inline-flex size-4 shrink-0 items-center justify-center rounded-full border', checked ? 'border-signal' : 'border-line-strong')}>
                {checked && <span className="round size-2 rounded-full bg-signal" />}
              </span>
              {o}
            </label>
          )
        })}
      </div>
      {error && (
        <p id={`${id}-error`} className="text-[13px] text-danger">
          {error}
        </p>
      )}
    </fieldset>
  )
}

/** Form-level status line: error summary or success. */
export function FormMessage({ tone, children }: { tone: 'error' | 'success'; children: ReactNode }) {
  return (
    <p
      role={tone === 'error' ? 'alert' : 'status'}
      className={cx(
        'rounded-[var(--radius-sm)] border px-4 py-3 text-sm',
        tone === 'error' ? 'border-danger/30 bg-danger/5 text-danger' : 'border-success/30 bg-success/5 text-success',
      )}
    >
      {children}
    </p>
  )
}
