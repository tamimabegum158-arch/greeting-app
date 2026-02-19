import { useCallback, useRef } from 'react'
import confetti from 'canvas-confetti'

export type AnimationType = 'confetti' | 'party-popper' | 'glowing-burst'

const ANIMATION_TYPES: AnimationType[] = ['confetti', 'party-popper', 'glowing-burst']

export function getRandomAnimation(): AnimationType {
  return ANIMATION_TYPES[Math.floor(Math.random() * ANIMATION_TYPES.length)]
}

export function useAnimations() {
  const confettiCanvasRef = useRef<HTMLCanvasElement | null>(null)
  const activeAnimationRef = useRef<AnimationType | null>(null)
  const glowElementRef = useRef<HTMLDivElement | null>(null)
  const partyContainerRef = useRef<HTMLDivElement | null>(null)
  const timeoutRef = useRef<number | null>(null)

  const clearActiveAnimation = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
    activeAnimationRef.current = null

    if (glowElementRef.current) {
      glowElementRef.current.remove()
      glowElementRef.current = null
    }

    if (partyContainerRef.current) {
      partyContainerRef.current.remove()
      partyContainerRef.current = null
    }
  }, [])

  const runConfetti = useCallback(() => {
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.6 },
      colors: ['#7c3aed', '#8b5cf6', '#a78bfa', '#c4b5fd', '#f472b6'],
    })
  }, [])

  const runPartyPopper = useCallback(() => {
    const emojis = ['🎉', '🎊', '✨', '⭐', '🌟', '💫', '🎈', '🎀']
    const container = document.createElement('div')
    container.className = 'party-popper-container'
    document.body.appendChild(container)
    partyContainerRef.current = container

    const particleCount = 40
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('span')
      particle.className = 'party-particle show'
      particle.textContent = emojis[Math.floor(Math.random() * emojis.length)]
      const angle = (Math.PI * 2 * i) / particleCount + Math.random()
      const distance = 150 + Math.random() * 200
      const tx = Math.cos(angle) * distance
      const ty = Math.sin(angle) * distance
      particle.style.setProperty('--tx', `${tx}px`)
      particle.style.setProperty('--ty', `${ty}px`)
      particle.style.animationDelay = `${Math.random() * 0.2}s`
      container.appendChild(particle)
    }

    timeoutRef.current = window.setTimeout(() => {
      container.remove()
      partyContainerRef.current = null
    }, 2000)
  }, [])

  const runGlowingBurst = useCallback(() => {
    const el = document.createElement('div')
    el.className = 'animation-glow-burst'
    document.body.appendChild(el)
    glowElementRef.current = el

    timeoutRef.current = window.setTimeout(() => {
      el.remove()
      glowElementRef.current = null
    }, 2100)
  }, [])

  const triggerRandomAnimation = useCallback(() => {
    clearActiveAnimation()
    const animation = getRandomAnimation()
    activeAnimationRef.current = animation

    switch (animation) {
      case 'confetti':
        runConfetti()
        break
      case 'party-popper':
        runPartyPopper()
        break
      case 'glowing-burst':
        runGlowingBurst()
        break
    }
  }, [clearActiveAnimation, runConfetti, runPartyPopper, runGlowingBurst])

  return { triggerRandomAnimation, clearActiveAnimation }
}
