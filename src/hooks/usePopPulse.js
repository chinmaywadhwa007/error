import { useAnimate } from 'framer-motion'
import { useEffect } from 'react'

/**
 * Triggers a smooth spring micro-pop animation on the attached element on each tick.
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
        y: [10, -3, 0],
        scale: [0.982, 1.015, 1],
        opacity: [0.95, 1, 1],
      },
      { duration: 0.44, ease: [0.22, 1, 0.36, 1] },
    )
  }, [tick, enabled, popScope, animatePop])

  return popScope
}
