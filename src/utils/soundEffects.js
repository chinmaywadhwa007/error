const DEFAULT_ALERT_SRC = '/alert-sound.mp3'

let sharedAlertAudio = null

/**
 * Starts looping the configured background alert audio track once unmuted.
 * Safely returns false when muted or outside a browser environment.
 *
 * @param {object} [options]
 * @param {boolean} [options.muted=false]
 * @param {number} [options.volume=0.12]
 * @param {string} [options.src='/alert-sound.mp3']
 * @returns {boolean}
 */
export function startBackgroundAlert({
  muted = false,
  volume = 0.12,
  src = DEFAULT_ALERT_SRC,
} = {}) {
  if (muted || typeof Audio === 'undefined') {
    return false
  }

  try {
    if (!sharedAlertAudio) {
      sharedAlertAudio = new Audio(src)
      sharedAlertAudio.loop = true
      sharedAlertAudio.preload = 'auto'
    }

    sharedAlertAudio.volume = Math.min(1, Math.max(0, volume))

    if (sharedAlertAudio.paused) {
      void sharedAlertAudio.play().catch(() => {})
    }

    return true
  } catch {
    return false
  }
}

/**
 * Stops and resets the background alert audio track immediately.
 */
export function stopBackgroundAlert() {
  if (!sharedAlertAudio) {
    return
  }

  try {
    sharedAlertAudio.pause()
    sharedAlertAudio.currentTime = 0
  } catch {
    // Ignore cleanup errors if audio element is unavailable
  }
}
