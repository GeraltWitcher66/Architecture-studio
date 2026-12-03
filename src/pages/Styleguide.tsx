import { ArrowRight, Bookmark, Plus, X } from 'lucide-react'
import { motion } from 'motion/react'
import { useState, type ReactNode } from 'react'

import { Accordion } from '../components/Accordion'
import { Avatar } from '../components/Avatar'
import { BracketButton, BracketLabel, BracketLink } from '../components/BracketLink'
import { Button, ButtonArrow, ButtonLink, IconButton, type ButtonVariant } from '../components/Button'
import { Chip, Tag, type TagTone } from '../components/Chip'
import { CountUp } from '../components/CountUp'
import { EmptyState } from '../components/EmptyState'
import { ChoiceGroup, Field, FormMessage, Input, Select, Textarea } from '../components/Field'
import { GlassCard } from '../components/GlassCard'
import { Lightbox } from '../components/Lightbox'
import { Marquee } from '../components/Marquee'
import { MenuButton } from '../components/MenuButton'
import { MetaRow } from '../components/MetaRow'
import { Modal } from '../components/Modal'
import { NewsletterForm } from '../components/NewsletterForm'
import { PageHeader, SectionHeading } from '../components/PageHeader'
import { Photo } from '../components/Photo'
import { PostCard } from '../components/PostCard'
import { ProgressRing } from '../components/ProgressRing'
import { ProjectCard, ProjectRow } from '../components/ProjectCard'
import { ProjectPlate } from '../components/ProjectStack'
import { SaveButton } from '../components/SaveButton'
import { Segmented } from '../components/Segmented'
import { Spark } from '../components/Spark'
import { Sparkline } from '../components/Sparkline'
import { StatFigure } from '../components/StatFigure'
import { Stepper } from '../components/Stepper'
import { useToast } from '../components/Toast'
import { Wordmark } from '../components/Wordmark'
import { FAQS, POSTS, PROJECTS } from '../content'
import { cx } from '../lib/cx'
import { faDigits } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'

// Token tables (mirror @theme in src/styles.css).
const COLORS = [
  { name: 'Paper', token: '--color-paper', hex: '#ffffff', use: 'پس‌زمینه صفحه' },
  { name: 'Mist', token: '--color-mist', hex: '#f4f4f2', use: 'کارت‌ها، پرکردن هاور، قاب تصویر' },
  { name: 'Line', token: '--color-line', hex: '#e4e4e2', use: 'خطوط مو و جداکننده‌ها' },
  { name: 'Line strong', token: '--color-line-strong', hex: '#cbcbc8', use: 'حاشیه ورودی، چیپ و دکمه آیکون' },
  { name: 'Ink', token: '--color-ink', hex: '#0a0a0a', use: 'متن، دکمه‌های توپر' },
  { name: 'Ink 2', token: '--color-ink-2', hex: '#262626', use: 'هاور دکمه توپر، متن بلند' },
  { name: 'Muted', token: '--color-muted', hex: '#5c5c5a', use: 'متن ثانویه (AA روی سفید)' },
  { name: 'Ash', token: '--color-ash', hex: '#8c8c8a', use: 'خط دوم تیترها؛ فقط متن بزرگ' },
  { name: 'Night', token: '--color-night', hex: '#050505', use: 'بخش‌های تیره، منو، پانوشت' },
  { name: 'Night 2', token: '--color-night-2', hex: '#141414', use: 'سطوح برجسته روی تیره' },
  { name: 'Night muted', token: '--color-night-muted', hex: '#a7a7a5', use: 'متن ثانویه روی تیره' },
  { name: 'Concrete', token: '--color-concrete', hex: '#6b6b69', use: 'کارت عدد خاکستری (متن سفید AA)' },
  { name: 'Signal', token: '--color-signal', hex: '#ffe500', use: 'پلاک پروژه، تأکید، فوکوس روی تیره' },
  { name: 'Flare', token: '--color-flare', hex: '#ff5a1f', use: 'جرقه‌ها، پلاک دوم؛ فقط پرکردن' },
  { name: 'Success', token: '--color-success', hex: '#17703a', use: 'تأییدها' },
  { name: 'Danger', token: '--color-danger', hex: '#b42318', use: 'خطاها' },
]

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const contrast = (a: string, b: string) => {
  const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m)
  return (x + 0.05) / (y + 0.05)
}

