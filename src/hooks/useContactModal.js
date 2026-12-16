import { useCallback, useEffect, useState } from 'react'

/**
 * Manages open/dismiss state and continuous live notification ticks
 * across both the contact page and full-screen modal.
 * @param {object} [options]
 * @param {boolean} [options.initialOpen=false]
 * @param {number} [options.notificationIntervalMs=2200]
 */
export function useContactModal({ initialOpen = false, notificationIntervalMs = 2200 } = {}) {
  const safeInterval = Math.max(800, Math.round(notificationIntervalMs))
  const [isOpen, setIsOpen] = useState(initialOpen)
  const [notificationTick, setNotificationTick] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNotificationTick((prev) => prev + 1)
    }, safeInterval)

    return () => window.clearInterval(timer)
  }, [safeInterval])

  const open = useCallback(() => {
    setIsOpen(true)
  }, [])

  const dismiss = useCallback(() => {
    setIsOpen(false)
  }, [])

  return {
    isOpen,
    notificationTick,
    open,
    dismiss,
  }
}
