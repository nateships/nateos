'use client'
import { useSyncExternalStore } from 'react'

export const DESKTOP_MIN = 768

export type Viewport = {
  isMobile: boolean
  width: number
}

function subscribe(onResize: () => void) {
  window.addEventListener('resize', onResize, { passive: true })
  return () => window.removeEventListener('resize', onResize)
}

export function useViewport(): Viewport {
  // Hydrate the same shell the server rendered before switching to the real viewport.
  const width = useSyncExternalStore(
    subscribe,
    () => window.innerWidth,
    () => 1280,
  )
  return { isMobile: width < DESKTOP_MIN, width }
}
