import { useCallback, useEffect, useRef, useState } from 'react'
import { startBackgroundAlert, stopBackgroundAlert } from '../utils/soundEffects'

/**
 * Manages open/dismiss state, continuous live notification ticks, and
 * background alert audio playback with mute control.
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
    startBackgroundAlert({ muted: isMutedRef.current })

    const ensureAudioOnGesture = (event) => {
      const target = event.target
      if (target instanceof Element && target.closest('[data-sound-toggle]')) {
        return
      }
      startBackgroundAlert({ muted: isMutedRef.current })
    }

    window.addEventListener('pointerdown', ensureAudioOnGesture, { passive: true })
    window.addEventListener('keydown', ensureAudioOnGesture)

    return () => {
      window.removeEventListener('pointerdown', ensureAudioOnGesture)
      window.removeEventListener('keydown', ensureAudioOnGesture)
      stopBackgroundAlert()
    }
  }, [])

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNotificationTick((prev) => prev + 1)
    }, safeInterval)

    return () => window.clearInterval(timer)
  }, [safeInterval])

  const open = useCallback(() => {
    setIsOpen(true)
    startBackgroundAlert({ muted: isMutedRef.current })
  }, [])

  const dismiss = useCallback(() => {
    setIsOpen(false)
  }, [])

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const nextMuted = !prev
      if (nextMuted) {
        stopBackgroundAlert()
      } else {
        startBackgroundAlert({ muted: false })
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
