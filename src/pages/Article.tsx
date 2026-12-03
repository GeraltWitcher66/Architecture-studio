import { ArrowRight, Link2 } from 'lucide-react'
import { Link, useParams } from 'react-router'

import { BracketLabel } from '../components/BracketLink'
import { Button } from '../components/Button'
import { Tag } from '../components/Chip'
import { Photo } from '../components/Photo'
import { PostCard } from '../components/PostCard'
import { useToast } from '../components/Toast'
import { POSTS } from '../content'
import { faDigits, formatDate } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { NotFound } from './NotFound'

export function Article() {
  const { slug } = useParams()
  const post = POSTS.find((p) => p.slug === slug)
  useDocumentTitle(post?.title ?? 'صفحه پیدا نشد')
  const toast = useToast()
  if (!post) return <NotFound />
  const related = POSTS.filter((p) => p.slug !== post.slug).slice(0, 3)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      toast('نشانی کپی شد')
    } catch {
      toast('نشانی را از نوار مرورگر کپی کنید')
    }
  }
  return (
    <article>
      <header className="container-page pt-12 pb-10 md:pt-16">
        <Link to="/journal" className="link-underline inline-flex min-h-10 items-center gap-2 text-sm text-muted hover:text-ink">
          <ArrowRight className="size-4" aria-hidden /> مجله
        </Link>
        <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-muted">
          <Tag tone={post.category === 'جایزه' ? 'signal' : 'outline'} size="sm">
            {post.category}
          </Tag>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>{faDigits(String(post.minutes))} دقیقه مطالعه</span>
        </div>
        <h1 className="mt-6 max-w-5xl font-display text-[clamp(2.2rem,1.2rem+3.6vw,4.4rem)] leading-[1.25] text-balance">{post.title}</h1>
      </header>
      <div className="container-page">
        <Photo photo={post.photo} grade className="aspect-[21/9] rounded-[var(--radius-lg)]" />
      </div>
      <div className="container-page grid gap-10 py-16 lg:grid-cols-[1fr_2fr]">
        <aside className="flex flex-col items-start gap-4">
          <BracketLabel>مجله پلینت</BracketLabel>
          <Button variant="outline" size="sm" icon={<Link2 className="size-4" aria-hidden />} onClick={copy}>
            کپی نشانی
          </Button>
        </aside>
        <div className="max-w-2xl">
          <p className="font-display text-[clamp(1.3rem,1.2rem+0.8vw,1.8rem)] leading-[1.7]">{post.excerpt}</p>
          <div className="mt-8 space-y-6 text-[18px] leading-[2] text-ink-2">
            {post.body.map((b) => (
              <p key={b.slice(0, 24)}>{b}</p>
            ))}
          </div>
        </div>
      </div>
      <section aria-labelledby="more" className="border-t border-line">
        <div className="container-page py-16">
          <h2 id="more" className="font-display text-[clamp(1.8rem,1.5rem+1.2vw,2.6rem)]">
            بیشتر از مجله
          </h2>
          <div className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-3">
            {related.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>
    </article>
  )
}
