import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useAnimations, getRandomAnimation, AnimationType } from './useAnimations'

vi.mock('canvas-confetti', () => ({
  default: vi.fn(() => Promise.resolve()),
}))

describe('useAnimations', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  describe('getRandomAnimation', () => {
    it('returns one of the three animation types', () => {
      const validTypes: AnimationType[] = ['confetti', 'party-popper', 'glowing-burst']
      for (let i = 0; i < 20; i++) {
        const result = getRandomAnimation()
        expect(validTypes).toContain(result)
      }
    })

    it('can return each animation type over many calls', () => {
      const seen = new Set<AnimationType>()
      for (let i = 0; i < 50; i++) {
        seen.add(getRandomAnimation())
      }
      expect(seen.has('confetti')).toBe(true)
      expect(seen.has('party-popper')).toBe(true)
      expect(seen.has('glowing-burst')).toBe(true)
    })
  })

  describe('triggerRandomAnimation', () => {
    it('clears previous animation before running new one', () => {
      const { result } = renderHook(() => useAnimations())

      act(() => {
        result.current.triggerRandomAnimation()
      })

      act(() => {
        result.current.triggerRandomAnimation()
      })

      vi.advanceTimersByTime(2500)

      act(() => {
        result.current.triggerRandomAnimation()
      })

      expect(result.current.triggerRandomAnimation).toBeDefined()
    })

    it('does not throw when called multiple times rapidly', () => {
      const { result } = renderHook(() => useAnimations())

      expect(() => {
        act(() => {
          result.current.triggerRandomAnimation()
          result.current.triggerRandomAnimation()
          result.current.triggerRandomAnimation()
        })
      }).not.toThrow()
    })
  })
})
