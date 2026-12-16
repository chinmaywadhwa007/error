import { useCallback, useEffect, useRef, useState } from 'react'
import { isAudioUnlocked, playAlertChime, stopAlertChime } from '../utils/soundEffects'

/**
 * Manages open/dismiss state, continuous live notification ticks, and
 * alert chimes on screen taps, popup open, and notification updates.
 * @param {object} [options]
 * @param {boolean} [options.initialOpen=false]
 * @param {number} [options.notificationIntervalMs=2200]
 */
export function useContactModal({ initialOpen = false, notificationIntervalMs = 2200 } = {}) {
  const safeInterval = Math.max(800, Math.round(notificationIntervalMs))
  const [isOpen, setIsOpen] = useState(initialOpen)
  const [notificationTick, setNotificationTick] = useState(0)
  const [isMuted, setIsMuted] = useState(false)
  const isMutedRef = useRef(isMuted)

  useEffect(() => {
    isMutedRef.current = isMuted
  }, [isMuted])

  useEffect(() => {
    const handlePointerTap = (event) => {
      const target = event.target
      if (target instanceof Element && target.closest('[data-sound-toggle]')) {
        return
      }
      playAlertChime({ muted: isMutedRef.current, variant: 'tap' })
    }

    const handleKeyActivate = (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') {
        return
      }
      const target = event.target
      if (target instanceof Element && target.closest('[data-sound-toggle]')) {
        return
      }
      playAlertChime({ muted: isMutedRef.current, variant: 'tap' })
    }

    window.addEventListener('pointerdown', handlePointerTap, { passive: true })
    window.addEventListener('keydown', handleKeyActivate)

    return () => {
      window.removeEventListener('pointerdown', handlePointerTap)
      window.removeEventListener('keydown', handleKeyActivate)
    }
  }, [])

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNotificationTick((prev) => prev + 1)
    }, safeInterval)

    return () => window.clearInterval(timer)
  }, [safeInterval])

  useEffect(() => {
    if (notificationTick > 0 && !isMuted && isAudioUnlocked()) {
      playAlertChime({ muted: false, variant: 'notification' })
    }
  }, [notificationTick, isMuted])

  const open = useCallback(() => {
    setIsOpen(true)
  }, [])

  const dismiss = useCallback(() => {
    setIsOpen(false)
  }, [])

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const nextMuted = !prev
      if (nextMuted) {
        stopAlertChime()
      } else {
        playAlertChime({ muted: false, variant: 'tap' })
      }
      return nextMuted
    })
  }, [])

  return {
    isOpen,
    notificationTick,
    isMuted,
    open,
    dismiss,
    toggleMute,
  }
}
