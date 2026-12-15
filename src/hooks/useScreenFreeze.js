import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Manages the entry popup visibility and temporary background screen freeze.
 * Locks body/root scrolling and blocks background touch/wheel interactions
 * while the countdown is active.
 *
 * @param {object} options
 * @param {boolean} [options.initialOpen=true]
 * @param {number} [options.freezeDurationSeconds=15]
 * @param {boolean} [options.autoCloseAfterUnfreeze=false]
 */
export function useScreenFreeze({
  initialOpen = true,
  freezeDurationSeconds = 15,
  autoCloseAfterUnfreeze = false,
} = {}) {
  const safeDuration = Math.max(1, Math.round(freezeDurationSeconds))
  const [isOpen, setIsOpen] = useState(initialOpen)
  const [secondsLeft, setSecondsLeft] = useState(initialOpen ? safeDuration : 0)
  const [cycleId, setCycleId] = useState(0)
  const remainingRef = useRef(initialOpen ? safeDuration : 0)

  const isFrozen = isOpen && secondsLeft > 0
  const isTimerActive = isFrozen

  useEffect(() => {
    if (!isTimerActive) {
      return undefined
    }

    const timer = window.setInterval(() => {
      remainingRef.current = Math.max(0, remainingRef.current - 1)
      const next = remainingRef.current
      setSecondsLeft(next)

      if (next === 0) {
        window.clearInterval(timer)
        if (autoCloseAfterUnfreeze) {
          setIsOpen(false)
        }
      }
    }, 1000)

    return () => window.clearInterval(timer)
  }, [isTimerActive, cycleId, autoCloseAfterUnfreeze])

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

  const openWithFreeze = useCallback(
    (customSeconds) => {
      const nextDuration =
        typeof customSeconds === 'number' && customSeconds > 0
          ? Math.round(customSeconds)
          : safeDuration
      remainingRef.current = nextDuration
      setSecondsLeft(nextDuration)
      setCycleId((prev) => prev + 1)
      setIsOpen(true)
    },
    [safeDuration],
  )

  const dismiss = useCallback(() => {
    if (remainingRef.current > 0) {
      return false
    }
    setIsOpen(false)
    return true
  }, [])

  return {
    isOpen,
    isFrozen,
    secondsLeft,
    cycleId,
    openWithFreeze,
    dismiss,
  }
}
