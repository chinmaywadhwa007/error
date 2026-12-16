/**
 * Distinct scale presets cycled on each popup tick/tap so the modal visibly
 * re-pops into compact, standard, medium, and expanded sizes cleanly without
 * breaking text wrapping or layout alignment.
 */
export const POP_SIZE_PRESETS = [
  {
    name: 'standard',
    scales: [0.8, 1.04, 1],
    y: [16, -6, 0],
  },
  {
    name: 'compact',
    scales: [0.72, 0.9, 0.84],
    y: [14, -4, 0],
  },
  {
    name: 'expanded',
    scales: [0.78, 1.08, 1.04],
    y: [18, -7, 0],
  },
  {
    name: 'medium',
    scales: [0.74, 0.97, 0.91],
    y: [15, -5, 0],
  },
]

/**
 * Returns the continuous pop animation keyframes for a given tick index.
 * @param {number} [tick=0]
 */
export function getPopPreset(tick = 0) {
  const safeTick = Number.isFinite(tick) ? Math.trunc(tick) : 0
  const index =
    ((safeTick % POP_SIZE_PRESETS.length) + POP_SIZE_PRESETS.length) % POP_SIZE_PRESETS.length
  return POP_SIZE_PRESETS[index]
}
