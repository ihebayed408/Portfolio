import { render } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { getLocalizedContent } from '../content/content'
import { BootScreen } from './BootScreen'

describe('BootScreen', () => {
  it('automatically completes boot after 21 seconds', () => {
    vi.useFakeTimers()
    const onSkip = vi.fn()

    render(<BootScreen content={getLocalizedContent()} reducedMotion={false} onSkip={onSkip} />)
    vi.advanceTimersByTime(20_999)
    expect(onSkip).not.toHaveBeenCalled()
    vi.advanceTimersByTime(1)
    expect(onSkip).toHaveBeenCalledTimes(1)

    vi.useRealTimers()
  })
})