const TYPE = [
  { label: 'شماره بزرگ', spec: 'Vazirmatn 700، clamp(7rem → 15.5rem)، ارتفاع خط ۰٫۹۵', node: <span className="font-figure text-[clamp(5rem,3rem+8vw,10rem)]">۹۵</span> },
  { label: 'نمایش XL', spec: 'Vazirmatn 700، clamp(2.6rem → 4.55rem)، ارتفاع خط ۱٫۲۲', node: <span className="font-display text-[clamp(2.6rem,0.5rem+4.6vw,4.55rem)]">فضاهایی صادقانه</span> },
  { label: 'تیتر صفحه', spec: 'clamp(2.75rem → 6rem)', node: <span className="font-display text-[clamp(2.75rem,1.4rem+3vw,4.5rem)]">کارهای گزیده</span> },
  { label: 'پلاک', spec: 'clamp(1.1rem → 3.15rem)، ارتفاع خط ۱٫۲۵', node: <span className="font-display text-[2.2rem]">خانه ۰۱</span> },
  { label: 'بیانیه', spec: 'Vazirmatn 700، clamp(1.6rem → 2.6rem)، ارتفاع خط ۱٫۵', node: <span className="font-display text-[1.7rem] leading-[1.5]">برای نور طراحی شده، برای زندگی ساخته شده.</span> },
  { label: 'متن', spec: 'Vazirmatn 400، ۱۶–۱۷px، ۱٫۸', node: <span className="text-[17px] leading-relaxed text-muted">پیش از خانه، خیابان را می‌کشیم.</span> },
  { label: 'برچسب', spec: 'Vazirmatn 600، 12px، فاصله حروف ۰٫۰۲em', node: <span className="label-track">دیدن کارها</span> },
]
const SPACING = [4, 8, 12, 16, 24, 32, 40, 64, 96, 128]
const RADII = [
  { name: 'xs', value: '8px', use: 'تصویرهای کوچک' },
  { name: 'sm', value: '12px', use: 'ورودی‌ها، کاشی‌های انتخاب' },
  { name: 'md', value: '18px', use: 'عکس‌ها، کارت‌های شیشه‌ای' },
  { name: 'lg', value: '26px', use: 'پلاک‌ها، پنل‌ها، دیالوگ‌ها' },
  { name: 'xl', value: '34px', use: 'بلوک‌های بزرگ شاخص' },
  { name: 'full', value: '9999px', use: 'دکمه‌ها و چیپ‌ها (با ‎.round از squircle بیرون می‌آیند)' },
]
const SHADOWS = [
  { name: 'card', use: 'پلاک‌ها، کارت عدد' },
  { name: 'glass', use: 'کارت شیشه‌ای روی عکس' },
  { name: 'float', use: 'دیالوگ‌ها، توست‌ها' },
  { name: 'focus', use: 'ورودی فوکوس‌شده' },
]
const MOTION = [
  { name: 'fast', value: '160ms', use: 'رنگ هاور، فشار' },
  { name: 'base', value: '320ms', use: 'فلش‌ها، آکولادها، خطوط منو' },
  { name: 'slow', value: '700ms', use: 'ظهورها، محو شدن عکس' },
  { name: 'count', value: '1400ms', use: 'شماره‌های شمارشی' },
  { name: 'marquee', value: '42s', use: 'حلقه نوار گونه‌ها' },
  { name: 'ease-out-soft', value: 'cubic-bezier(0.22, 1, 0.36, 1)', use: 'هر چیزی که وارد می‌شود' },
  { name: 'ease-in-out-soft', value: 'cubic-bezier(0.65, 0, 0.35, 1)', use: 'پرده منو' },
]

