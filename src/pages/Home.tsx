import { ArrowLeft, ArrowRight } from 'lucide-react'
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

import { Avatar } from '../components/Avatar'
import { BracketLabel, BracketLink } from '../components/BracketLink'
import { ButtonArrow, ButtonLink, IconButton } from '../components/Button'
import { Tag } from '../components/Chip'
import { CountUp } from '../components/CountUp'
import { GlassCard } from '../components/GlassCard'
import { Marquee } from '../components/Marquee'
import { MenuButton } from '../components/MenuButton'
import { MetaRow } from '../components/MetaRow'
import { SectionHeading } from '../components/PageHeader'
import { Photo } from '../components/Photo'
import { ProgressRing } from '../components/ProgressRing'
import { ProjectCard } from '../components/ProjectCard'
import { ProjectStack } from '../components/ProjectStack'
import { Reveal } from '../components/Reveal'
import { Sparkline } from '../components/Sparkline'
import { StatFigure } from '../components/StatFigure'
import { FEATURED, HOME, PROJECTS, REVIEWS, SITE, type PhotoKey, type Project } from '../content'
import { cx } from '../lib/cx'
import { faDigits, formatNumber, pad2 } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { useReducedMotion } from '../lib/useReducedMotion'

const featured = FEATURED.map((slug) => PROJECTS.find((p) => p.slug === slug)!).filter(Boolean)
const AVATARS: PhotoKey[] = ['clientA', 'clientB', 'clientC', 'personE', 'personD']

export function Home() {
  useDocumentTitle()
  return (
    <>
      <Hero />
      <PhotoStage />
      <Marquee />
      <Showcase />
      <Approach />
      <SelectedWork />
      <CallToAction />
    </>
  )
}

// ---------------------------------------------------------------------------
// 1. White split hero: title + menu on the inline start, a cycling studio
//    figure on the inline end.

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="bg-paper">
      <div className="grid lg:min-h-[clamp(560px,45vw,660px)] lg:grid-cols-[57fr_43fr]">
        <div className="flex flex-col justify-between gap-16 px-5 pt-10 pb-8 md:px-10 lg:pt-[clamp(40px,3.9vw,56px)] lg:pe-6 lg:pb-[clamp(28px,2.6vw,38px)] lg:ps-[clamp(40px,4.5vw,64px)]">
          <h1 id="hero-title" className="font-display text-[clamp(2.6rem,0.5rem+4.6vw,4.55rem)] leading-[1.22]">
            <span className="block">{HOME.title[0]}</span>
            <span className="block text-ash">{HOME.title[1]}</span>
          </h1>
          <div className="flex items-end justify-between gap-6">
            <MenuButton size="hero" open={false} onClick={() => window.dispatchEvent(new Event('plinth:open-menu'))} />
            <ButtonLink to={`/work/${featured[0].slug}`} className="h-[clamp(44px,3.6vw,52px)] gap-7 px-[clamp(18px,1.6vw,24px)]" iconRight={<ButtonArrow />} aria-label={`${HOME.view} ${featured[0].name}`}>
              <span className="label-track">{HOME.view}</span>
            </ButtonLink>
          </div>
        </div>
        <HeroFigure />
      </div>
    </section>
  )
}

