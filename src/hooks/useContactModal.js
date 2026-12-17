import { useCallback, useEffect, useRef, useState } from 'react'
import { startBackgroundAlert, stopBackgroundAlert } from '../utils/soundEffects'

/**
 * Manages open/dismiss state, temporary screen freeze lock, continuous live
 * notifications, auto/tap multi-size popup ticks, and alert audio playback.
 *
 * @param {object} [options]
 * @param {boolean} [options.initialOpen=true]
 * @param {number} [options.freezeDurationSeconds=15]
 * @param {number} [options.notificationIntervalMs=3000]
 * @param {number} [options.popIntervalMs=2000]
 */
export function useContactModal({
  initialOpen = true,
  freezeDurationSeconds = 15,
  notificationIntervalMs = 3000,
  popIntervalMs = 2000,
} = {}) {
  const safeFreeze = Math.max(1, Math.round(freezeDurationSeconds))
  const safeNotificationInterval = Math.max(800, Math.round(notificationIntervalMs))
  const safePopInterval = Math.max(800, Math.round(popIntervalMs))

  const [isOpen, setIsOpen] = useState(initialOpen)
  const [secondsLeft, setSecondsLeft] = useState(initialOpen ? safeFreeze : 0)
  const [notificationTick, setNotificationTick] = useState(0)
  const [popTick, setPopTick] = useState(0)
  const [isMuted, setIsMuted] = useState(false)
  const remainingRef = useRef(initialOpen ? safeFreeze : 0)
  const isMutedRef = useRef(isMuted)

  const isFrozen = isOpen && secondsLeft > 0

  useEffect(() => {
    isMutedRef.current = isMuted
  }, [isMuted])

  useEffect(() => {
    if (!isFrozen) {
      return undefined
    }

    const countdown = window.setInterval(() => {
      remainingRef.current = Math.max(0, remainingRef.current - 1)
      const next = remainingRef.current
      setSecondsLeft(next)

      if (next === 0) {
        window.clearInterval(countdown)
      }
    }, 1000)

    return () => window.clearInterval(countdown)
  }, [isFrozen])

  useEffect(() => {
    const html = document.documentElement
    const body = document.body

    if (!isOpen) {
      delete html.dataset.screenFrozen
      delete body.dataset.screenFrozen
      return undefined
    }

    html.dataset.screenFrozen = 'true'
    body.dataset.screenFrozen = 'true'

    const preventOutsideScroll = (event) => {
      const target = event.target
      if (target instanceof Element && target.closest('[data-freeze-modal-content]')) {
        return
      }
      event.preventDefault()
    }

    window.addEventListener('wheel', preventOutsideScroll, { passive: false })
    window.addEventListener('touchmove', preventOutsideScroll, { passive: false })

    return () => {
      delete html.dataset.screenFrozen
      delete body.dataset.screenFrozen
      window.removeEventListener('wheel', preventOutsideScroll)
      window.removeEventListener('touchmove', preventOutsideScroll)
    }
  }, [isOpen])

  useEffect(() => {
    const initialKick = window.setTimeout(() => {
      setNotificationTick((prev) => prev + 1)
    }, 500)

    const timer = window.setInterval(() => {
      setNotificationTick((prev) => prev + 1)
    }, safeNotificationInterval)

    return () => {
      window.clearTimeout(initialKick)
      window.clearInterval(timer)
    }
  }, [safeNotificationInterval])

  useEffect(() => {
    const initialPop = window.setTimeout(() => {
      setPopTick((prev) => prev + 1)
    }, 450)

    const popTimer = window.setInterval(() => {
      setPopTick((prev) => prev + 1)
    }, safePopInterval)

    return () => {
      window.clearTimeout(initialPop)
      window.clearInterval(popTimer)
    }
  }, [safePopInterval])

  useEffect(() => {
    startBackgroundAlert({ muted: isMutedRef.current })

    const ensureAudioOnGesture = (event) => {
      const target = event.target
      if (target instanceof Element && target.closest('[data-sound-toggle]')) {
        return
      }
      startBackgroundAlert({ muted: isMutedRef.current })
    }

    const triggerUpdatesOnTap = (event) => {
      if (event.isPrimary === false) {
        return
      }
      const target = event.target
      if (
        target instanceof Element &&
        target.closest('a, button, [data-sound-toggle], [data-sonner-toaster], [data-sonner-toast]')
      ) {
        return
      }
      setNotificationTick((prev) => prev + 1)
      setPopTick((prev) => prev + 1)
    }

    window.addEventListener('pointerdown', ensureAudioOnGesture, { passive: true })
    window.addEventListener('keydown', ensureAudioOnGesture)
    window.addEventListener('pointerdown', triggerUpdatesOnTap, { passive: true })

    return () => {
      window.removeEventListener('pointerdown', ensureAudioOnGesture)
      window.removeEventListener('keydown', ensureAudioOnGesture)
      window.removeEventListener('pointerdown', triggerUpdatesOnTap)
      stopBackgroundAlert()
    }
  }, [])

  const open = useCallback(() => {
    remainingRef.current = safeFreeze
    setSecondsLeft(safeFreeze)
    setIsOpen(true)
    setPopTick((prev) => prev + 1)
    startBackgroundAlert({ muted: isMutedRef.current })
  }, [safeFreeze])

  const dismiss = useCallback(() => {
    if (remainingRef.current > 0) {
      return false
    }
    setIsOpen(false)
    return true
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
    isFrozen,
    secondsLeft,
    notificationTick,
    popTick,
    isMuted,
    open,
    dismiss,
    toggleMute,
  }
}
