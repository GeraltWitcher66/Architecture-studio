import { Link } from 'react-router'

import { FOOTER, NAV, SITE } from '../content'
import { faDigits } from '../lib/format'
import { NewsletterForm } from './NewsletterForm'
import { Spark } from './Spark'
import { Wordmark } from './Wordmark'

export function Footer() {
  return (
    <footer className="on-dark bg-night text-white">
      <div className="container-page grid gap-12 pt-20 pb-12 lg:grid-cols-[1.3fr_1fr_1fr]">
        <div className="max-w-md">
          <Wordmark tone="light" size="lg" />
          <p className="mt-5 text-[15px] leading-relaxed text-night-muted">{FOOTER.pitch}</p>
          <h2 className="mt-10 font-display text-[1.4rem]">{FOOTER.newsletter.title}</h2>
          <p className="mt-2 text-[15px] leading-relaxed text-night-muted">{FOOTER.newsletter.body}</p>
          <NewsletterForm className="mt-6" />
        </div>
        <nav aria-label="پانوشت">
          <h2 className="label-track text-night-muted">صفحه‌ها</h2>
          <ul className="mt-5 grid grid-cols-2 gap-x-6">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="link-underline inline-flex min-h-10 min-w-10 items-center text-[15px]">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/styleguide" className="link-underline inline-flex min-h-10 min-w-10 items-center text-[15px]">
                راهنمای سبک
              </Link>
            </li>
          </ul>
        </nav>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
          {SITE.offices.map((o) => (
            <div key={o.city}>
              <h2 className="flex items-center gap-2 label-track text-night-muted">
                <Spark className="size-4" /> {o.city}
              </h2>
              <address className="mt-4 text-[15px] leading-relaxed not-italic">
                {o.lines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
                <span className="mt-1 block text-night-muted">{o.hours}</span>
              </address>
            </div>
          ))}
        </div>
      </div>
      <div className="container-page flex flex-col gap-4 border-t border-night-line py-6 text-[13px] text-night-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {faDigits(String(new Date().getFullYear()))} {SITE.name}
        </p>
        <ul className="flex flex-wrap gap-x-6">
          <li>
            <a href={`mailto:${SITE.email}`} className="link-underline inline-flex min-h-10 min-w-10 items-center hover:text-white">
              {SITE.email}
            </a>
          </li>
          {SITE.social.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noreferrer" className="link-underline inline-flex min-h-10 min-w-10 items-center hover:text-white">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