function HeroFigure() {
  const reduced = useReducedMotion()
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const stat = HOME.stats[i]
  useEffect(() => {
    if (reduced || paused) return
    const t = window.setInterval(() => setI((n) => (n + 1) % HOME.stats.length), 5200)
    return () => window.clearInterval(t)
  }, [reduced, paused])
  return (
    <div
      className="relative flex min-h-[420px] flex-col border-t border-line px-5 pt-8 pb-8 md:px-10 lg:border-t-0 lg:border-s lg:pt-[clamp(40px,3.9vw,56px)] lg:pe-10 lg:pb-[clamp(28px,2.6vw,38px)] lg:ps-[clamp(20px,1.6vw,24px)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <BracketLink to="/work" className="-mt-3 self-start">
        {HOME.explore}
      </BracketLink>
      <div className="flex flex-1 items-center justify-center py-10 lg:ps-[8%]">
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
            <StatFigure value={stat.value} unit={stat.unit || undefined} />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="flex items-end justify-between gap-6">
        <p aria-live="polite" className="font-display text-[clamp(1.1rem,0.85rem+0.6vw,1.45rem)]">
          {stat.label}
        </p>
        <button
          type="button"
          onClick={() => setI((n) => (n + 1) % HOME.stats.length)}
          className="inline-flex min-h-10 items-center rounded-full px-1"
        >
          <span className="sr-only">شماره بعدی، </span>
          <ProgressRing value={(i + 1) / HOME.stats.length} label={`${faDigits(String(i + 1))}/${faDigits(String(HOME.stats.length))}`} tone="ink" />
        </button>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// 2. Full-bleed photograph with the stacked project plates and a glass card.

function PhotoStage() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])
  const [order, setOrder] = useState(featured.map((p) => p.slug))
  const front = PROJECTS.find((p) => p.slug === order[0])!
  const back = PROJECTS.find((p) => p.slug === order[1])!
  const n = featured.findIndex((p) => p.slug === front.slug)
  const bringForward = () => setOrder((o) => [...o.slice(1), o[0]])
  return (
    <section ref={ref} aria-label="پروژه‌های شاخص" className="relative h-[clamp(700px,66vw,960px)] overflow-hidden bg-concrete">
      <motion.div style={{ y }} className="absolute -inset-y-[7%] inset-x-0">
        <Photo photo={front.cover} grade className="size-full" />
      </motion.div>
      <p aria-hidden className="pointer-events-none absolute bottom-[5%] start-1/2 w-max -translate-x-[38%] font-display text-[clamp(4.6rem,1rem+11vw,12rem)] leading-[0.95] text-white max-md:start-5 max-md:translate-x-0 rtl:translate-x-[38%] rtl:max-md:translate-x-0">
        <span className="block ps-[0.3em]">{HOME.bigWord[0]}</span>
        <span className="block">{HOME.bigWord[1]}</span>
      </p>
      <ProjectStack front={front} back={back} onBringForward={bringForward} className="absolute top-[4%] start-5 w-[min(76vw,340px)] md:start-[4.5%] md:w-[clamp(340px,36.5vw,525px)]" />
      <GlassCard className="absolute bottom-[34%] start-5 w-[min(calc(100vw-40px),400px)] p-4 md:bottom-auto md:start-[35.3%] md:top-[46%] md:w-[clamp(320px,27.7vw,400px)] md:p-5">
        <div className="flex items-start gap-4">
          <Avatar photo={AVATARS[n % AVATARS.length]} size={44} className="rounded-[var(--radius-xs)]" />
          <p className="text-[13px] leading-relaxed text-white/90">{front.quote}</p>
        </div>
        <div className="mt-4 flex items-end justify-between">
          <p className="flex items-baseline gap-3">
            <span className="font-figure text-[2.4rem] leading-none">{front.index}</span>
            <span className="text-[13px] text-white/90">{front.name}</span>
          </p>
          <Sparkline />
        </div>
      </GlassCard>
    </section>
  )
}

// ---------------------------------------------------------------------------
// 3. Dark project showcase with a pager through the featured work.

