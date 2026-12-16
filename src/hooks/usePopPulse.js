import { useAnimate } from 'framer-motion'
import { useEffect } from 'react'
import { getPopPreset } from '../utils/popVariants'

/**
 * Triggers a continuous spring pop animation cycling across distinct card sizes
 * on every interval tick and user tap without breaking layout flow.
 * @param {number} tick
 * @param {boolean} [enabled=true]
 */
export function usePopPulse(tick, enabled = true) {
  const [popScope, animatePop] = useAnimate()

  useEffect(() => {
    if (!enabled || tick <= 0 || !popScope.current) {
      return
    }
    const preset = getPopPreset(tick)
    animatePop(
      popScope.current,
      {
        y: preset.y,
        scale: preset.scales,
        opacity: [0.82, 1, 1],
      },
      { duration: 0.46, ease: [0.22, 1, 0.36, 1] },
    )
  }, [tick, enabled, popScope, animatePop])

  return popScope
}
