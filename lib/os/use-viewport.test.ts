import { act, renderHook } from '@testing-library/react'
import { createElement } from 'react'
import { hydrateRoot } from 'react-dom/client'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { useViewport } from './use-viewport'

describe('useViewport', () => {
  let originalInnerWidth: number
  beforeEach(() => {
    originalInnerWidth = window.innerWidth
  })
  afterEach(() => {
    Object.defineProperty(window, 'innerWidth', { value: originalInnerWidth, configurable: true })
  })

  it('returns isMobile=true when innerWidth < 768', () => {
    Object.defineProperty(window, 'innerWidth', { value: 480, configurable: true })
    const { result } = renderHook(() => useViewport())
    expect(result.current.isMobile).toBe(true)
  })

  it('returns isMobile=false when innerWidth >= 768', () => {
    Object.defineProperty(window, 'innerWidth', { value: 1280, configurable: true })
    const { result } = renderHook(() => useViewport())
    expect(result.current.isMobile).toBe(false)
  })

  it('hydrates the desktop HTML on a phone without discarding it', () => {
    function Shell() {
      return createElement('div', null, useViewport().isMobile ? 'mobile' : 'desktop')
    }
    Object.defineProperty(window, 'innerWidth', { value: 390, configurable: true })
    const container = document.createElement('div')
    container.innerHTML = renderToString(createElement(Shell))
    const original = container.firstChild
    expect(container.textContent).toBe('desktop')
    let root: ReturnType<typeof hydrateRoot>
    act(() => {
      root = hydrateRoot(container, createElement(Shell))
    })
    expect(container.firstChild).toBe(original)
    expect(container.textContent).toBe('mobile')
    act(() => root.unmount())
  })
})