function Showcase() {
  const [i, setI] = useState(0)
  const p = featured[i]
  const go = (d: number) => setI((n) => (n + d + featured.length) % featured.length)
  return (
    <section aria-labelledby="showcase-title" className="on-dark overflow-hidden bg-night text-white">
      <div className="container-page pt-6">
        <MetaRow
          items={[
            { label: 'پروژه', value: p.name },
            { label: 'موقعیت', value: `${p.city}، ${p.country}` },
            { label: 'زیربنا', value: `${formatNumber(p.area)} متر مربع` },
            { label: 'گونه', value: p.typology },
          ]}
        />
      </div>
      <div className="container-page relative grid min-h-[clamp(560px,52vw,760px)] gap-8 py-14 lg:block">
        <h2 id="showcase-title" className="relative z-0 font-display text-[clamp(3.4rem,0.5rem+9vw,9.5rem)] leading-[1.05]">
          <AnimatePresence mode="wait">
            <motion.span key={p.slug} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className="block text-silver">
              {p.name.split(' ').map((w) => (
                <span key={w} className="block">
                  {w}
                </span>
              ))}
            </motion.span>
          </AnimatePresence>
        </h2>
        <div className="relative lg:absolute lg:top-[19%] lg:end-[var(--pad)] lg:w-[60%]" style={{ ['--pad' as string]: 'clamp(20px, 4.4vw, 64px)' }}>
          <AnimatePresence mode="wait">
            <motion.div key={p.slug} initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }} className="relative">
              <Photo photo={p.gallery[1] ?? p.cover} grade className="aspect-[16/9] rounded-[var(--radius-lg)]" />
              <p aria-hidden className="absolute end-[4%] bottom-[6%] font-display text-[clamp(1.5rem,1rem+1.6vw,2.6rem)] leading-[1.05] text-white">
                {HOME.bigWord[0]}
                <br />
                {HOME.bigWord[1]}
              </p>
            </motion.div>
          </AnimatePresence>
          <GlassCard className="mt-4 w-full lg:absolute lg:top-[16%] lg:-start-[18%] lg:mt-0 lg:w-[clamp(280px,24vw,350px)]">
            <div className="flex items-center justify-between text-[13px] text-white/90">
              <span>پروژه {faDigits(String(i + 1).padStart(2, '0'))}</span>
              <ProgressRing value={(i + 1) / featured.length} label={`${faDigits(String(i + 1))}/${faDigits(String(featured.length))}`} />
            </div>
            <p className="mt-3 flex items-start font-figure text-[clamp(2.8rem,2rem+2vw,3.6rem)] leading-none">
              <CountUp key={p.slug} value={p.area} />
              <span className="ms-2 font-display text-[0.45em] text-white/80">متر مربع</span>
            </p>
            <p className="mt-3 text-[12px] leading-relaxed text-white/85">{p.summary}</p>
          </GlassCard>
        </div>
        <div className="relative flex flex-col gap-6 lg:absolute lg:bottom-14 lg:start-[clamp(20px,4.4vw,64px)] lg:max-w-[360px]">
          <p className="text-[14px] leading-relaxed text-white/85">{p.body[0]}</p>
          <div className="flex items-center gap-4">
            <BracketLink to={`/work/${p.slug}`} tone="light" className="text-[13px]">
              دیدن پروژه کامل
            </BracketLink>
          </div>
          <div className="flex gap-2">
            <IconButton tone="glass" aria-label="پروژه قبلی" onClick={() => go(-1)}>
              <ArrowRight className="size-4" />
            </IconButton>
            <IconButton tone="glass" aria-label="پروژه بعدی" onClick={() => go(1)}>
              <ArrowLeft className="size-4" />
            </IconButton>
          </div>
        </div>
      </div>
      <div className="container-page pb-6">
        <MetaRow items={p.principles.map(([k, v]) => ({ label: k, value: <span title={v}>{k}</span> }))} />
      </div>
    </section>
  )
}

// ---------------------------------------------------------------------------
// 4. Approach: statement, principle tags, a stat card and the client cluster.

