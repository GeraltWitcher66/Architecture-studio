import { useState, type ImgHTMLAttributes } from 'react'

import { PHOTOS, type PhotoKey } from '../content'
import { cx } from '../lib/cx'

/** Every image goes through here, picked by key from `PHOTOS` in content.ts. */
export function Photo({
  photo,
  className,
  imgClassName,
  grade = false,
  alt,
  ...rest
}: { photo: PhotoKey; className?: string; imgClassName?: string; grade?: boolean; alt?: string } & Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'>) {
  const [loaded, setLoaded] = useState(false)
  const p = PHOTOS[photo]
  return (
    <div className={cx('relative overflow-hidden bg-mist', !loaded && 'skeleton', className)}>
      <img
        src={p.src}
        alt={alt ?? p.alt}
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={cx('size-full object-cover transition-opacity duration-[var(--duration-slow)]', loaded ? 'opacity-100' : 'opacity-0', grade && 'photo-grade', imgClassName)}
        {...rest}
      />
    </div>
  )
}
