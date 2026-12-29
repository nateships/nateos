'use client'
import Image from 'next/image'
import { DESKTOP_MIN } from '@/lib/os/use-viewport'
import { useSettings } from '@/lib/settings/store'

const FALLBACK_GRADIENT = 'linear-gradient(135deg, #2a3b5f 0%, #5e8bb8 50%, #b88a8a 100%)'

export function Wallpaper() {
  const url = useSettings((s) => s.wallpaper)
  return (
    <div className="absolute inset-0 -z-10" style={{ background: FALLBACK_GRADIENT }}>
      {/* The server renders the desktop shell even on phones. Let the browser
          skip the desktop download before the mobile shell mounts. */}
      <picture key={url}>
        <source media={`(min-width: ${DESKTOP_MIN}px)`} srcSet={url} />
        <Image
          src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'/%3E"
          alt=""
          fill
          fetchPriority="high"
          style={{ objectFit: 'cover' }}
          onError={(e) => {
            e.currentTarget.style.display = 'none'
          }}
        />
      </picture>
    </div>
  )
}