const SECTIONS = [
  ['colour', 'رنگ'],
  ['type', 'تایپوگرافی'],
  ['space', 'فاصله، شعاع، سایه'],
  ['motion', 'حرکت'],
  ['buttons', 'دکمه‌ها'],
  ['links', 'آکولاد و منو'],
  ['chips', 'چیپ و برچسب'],
  ['forms', 'فیلدهای فرم'],
  ['selection', 'انتخاب و گام‌ها'],
  ['cards', 'کارت‌ها'],
  ['figures', 'اعداد و متا'],
  ['overlays', 'لایه‌های روی‌هم'],
  ['lists', 'فهرست‌ها و خالی'],
  ['bands', 'نوارها و سرصفحه'],
] as const

const STATES = [undefined, 'hover', 'focus', 'pressed'] as const
const VARIANTS: ButtonVariant[] = ['solid', 'outline', 'ghost', 'signal', 'light', 'outline-light']
const STATE_LABELS: Record<string, string> = { default: 'عادی', hover: 'هاور', focus: 'فوکوس', pressed: 'فشرده', disabled: 'غیرفعال', loading: 'در حال بارگذاری' }

function Block({ id, title, children, dark }: { id: string; title: string; children: ReactNode; dark?: boolean }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-24 border-t border-line py-14">
      <h2 id={`${id}-h`} className="font-display text-[clamp(1.8rem,1.5rem+1.2vw,2.6rem)]">
        {title}
      </h2>
      <div className={cx('mt-8', dark && 'on-dark rounded-[var(--radius-lg)] bg-night p-6 text-white')}>{children}</div>
    </section>
  )
}

function Cell({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className={cx('flex flex-col items-start gap-3', className)}>
      <span className="text-[12px] text-muted">{label}</span>
      {children}
    </div>
  )
}