function Approach() {
  const a = HOME.approach
  const [i, setI] = useState(0)
  const card = a.cards[i]
  return (
    <section aria-labelledby="approach-title" className="border-b border-line bg-paper">
      <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[34fr_66fr]">
        <div className="flex flex-col justify-between gap-14 px-5 pt-16 pb-12 md:px-10 lg:border-e lg:border-line lg:pe-10 lg:ps-[clamp(40px,4.4vw,64px)]">
          <BracketLabel as="h2" className="self-start">
            <span id="approach-title">{a.label}</span>
          </BracketLabel>
          <div className="flex flex-col items-start gap-10 lg:items-center">
            <GlassCard tone="ash" className="w-[min(100%,270px)] p-5">
              <AnimatePresence mode="wait">
                <motion.p key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3 }} className="font-figure text-[3.6rem] leading-none">
                  {card.value}
                  {card.unit}
                </motion.p>
              </AnimatePresence>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-[13px]">{card.label}</span>
                <button type="button" onClick={() => setI((n) => (n + 1) % a.cards.length)} className="-me-2 inline-flex min-h-10 items-center rounded-full px-2">
                  <span className="sr-only">شماره بعدی، </span>
                  <ProgressRing value={(i + 1) / a.cards.length} label={`${faDigits(String(i + 1))}/${pad2(a.cards.length)}`} />
                </button>
              </div>
            </GlassCard>
            <ClientCluster />
          </div>
        </div>
        <div className="flex flex-col px-5 pt-14 md:px-10 lg:pt-16 lg:pe-[clamp(40px,4.4vw,64px)] lg:ps-12">
          <Reveal>
            <p className="max-w-[24ch] font-display text-[clamp(1.6rem,1.1rem+1.6vw,2.6rem)] leading-[1.5]">
              {a.lead} <span className="text-ash">{a.rest}</span>
            </p>
          </Reveal>
          <ul className="mt-8 flex flex-wrap gap-2" aria-label="اصول">
            {a.tags.map((t) => (
              <li key={t.label}>
                <Tag tone={t.tone}>{t.label}</Tag>
              </li>
            ))}
          </ul>
          <div className="mt-16 -me-5 border-t border-line pt-10 pb-12 md:-me-10 lg:mt-auto lg:-me-[clamp(40px,4.4vw,64px)]">
            <p className="font-display text-[clamp(1.1rem,0.85rem+0.6vw,1.45rem)]">{a.bigLabel}</p>
            <StatFigure value={a.bigValue} unit="٪" size="lg" bar={false} className="mt-6" />
          </div>
        </div>
      </div>
    </section>
  )
}

function ClientCluster() {
  const a = HOME.approach
  return (
    <div className="relative h-[220px] w-[260px]" role="group" aria-label={`${a.rating}، ${a.happy}`}>
      <Avatar photo={REVIEWS[0].photo} size={108} className="absolute top-2 start-2" />
      <Avatar photo={REVIEWS[1].photo} size={48} className="absolute top-14 end-4" />
      <Avatar photo={REVIEWS[2].photo} size={76} className="absolute bottom-0 start-[38%]" />
      <Tag tone="ink" size="sm" className="absolute top-0 end-6">
        {a.rating}
      </Tag>
      <Tag tone="ink" size="sm" className="absolute bottom-16 -start-2">
        {a.happy}
      </Tag>
    </div>
  )
}

// ---------------------------------------------------------------------------
// 5. Selected work and the closing call to action.

function SelectedWork() {
  const list: Project[] = PROJECTS.filter((p) => p.slug !== featured[0].slug).slice(0, 3)
  return (
    <section aria-labelledby="selected-title" className="container-page py-20 md:py-28">
      <SectionHeading id="selected-title" title={HOME.selected.title} action={<BracketLink to="/work">{HOME.selected.link}</BracketLink>} />
      <div className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {list.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.08}>
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function CallToAction() {
  const c = HOME.cta
  return (
    <section aria-labelledby="cta-title" className="bg-signal">
      <div className="container-page grid gap-10 py-20 md:py-24 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <h2 id="cta-title" className="font-display text-[clamp(2.6rem,1.2rem+5vw,6rem)] leading-[1.1]">
          <span className="block">{c.title[0]}</span>
          <span className="block text-ink/60">{c.title[1]}</span>
        </h2>
        <div className="flex flex-col items-start gap-6">
          <p className="max-w-md text-[17px] leading-relaxed">{c.body}</p>
          <div className="flex flex-wrap items-center gap-4">
            <ButtonLink to="/contact" size="lg" iconRight={<ButtonArrow />}>
              {c.button}
            </ButtonLink>
            <a href={`mailto:${SITE.email}`} className={cx('link-underline inline-flex min-h-10 items-center text-[15px] font-medium')}>
              {SITE.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
