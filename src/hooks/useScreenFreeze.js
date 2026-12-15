import { useCallback, useEffect, useRef, useState } from 'react'
import { shouldAutoReopen } from '../utils/freezeTiming.js'

/**
 * Manages the entry popup visibility, temporary screen freeze,
 * automatic periodic pop ticks, and post-freeze reopen window.
 *
 * @param {object} options
 * @param {boolean} [options.initialOpen=true]
 * @param {number} [options.freezeDurationSeconds=15]
 * @param {number} [options.continuousPopSeconds=30]
 * @param {number} [options.popIntervalMs=2000]
 * @param {number} [options.reopenWindowSeconds=30]
 * @param {number} [options.reopenDelayMs=650]
 * @param {boolean} [options.autoCloseAfterUnfreeze=false]
 */
export function useScreenFreeze({
  initialOpen = true,
  freezeDurationSeconds = 15,
  continuousPopSeconds = 30,
  popIntervalMs = 2000,
  reopenWindowSeconds = 30,
  reopenDelayMs = 650,
  autoCloseAfterUnfreeze = false,
} = {}) {
  const safeDuration = Math.max(1, Math.round(freezeDurationSeconds))
  const safeContinuousPop = Math.max(0, Math.round(continuousPopSeconds))
  const safePopInterval = Math.max(500, Math.round(popIntervalMs))
  const safeReopenWindow = Math.max(0, Math.round(reopenWindowSeconds))
  const safeReopenDelay = Math.max(150, Math.round(reopenDelayMs))

  const [isOpen, setIsOpen] = useState(initialOpen)
  const [secondsLeft, setSecondsLeft] = useState(initialOpen ? safeDuration : 0)
  const [cycleId, setCycleId] = useState(0)
  const [popTick, setPopTick] = useState(0)
  const [isPopping, setIsPopping] = useState(initialOpen && safeContinuousPop > 0)
  const remainingRef = useRef(initialOpen ? safeDuration : 0)
  const reopenUntilRef = useRef(0)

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
        if (safeReopenWindow > 0) {
          reopenUntilRef.current = Date.now() + safeReopenWindow * 1000
        }
        if (autoCloseAfterUnfreeze) {
          setIsOpen(false)
        }
      }
    }, 1000)

    return () => window.clearInterval(timer)
  }, [isTimerActive, cycleId, safeReopenWindow, autoCloseAfterUnfreeze])

  useEffect(() => {
    if (!isOpen || !isPopping || safeContinuousPop <= 0) {
      return undefined
    }

    const startedAt = Date.now()
    const popTimer = window.setInterval(() => {
      if (Date.now() - startedAt >= safeContinuousPop * 1000) {
        window.clearInterval(popTimer)
        setIsPopping(false)
        return
      }
      setPopTick((prev) => prev + 1)
    }, safePopInterval)

    return () => window.clearInterval(popTimer)
  }, [isOpen, isPopping, safeContinuousPop, safePopInterval, cycleId])

  useEffect(() => {
    if (!shouldAutoReopen({ isOpen, now: Date.now(), reopenUntil: reopenUntilRef.current })) {
      return undefined
    }

    const reopenTimer = window.setTimeout(() => {
      setCycleId((prev) => prev + 1)
      setIsOpen(true)
    }, safeReopenDelay)

    return () => window.clearTimeout(reopenTimer)
  }, [isOpen, safeReopenDelay])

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
      reopenUntilRef.current = 0
      setSecondsLeft(nextDuration)
      setPopTick(0)
      setIsPopping(safeContinuousPop > 0)
      setCycleId((prev) => prev + 1)
      setIsOpen(true)
    },
    [safeDuration, safeContinuousPop],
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
    popTick,
    openWithFreeze,
    dismiss,
  }
}
