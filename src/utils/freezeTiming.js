/**
 * Determines whether a dismissed popup should automatically pop back open
 * within the active reopen window.
 *
 * @param {object} params
 * @param {boolean} params.isOpen
 * @param {number} params.now
 * @param {number} params.reopenUntil
 * @returns {boolean}
 */
export function shouldAutoReopen({ isOpen, now, reopenUntil }) {
  return !isOpen && reopenUntil > 0 && now < reopenUntil
}
