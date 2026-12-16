import { useAnimate } from 'framer-motion'
import { useEffect } from 'react'

/**
 * Triggers a subtle upward spring pop animation without pushing content downward.
 * @param {number} tick
 * @param {boolean} [enabled=true]
 */
export function usePopPulse(tick, enabled = true) {
  const [popScope, animatePop] = useAnimate()

  useEffect(() => {
    if (!enabled || tick <= 0 || !popScope.current) {
      return
    }
    animatePop(
      popScope.current,
      {
        y: [0, -5, 0],
        scale: [0.985, 1.015, 1],
      },
      { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
    )
  }, [tick, enabled, popScope, animatePop])

  return popScope
}
