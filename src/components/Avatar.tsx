import type { PhotoKey } from '../content'
import { cx } from '../lib/cx'
import { Photo } from './Photo'

export function Avatar({ photo, size = 48, className, ring }: { photo: PhotoKey; size?: number; className?: string; ring?: boolean }) {
  return (
    <span className={cx('round block shrink-0 overflow-hidden rounded-full', ring && 'ring-4 ring-paper', className)} style={{ width: size, height: size }}>
      <Photo photo={photo} alt="" className="size-full" grade />
    </span>
  )
}
