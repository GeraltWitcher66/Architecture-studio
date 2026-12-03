import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router'

import { NAV } from '../content'
import { cx } from '../lib/cx'
import { ButtonArrow, ButtonLink } from './Button'
import { MenuButton } from './MenuButton'
import { MenuOverlay } from './MenuOverlay'
import { Wordmark } from './Wordmark'

/**
 * Sticky top bar. On the home page it stays hidden until the hero has scrolled
 * away (the hero carries its own oversized menu button).
 */
export function Header() {
  const { pathname } = useLocation()
  const home = pathname === '/'
  const [open, setOpen] = useState(false)
  const [past, setPast] = useState(false)
  useEffect(() => {
    if (!home) return
    const on = () => setPast(window.scrollY > Math.min(window.innerHeight * 0.6, 560))
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [home])
  useEffect(() => {
    const onOpen = () => setOpen(true)
    window.addEventListener('plinth:open-menu', onOpen)
    return () => window.removeEventListener('plinth:open-menu', onOpen)
  }, [])
  const hidden = home && !past
  return (
    <>
      <header
        className={cx(
          'top-0 z-50 w-full border-b border-line bg-paper/90 backdrop-blur-md transition-[transform,opacity] duration-[var(--duration-base)] ease-[var(--ease-out-soft)]',
          home ? 'fixed' : 'sticky',
          hidden && 'pointer-events-none -translate-y-full opacity-0',
        )}
        inert={hidden || undefined}
      >
        <div className="container-page flex h-[72px] items-center justify-between gap-6">
          <Wordmark />
          <nav aria-label="اصلی" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV.map((n) => (
                <li key={n.to}>
                  <NavLink
                    to={n.to}
                    className={({ isActive }) =>
                      cx('inline-flex h-10 items-center rounded-full px-4 text-[14px] font-medium transition-colors hover:bg-mist', isActive ? 'bg-mist text-ink' : 'text-muted hover:text-ink')
                    }
                  >
                    {n.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <ButtonLink to="/contact" size="sm" iconRight={<ButtonArrow />} className="max-[359px]:hidden">
              شروع پروژه
            </ButtonLink>
            <MenuButton open={open} onClick={() => setOpen(true)} className="lg:hidden" />
          </div>
        </div>
      </header>
      <MenuOverlay open={open} onClose={() => setOpen(false)} />
    </>
  )
}