export function Styleguide() {
  useDocumentTitle('راهنمای سبک')
  const toast = useToast()
  const [modal, setModal] = useState(false)
  const [lightbox, setLightbox] = useState<number | null>(null)
  const [seg, setSeg] = useState<'grid' | 'list'>('grid')
  const [step, setStep] = useState(1)
  const [choice, setChoice] = useState('خانه جدید')
  const [chip, setChip] = useState(true)
  const [replay, setReplay] = useState(0)
  const p = PROJECTS[0]

  return (
    <>
      <PageHeader eyebrow="سیستم طراحی" title={['راهنمای سبک', 'با اجزای واقعی']} intro="همه توکن‌ها و اجزای سایت، در هر حالت و گونه. حالت‌های هاور، فوکوس و فشرده با صفت data-force روی همان جزء واقعی ثابت شده‌اند." />
      <div className="container-page grid gap-10 py-10 lg:grid-cols-[13rem_1fr]">
        <nav aria-label="بخش‌های راهنما" className="lg:sticky lg:top-24 lg:self-start">
          <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-0">
            {SECTIONS.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className="inline-flex min-h-10 items-center rounded-full px-3 text-[14px] text-muted hover:bg-mist hover:text-ink lg:px-0 lg:hover:bg-transparent">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="min-w-0">
          <Block id="colour" title="رنگ">
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {COLORS.map((c) => {
                const onWhite = contrast(c.hex, '#ffffff')
                const onInk = contrast(c.hex, '#0a0a0a')
                return (
                  <li key={c.token} className="overflow-hidden rounded-[var(--radius-md)] border border-line">
                    <div className="flex h-24 items-end justify-between p-3 text-[12px] font-medium" style={{ background: c.hex, color: onWhite > onInk ? '#fff' : '#0a0a0a' }}>
                      <span>آا</span>
                      <span>{(onWhite > onInk ? onWhite : onInk).toFixed(1)}:1</span>
                    </div>
                    <div className="p-3">
                      <p className="font-medium">{c.name}</p>
                      <p className="text-[12px] text-muted">
                        <code>{c.hex}</code> <code>{c.token}</code>
                      </p>
                      <p className="mt-1 text-[12px] text-muted">{c.use}</p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </Block>

          <Block id="type" title="تایپوگرافی">
            <p className="text-[15px] leading-relaxed text-muted">وزیرمتن برای تیتر و اعداد، و همان قلم برای متن. تیترها سنگین‌اند، بدون فاصله حروف منفی و با ارتفاع خط بازتر تا فارسی نفس بکشد.</p>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {TYPE.map((t) => (
                <li key={t.label} className="grid gap-3 py-6 md:grid-cols-[12rem_1fr] md:items-center">
                  <div>
                    <p className="font-medium">{t.label}</p>
                    <p className="text-[12px] text-muted">{t.spec}</p>
                  </div>
                  <div className="min-w-0 overflow-hidden">{t.node}</div>
                </li>
              ))}
            </ul>
          </Block>

          <Block id="space" title="فاصله، شعاع، سایه">
            <ul className="flex flex-wrap items-end gap-4">
              {SPACING.map((s) => (
                <li key={s} className="flex flex-col items-center gap-2">
                  <span className="block bg-signal" style={{ width: s, height: s }} />
                  <span className="text-[12px] text-muted tabular-nums">{faDigits(String(s))}</span>
                </li>
              ))}
            </ul>
            <ul className="mt-10 grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {RADII.map((r) => (
                <li key={r.name}>
                  <div className={cx('h-24 border border-ink bg-mist', r.name === 'full' && 'round')} style={{ borderRadius: r.name === 'full' ? 9999 : `var(--radius-${r.name})` }} />
                  <p className="mt-2 font-medium">
                    {r.name} <span className="text-muted">{r.value}</span>
                  </p>
                  <p className="text-[12px] text-muted">{r.use}</p>
                </li>
              ))}
            </ul>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {SHADOWS.map((s) => (
                <li key={s.name}>
                  <div className={cx('h-24 rounded-[var(--radius-md)]', s.name === 'glass' ? 'glass' : 'bg-paper')} style={{ boxShadow: `var(--shadow-${s.name})` }} />
                  <p className="mt-3 font-medium">{s.name}</p>
                  <p className="text-[12px] text-muted">{s.use}</p>
                </li>
              ))}
            </ul>
          </Block>

          <Block id="motion" title="حرکت">
            <div className="flex flex-wrap items-center gap-4">
              <Button variant="outline" size="sm" onClick={() => setReplay((n) => n + 1)}>
                پخش دوباره
              </Button>
              <p className="text-[13px] leading-relaxed text-muted">حرکت به تنظیم کاهش حرکت بازدیدکننده احترام می‌گذارد: حلقه‌ها می‌ایستند و شماره‌ها بی‌درنگ به مقدار نهایی می‌رسند.</p>
            </div>
            <ul className="mt-8 grid gap-3">
              {MOTION.map((m, i) => (
                <li key={m.name} className="grid items-center gap-4 rounded-[var(--radius-sm)] border border-line p-4 md:grid-cols-[12rem_1fr_14rem]">
                  <div>
                    <p className="font-medium">{m.name}</p>
                    <p className="text-[12px] text-muted">{m.value}</p>
                  </div>
                  <div className="relative h-3 overflow-hidden rounded-full bg-mist">
                    <motion.span
                      key={`${m.name}-${replay}`}
                      className="round absolute top-0 left-0 block size-3 rounded-full bg-ink"
                      initial={{ left: '0%' }}
                      animate={{ left: 'calc(100% - 12px)' }}
                      transition={{ duration: [0.16, 0.32, 0.7, 1.4, 3, 0.7, 0.7][i], ease: i === 6 ? [0.65, 0, 0.35, 1] : [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                  <p className="text-[12px] text-muted">{m.use}</p>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex items-end gap-10">
              <StatFigure key={replay} value={95} unit="٪" size="md" bar={false} />
              <p className="text-[13px] text-muted">
                شمارش: <CountUp key={`c${replay}`} value={420} /> متر مربع
              </p>
            </div>
          </Block>

          <Block id="buttons" title="دکمه‌ها">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] border-separate border-spacing-y-3 text-start text-[12px] text-muted">
                <thead>
                  <tr>
                    <th scope="col" className="text-start font-medium">
                      گونه
                    </th>
                    {['عادی', 'هاور', 'فوکوس', 'فشرده', 'غیرفعال', 'بارگذاری'].map((h) => (
                      <th key={h} scope="col" className="text-start font-medium">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {VARIANTS.map((v) => {
                    const dark = v === 'light' || v === 'outline-light'
                    return (
                      <tr key={v} className={dark ? 'on-dark' : undefined}>
                        <th scope="row" className="pe-4 font-medium text-ink">
                          {v}
                        </th>
                        {[...STATES, 'disabled', 'loading'].map((s) => (
                          <td key={String(s)} className={cx('p-2', dark && 'bg-night first:rounded-s-[var(--radius-sm)]')}>
                            <Button variant={v} size="sm" force={s === 'disabled' || s === 'loading' ? undefined : (s as (typeof STATES)[number])} disabled={s === 'disabled'} loading={s === 'loading'} tabIndex={-1}>
                              دکمه
                            </Button>
                          </td>
                        ))}
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
            <div className="mt-8 flex flex-wrap items-end gap-6">
              <Cell label="اندازه‌ها sm / md / lg">
                <div className="flex flex-wrap items-center gap-3">
                  <Button size="sm">کوچک</Button>
                  <Button size="md">متوسط</Button>
                  <Button size="lg">بزرگ</Button>
                </div>
              </Cell>
              <Cell label="با فلش (پیوند)">
                <ButtonLink to="/work" iconRight={<ButtonArrow />}>
                  <span className="label-track">مشاهده</span>
                </ButtonLink>
              </Cell>
              <Cell label="با آیکون">
                <Button variant="outline" icon={<Plus className="size-4" aria-hidden />}>
                  افزودن
                </Button>
              </Cell>
            </div>
            <div className="mt-8 flex flex-wrap items-end gap-6">
              {(['default', 'ink'] as const).map((tone) =>
                STATES.map((s) => (
                  <Cell key={`${tone}-${s}`} label={`آیکون ${tone} ${STATE_LABELS[s ?? 'default']}`}>
                    <IconButton tone={tone} force={s} aria-label="بعدی" tabIndex={-1}>
                      <ArrowRight className="size-4 rtl:-scale-x-100" />
                    </IconButton>
                  </Cell>
                )),
              )}
              <Cell label="آیکون غیرفعال">
                <IconButton aria-label="بعدی" disabled>
                  <ArrowRight className="size-4 rtl:-scale-x-100" />
                </IconButton>
              </Cell>
              <Cell label="ذخیره (زنده)">
                <SaveButton slug={p.slug} name={p.name} />
              </Cell>
            </div>
            <div className="on-dark mt-6 flex flex-wrap gap-6 rounded-[var(--radius-lg)] bg-night p-6">
              {STATES.map((s) => (
                <div key={String(s)} className="flex flex-col items-start gap-3">
                  <span className="text-[12px] text-night-muted">شیشه‌ای {STATE_LABELS[s ?? 'default']}</span>
                  <IconButton tone="glass" force={s} aria-label="ذخیره" tabIndex={-1}>
                    <Bookmark className="size-4" />
                  </IconButton>
                </div>
              ))}
              <div className="flex flex-col items-start gap-3">
                <span className="text-[12px] text-night-muted">شیشه‌ای، روشن</span>
                <IconButton tone="glass" aria-pressed aria-label="ذخیره‌شده" tabIndex={-1}>
                  <Bookmark className="size-4" fill="currentColor" />
                </IconButton>
              </div>
            </div>
          </Block>

          <Block id="links" title="آکولاد و منو">
            <div className="flex flex-wrap gap-10">
              {([undefined, 'hover', 'focus'] as const).map((s) => (
                <Cell key={String(s)} label={`پیوند آکولادی ${STATE_LABELS[s ?? 'default']}`}>
                  <BracketLink to="/work" force={s} tabIndex={s ? -1 : undefined}>
                    دیدن کارها
                  </BracketLink>
                </Cell>
              ))}
              <Cell label="دکمه آکولادی غیرفعال">
                <BracketButton disabled>دیدن پروژه</BracketButton>
              </Cell>
              <Cell label="برچسب آکولادی (ثابت)">
                <BracketLabel>رویکرد ما</BracketLabel>
              </Cell>
              <Cell label="پیوند متنی">
                <a href="#links" className="link-underline inline-flex min-h-10 items-center font-medium">
                  studio@plinth.example
                </a>
              </Cell>
            </div>
            <div className="mt-10 flex flex-wrap items-end gap-10">
              {([undefined, 'hover', 'focus'] as const).map((s) => (
                <Cell key={String(s)} label={`منوی بزرگ ${STATE_LABELS[s ?? 'default']}`}>
                  <MenuButton size="hero" open={false} force={s} tabIndex={-1} />
                </Cell>
              ))}
              <Cell label="منوی کوچک">
                <MenuButton open={false} onClick={() => window.dispatchEvent(new Event('plinth:open-menu'))} />
              </Cell>
              <Cell label="نشان‌نوشت">
                <Wordmark />
              </Cell>
              <Cell label="جرقه">
                <Spark className="size-8" />
              </Cell>
            </div>
          </Block>

          <Block id="chips" title="چیپ و برچسب">
            <div className="flex flex-wrap gap-6">
              <Cell label="چیپ عادی">
                <Chip count={8} tabIndex={-1}>
                  مسکونی
                </Chip>
              </Cell>
              <Cell label="چیپ هاور">
                <Chip count={8} force="hover" tabIndex={-1}>
                  مسکونی
                </Chip>
              </Cell>
              <Cell label="چیپ فوکوس">
                <Chip count={8} force="focus" tabIndex={-1}>
                  مسکونی
                </Chip>
              </Cell>
              <Cell label="چیپ فعال (کلید زنده)">
                <Chip count={3} active={chip} onClick={() => setChip((c) => !c)}>
                  فرهنگی
                </Chip>
              </Cell>
              <Cell label="چیپ غیرفعال">
                <Chip disabled>اداری</Chip>
              </Cell>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {(['signal', 'outline', 'ink', 'flare', 'mist'] as TagTone[]).map((t) => (
                <Tag key={t} tone={t}>
                  {t}
                </Tag>
              ))}
              <Tag size="sm">کوچک</Tag>
            </div>
            <div className="on-dark mt-6 flex flex-wrap gap-3 rounded-[var(--radius-lg)] bg-night p-6">
              <Tag tone="glass">شیشه‌ای</Tag>
              <Chip tone="light" count={2}>
                روی تیره
              </Chip>
              <Chip tone="light" active count={2}>
                روی تیره، فعال
              </Chip>
            </div>
          </Block>

          <Block id="forms" title="فیلدهای فرم">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Field label="عادی" hint="متن راهنما">
                {(a) => <Input {...a} placeholder="کاماکورا، ژاپن" />}
              </Field>
              <Field label="هاور">
                {(a) => <Input {...a} force="hover" defaultValue="کاماکورا" />}
              </Field>
              <Field label="فوکوس">
                {(a) => <Input {...a} force="focus" defaultValue="کاماکورا" />}
              </Field>
              <Field label="خطا" error="نشانی ایمیل معتبر وارد کنید.">
                {(a) => <Input {...a} defaultValue="aiko@" />}
              </Field>
              <Field label="غیرفعال">
                {(a) => <Input {...a} disabled defaultValue="قابل ویرایش نیست" />}
              </Field>
              <Field label="انتخابی" optional>
                {(a) => (
                  <Select {...a} defaultValue="">
                    <option value="">یک بازه انتخاب کنید</option>
                    <option>کمتر از ۵۰ میلیون ین</option>
                  </Select>
                )}
              </Field>
              <Field label="متن بلند" className="md:col-span-2" hint="۰ از ۳٬۰۰۰ نویسه">
                {(a) => <Textarea {...a} rows={3} placeholder="برایمان بگویید" />}
              </Field>
              <Field label="بازه">
                {(a) => <input {...a} type="range" min={0} max={100} defaultValue={40} className="h-10 w-full accent-ink" />}
              </Field>
            </div>
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <ChoiceGroup name="sg-choice" label="کاشی‌های انتخاب" options={['خانه جدید', 'طراحی داخلی', 'هتلداری', 'فضای کار']} value={choice} onChange={setChoice} />
              <ChoiceGroup name="sg-choice-err" label="کاشی‌های انتخاب، با خطا" options={['زمین دارم', 'فقط در حال بررسی']} value="" onChange={() => {}} error="مرحله‌ای که در آن هستید را انتخاب کنید." />
            </div>
            <div className="mt-8 grid gap-3 md:grid-cols-2">
              <FormMessage tone="error">لطفاً بخش‌های مشخص‌شده را بررسی کنید.</FormMessage>
              <FormMessage tone="success">درخواست دریافت شد. شماره پیگیری PL-7K2Q9A.</FormMessage>
            </div>
            <div className="on-dark mt-8 max-w-md rounded-[var(--radius-lg)] bg-night p-6">
              <NewsletterForm />
            </div>
          </Block>

          <Block id="selection" title="انتخاب و گام‌ها">
            <div className="flex flex-wrap items-center gap-8">
              <Segmented
                label="چیدمان"
                value={seg}
                onChange={setSeg}
                options={[
                  { value: 'grid', label: 'شبکه' },
                  { value: 'list', label: 'فهرست' },
                ]}
              />
              <ProgressRing value={0.4} label="۲/۵" tone="ink" />
            </div>
            <div className="mt-8 max-w-2xl">
              <Stepper steps={['پروژه', 'دامنه کار', 'شما', 'بازبینی']} current={step} onSelect={setStep} />
              <div className="mt-4 flex gap-2">
                <Button size="sm" variant="outline" onClick={() => setStep((s) => Math.max(0, s - 1))}>
                  بازگشت
                </Button>
                <Button size="sm" onClick={() => setStep((s) => Math.min(3, s + 1))}>
                  مرحله بعد
                </Button>
              </div>
            </div>
          </Block>

          <Block id="cards" title="کارت‌ها">
            <div className="grid gap-8 md:grid-cols-3">
              <Cell label="کارت پروژه عادی">
                <ProjectCard project={PROJECTS[1]} className="w-full" />
              </Cell>
              <Cell label="کارت پروژه هاور">
                <ProjectCard project={PROJECTS[2]} force="hover" className="w-full" />
              </Cell>
              <Cell label="کارت پروژه فوکوس">
                <ProjectCard project={PROJECTS[3]} force="focus" className="w-full" />
              </Cell>
            </div>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {PROJECTS.slice(0, 3).map((q) => (
                <Cell key={q.slug} label={`پلاک ${q.tone}`}>
                  <ProjectPlate project={q} className="w-full" />
                </Cell>
              ))}
            </div>
            <div className="mt-10 grid gap-8 md:grid-cols-2">
              <Cell label="کارت مقاله">
                <PostCard post={POSTS[0]} className="w-full" />
              </Cell>
              <div className="flex flex-col gap-6">
                <Cell label="عکس در حال بارگذاری (اسکلت)">
                  <div className="skeleton aspect-[16/9] w-full rounded-[var(--radius-md)]" />
                </Cell>
                <Cell label="آواتارها">
                  <div className="flex items-center gap-3">
                    <Avatar photo="personA" size={64} />
                    <Avatar photo="personD" size={48} />
                    <Avatar photo="personE" size={36} />
                  </div>
                </Cell>
              </div>
            </div>
            <div className="relative mt-10 overflow-hidden rounded-[var(--radius-lg)]">
              <Photo photo="monolith" grade className="aspect-[21/9]" />
              <div className="absolute inset-0 flex flex-wrap items-center justify-center gap-6 p-6">
                <GlassCard className="w-[320px]">
                  <div className="flex items-start gap-4">
                    <Avatar photo="personA" size={44} className="rounded-[var(--radius-xs)]" />
                    <p className="text-[13px] leading-relaxed text-white/90">{p.quote}</p>
                  </div>
                  <div className="mt-4 flex items-end justify-between">
                    <p className="flex items-baseline gap-3">
                      <span className="font-figure text-[2.4rem] leading-none">{p.index}</span>
                      <span className="text-[13px]">{p.name}</span>
                    </p>
                    <Sparkline />
                  </div>
                </GlassCard>
                <GlassCard tone="ash" className="w-[240px]">
                  <p className="font-figure text-[3.6rem] leading-none">۹۵٪</p>
                  <div className="mt-3 flex items-center justify-between text-[13px]">
                    دسترسی به نور روز <ProgressRing value={1 / 3} label="۱/۰۳" />
                  </div>
                </GlassCard>
              </div>
            </div>
          </Block>

          <Block id="figures" title="اعداد و متا">
            <div className="grid gap-12 md:grid-cols-3">
              <StatFigure value={95} unit="٪" size="lg" />
              <StatFigure value={70} unit="٪" size="lg" bar={false} />
              <StatFigure value={420} unit="متر مربع" size="md" bar={false} />
            </div>
            <MetaRow
              tone="ink"
              className="mt-12"
              items={[
                { label: 'پروژه', value: p.name },
                { label: 'موقعیت', value: `${p.city}، ${p.country}` },
                { label: 'زیربنا', value: `${p.area} متر مربع` },
                { label: 'سال', value: `${p.year}` },
              ]}
            />
            <div className="on-dark mt-6 rounded-[var(--radius-lg)] bg-night p-6 text-white">
              <MetaRow items={p.principles.map(([k]) => ({ label: k, value: k }))} />
            </div>
          </Block>

          <Block id="overlays" title="لایه‌های روی‌هم">
            <div className="flex flex-wrap gap-3">
              <Button onClick={() => setModal(true)}>باز کردن دیالوگ</Button>
              <Button variant="outline" onClick={() => setLightbox(0)}>
                باز کردن گالری
              </Button>
              <Button variant="outline" onClick={() => window.dispatchEvent(new Event('plinth:open-menu'))}>
                باز کردن منو
              </Button>
              <Button variant="signal" onClick={() => toast('کازا نوما ذخیره شد')}>
                نمایش توست
              </Button>
            </div>
            <Modal open={modal} onClose={() => setModal(false)} title="یک دیالوگ" description="فوکوس اینجا حبس می‌شود؛ Escape آن را می‌بندد و فوکوس به دکمه بازمی‌گردد.">
              <div className="flex flex-col gap-5">
                <Field label="نام شما">{(a) => <Input {...a} data-autofocus />}</Field>
                <div className="flex gap-3">
                  <Button onClick={() => setModal(false)}>تأیید</Button>
                  <Button variant="ghost" icon={<X className="size-4" aria-hidden />} onClick={() => setModal(false)}>
                    انصراف
                  </Button>
                </div>
              </div>
            </Modal>
            <Lightbox photos={p.gallery} index={lightbox} onIndex={setLightbox} onClose={() => setLightbox(null)} title={p.name} />
          </Block>

          <Block id="lists" title="فهرست‌ها و خالی">
            <Accordion items={FAQS.slice(0, 3).map((f, i) => ({ id: `sg-${i}`, title: f.q, body: f.a }))} defaultOpen="sg-0" />
            <ul className="mt-10 border-t border-line">
              {PROJECTS.slice(0, 2).map((q) => (
                <ProjectRow key={q.slug} project={q} />
              ))}
            </ul>
            <EmptyState className="mt-10" title="هنوز چیزی ذخیره نشده" body="با نشانک هر پروژه آن را اینجا نگه دارید." action={<Button variant="outline">نمایش همه پروژه‌ها</Button>} />
          </Block>

          <Block id="bands" title="نوارها و سرصفحه">
            <SectionHeading title="تیتر بخش" eyebrow="برچسب" action={<BracketLink to="/work">همه پروژه‌ها</BracketLink>} />
          </Block>
        </div>
      </div>
      <Marquee />
    </>
  )
}
