import { describe, expect, it } from 'vitest'
import { desktopReducer, initialDesktopState, normalizeBounds, type Viewport } from './desktop'

describe('desktopReducer', () => {
  it('opens an app and focuses it without creating duplicate windows', () => {
    const opened = desktopReducer(initialDesktopState, { type: 'open-app', appId: 'projects' })
    const focused = desktopReducer(opened, { type: 'open-app', appId: 'projects' })

    expect(focused.windows).toHaveLength(1)
    expect(focused.windows[0].appId).toBe('projects')
    expect(focused.windows[0].isMinimized).toBe(false)
    expect(focused.focusedApp).toBe('projects')
  })

  it('minimizes a focused app and closes it explicitly', () => {
    const opened = desktopReducer(initialDesktopState, { type: 'open-app', appId: 'experience' })
    const minimized = desktopReducer(opened, { type: 'minimize-app', appId: 'experience' })
    const closed = desktopReducer(minimized, { type: 'close-app', appId: 'experience' })

    expect(minimized.windows[0].isMinimized).toBe(true)
    expect(closed.windows).toHaveLength(0)
  })
})

describe('normalizeBounds', () => {
  it('keeps a window visible after the viewport becomes smaller', () => {
    const viewport: Viewport = { width: 800, height: 500 }
    const result = normalizeBounds({ x: 900, y: 700, width: 620, height: 420 }, viewport)

    expect(result.x).toBeGreaterThanOrEqual(0)
    expect(result.y).toBeGreaterThanOrEqual(0)
    expect(result.x + result.width).toBeLessThanOrEqual(viewport.width)
    expect(result.y + result.height).toBeLessThanOrEqual(viewport.height)
  })
})
