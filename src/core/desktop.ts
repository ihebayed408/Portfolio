import type { AppId, DesktopAction, DesktopState, Viewport, WindowBounds, WindowState } from '../types'

export type { Viewport } from '../types'

const defaultBounds: Record<AppId, WindowBounds> = {
  about: { x: 110, y: 74, width: 920, height: 570 },
  experience: { x: 170, y: 92, width: 850, height: 610 },
  projects: { x: 140, y: 64, width: 980, height: 650 },
  skills: { x: 210, y: 110, width: 820, height: 580 },
  terminal: { x: 230, y: 120, width: 760, height: 500 },
  cv: { x: 260, y: 74, width: 780, height: 680 },
  contact: { x: 350, y: 160, width: 570, height: 430 },
  settings: { x: 390, y: 170, width: 560, height: 430 },
}

const minSize = { width: 320, height: 260 }

export const initialDesktopState: DesktopState = {
  windows: [],
  focusedApp: null,
  bootComplete: false,
  bootSkipped: false,
  isMobile: false,
  viewport: { width: 1440, height: 900 },
  nextZIndex: 10,
}

export function normalizeBounds(bounds: WindowBounds, viewport: Viewport): WindowBounds {
  const width = Math.min(Math.max(bounds.width, minSize.width), Math.max(minSize.width, viewport.width - 32))
  const height = Math.min(Math.max(bounds.height, minSize.height), Math.max(minSize.height, viewport.height - 58))
  const x = Math.min(Math.max(0, bounds.x), Math.max(0, viewport.width - width))
  const y = Math.min(Math.max(0, bounds.y), Math.max(0, viewport.height - height))
  return { x, y, width, height }
}

function findWindow(state: DesktopState, appId: AppId) {
  return state.windows.find((window) => window.appId === appId)
}

function focusedState(state: DesktopState, appId: AppId, windows = state.windows): DesktopState {
  const nextZIndex = state.nextZIndex + 1
  return {
    ...state,
    windows: windows.map((window) => window.appId === appId ? { ...window, isMinimized: false, zIndex: nextZIndex } : window),
    focusedApp: appId,
    nextZIndex,
  }
}

function focusTop(state: DesktopState, windows: WindowState[]): DesktopState {
  const top = [...windows].filter((window) => !window.isMinimized).sort((a, b) => b.zIndex - a.zIndex)[0]
  return { ...state, windows, focusedApp: top?.appId ?? null }
}

function makeWindow(state: DesktopState, appId: AppId): WindowState {
  const bounds = normalizeBounds(defaultBounds[appId], state.viewport)
  return { appId, bounds, restoredBounds: bounds, isMinimized: false, isMaximized: false, zIndex: state.nextZIndex + 1 }
}

export function desktopReducer(state: DesktopState, action: DesktopAction): DesktopState {
  switch (action.type) {
    case 'open-app': {
      const existing = findWindow(state, action.appId)
      if (existing) return focusedState(state, action.appId)
      const created = makeWindow(state, action.appId)
      return focusedState({ ...state, windows: [...state.windows, created] }, action.appId)
    }
    case 'focus-app':
      return findWindow(state, action.appId) ? focusedState(state, action.appId) : state
    case 'close-app': {
      const windows = state.windows.filter((window) => window.appId !== action.appId)
      return state.focusedApp === action.appId ? focusTop(state, windows) : { ...state, windows }
    }
    case 'minimize-app': {
      const windows = state.windows.map((window) => window.appId === action.appId ? { ...window, isMinimized: true } : window)
      return state.focusedApp === action.appId ? focusTop(state, windows) : { ...state, windows }
    }
    case 'toggle-maximize': {
      const current = findWindow(state, action.appId)
      if (!current) return state
      const bounds = current.isMaximized ? current.restoredBounds : { x: 0, y: 0, width: state.viewport.width, height: state.viewport.height }
      const windows = state.windows.map((window) => window.appId === action.appId ? { ...window, bounds, restoredBounds: current.isMaximized ? current.restoredBounds : current.bounds, isMaximized: !current.isMaximized } : window)
      return focusedState({ ...state, windows }, action.appId)
    }
    case 'move-app': {
      const current = findWindow(state, action.appId)
      if (!current || current.isMaximized) return state
      const bounds = normalizeBounds({ ...current.bounds, x: action.x, y: action.y }, state.viewport)
      return { ...state, windows: state.windows.map((window) => window.appId === action.appId ? { ...window, bounds, restoredBounds: bounds } : window) }
    }
    case 'resize-app': {
      const current = findWindow(state, action.appId)
      if (!current || current.isMaximized) return state
      const bounds = normalizeBounds({ ...current.bounds, width: action.width, height: action.height }, state.viewport)
      return { ...state, windows: state.windows.map((window) => window.appId === action.appId ? { ...window, bounds, restoredBounds: bounds } : window) }
    }
    case 'boot-complete':
      return { ...state, bootComplete: true }
    case 'skip-boot':
      return { ...state, bootComplete: true, bootSkipped: true }
    case 'set-viewport': {
      const windows = state.windows.map((window) => ({ ...window, bounds: action.isMobile ? { x: 0, y: 0, width: action.viewport.width, height: action.viewport.height } : normalizeBounds(window.bounds, action.viewport) }))
      return { ...state, viewport: action.viewport, isMobile: action.isMobile, windows }
    }
    default:
      return state
  }
}
