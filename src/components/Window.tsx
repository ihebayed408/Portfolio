import { useEffect, useRef } from 'react'
import type { AppId, DesktopAction, LocalizedContent, WindowState } from '../types'

type WindowProps = { windowState: WindowState; title: string; content: LocalizedContent; isMobile: boolean; dispatch: React.Dispatch<DesktopAction>; children: React.ReactNode }

export function Window({ windowState, title, content, isMobile, dispatch, children }: WindowProps) {
  const drag = useRef<{ mode: 'drag' | 'resize'; pointerId: number; startX: number; startY: number; originX: number; originY: number; originWidth: number; originHeight: number } | null>(null)
  const appId = windowState.appId

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      const current = drag.current
      if (!current) return
      if (current.mode === 'drag') dispatch({ type: 'move-app', appId, x: current.originX + event.clientX - current.startX, y: current.originY + event.clientY - current.startY })
      else dispatch({ type: 'resize-app', appId, width: current.originWidth + event.clientX - current.startX, height: current.originHeight + event.clientY - current.startY })
    }
    const onUp = () => { drag.current = null }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    return () => { window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp) }
  }, [appId, dispatch])

  if (windowState.isMinimized) return null
  const style = isMobile ? undefined : { left: windowState.bounds.x, top: windowState.bounds.y, width: windowState.bounds.width, height: windowState.bounds.height, zIndex: windowState.zIndex }
  const startDrag = (event: React.PointerEvent) => {
    if (isMobile || windowState.isMaximized || event.button !== 0) return
    dispatch({ type: 'focus-app', appId })
    drag.current = { mode: 'drag', pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, originX: windowState.bounds.x, originY: windowState.bounds.y, originWidth: windowState.bounds.width, originHeight: windowState.bounds.height }
  }
  const startResize = (event: React.PointerEvent) => {
    if (isMobile || windowState.isMaximized || event.button !== 0) return
    event.stopPropagation()
    dispatch({ type: 'focus-app', appId })
    drag.current = { mode: 'resize', pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, originX: windowState.bounds.x, originY: windowState.bounds.y, originWidth: windowState.bounds.width, originHeight: windowState.bounds.height }
  }

  return (
    <section className={`app-window ${windowState.isMaximized ? 'maximized' : ''} app-window-${appId}`} style={style} aria-labelledby={`${appId}-window-title`} onPointerDown={() => dispatch({ type: 'focus-app', appId })}>
      <div className="window-titlebar" onPointerDown={startDrag}>
        <div className="traffic-lights" aria-hidden="true"><span className="traffic-close" /><span className="traffic-minimize" /><span className="traffic-maximize" /></div>
        <h2 id={`${appId}-window-title`}>{title}</h2>
        <div className="window-actions">
          <button aria-label={content.shell.minimize} onPointerDown={(event) => event.stopPropagation()} onClick={() => dispatch({ type: 'minimize-app', appId })}>—</button>
          <button aria-label={windowState.isMaximized ? content.shell.restore : content.shell.maximize} onPointerDown={(event) => event.stopPropagation()} onClick={() => dispatch({ type: 'toggle-maximize', appId })}>{windowState.isMaximized ? '❐' : '□'}</button>
          <button aria-label={content.shell.close} onPointerDown={(event) => event.stopPropagation()} onClick={() => dispatch({ type: 'close-app', appId })}>×</button>
        </div>
      </div>
      <div className="window-content">{children}</div>
      {!isMobile && !windowState.isMaximized && <button className="resize-handle" aria-label={`Resize ${title}`} onPointerDown={startResize}><span>⌟</span></button>}
    </section>
  )
}

export type { WindowProps }
