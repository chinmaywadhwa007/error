let sharedAudioContext = null
let audioUnlocked = false
let activeNodes = []

function getAudioContextClass() {
  if (typeof window === 'undefined') {
    return null
  }
  return window.AudioContext || window.webkitAudioContext || null
}

/**
 * Stops any previously playing chime oscillators to prevent overlapping audio.
 */
export function stopAlertChime() {
  for (const node of activeNodes) {
    try {
      node.stop()
      node.disconnect()
    } catch {
      // Oscillator may already be stopped
    }
  }
  activeNodes = []
}

/**
 * Lazily initializes and resumes the shared Web Audio context after a user gesture.
 * @returns {AudioContext | null}
 */
export function unlockAudioContext() {
  const AudioCtx = getAudioContextClass()
  if (!AudioCtx) {
    return null
  }

  try {
    if (!sharedAudioContext) {
      sharedAudioContext = new AudioCtx()
    }
    if (sharedAudioContext.state === 'suspended') {
      void sharedAudioContext.resume()
    }
    audioUnlocked = true
    return sharedAudioContext
  } catch {
    return null
  }
}

/**
 * Returns whether Web Audio has been unlocked by a user interaction.
 * @returns {boolean}
 */
export function isAudioUnlocked() {
  return audioUnlocked
}

/**
 * Schedules one sustained dual-frequency phone/alert "tooon" burst with
 * warm low-pass filtering and clean attack/release envelope.
 */
function scheduleDualToneBurst(ctx, filterNode, { frequencies, startOffset, duration, peakGain }) {
  const start = ctx.currentTime + startOffset
  const end = start + duration

  const burstGain = ctx.createGain()
  burstGain.gain.setValueAtTime(0.0001, start)
  burstGain.gain.exponentialRampToValueAtTime(peakGain, start + 0.025)
  burstGain.gain.setValueAtTime(peakGain, Math.max(start + 0.03, end - 0.05))
  burstGain.gain.exponentialRampToValueAtTime(0.0001, end)
  burstGain.connect(filterNode)

  for (const { hz, weight } of frequencies) {
    const osc = ctx.createOscillator()
    const voiceGain = ctx.createGain()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(hz, start)
    voiceGain.gain.setValueAtTime(weight, start)

    osc.connect(voiceGain)
    voiceGain.connect(burstGain)

    osc.start(start)
    osc.stop(end + 0.02)
    activeNodes.push(osc)
  }
}

function dispatchVariantTones(ctx, variant) {
  stopAlertChime()

  const filter = ctx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.setValueAtTime(1900, ctx.currentTime)
  filter.connect(ctx.destination)

  if (variant === 'notification') {
    const notifChord = [
      { hz: 523.25, weight: 0.65 },
      { hz: 659.25, weight: 0.55 },
      { hz: 1046.5, weight: 0.25 },
    ]
    scheduleDualToneBurst(ctx, filter, {
      frequencies: notifChord,
      startOffset: 0,
      duration: 0.22,
      peakGain: 0.1,
    })
    scheduleDualToneBurst(ctx, filter, {
      frequencies: notifChord,
      startOffset: 0.3,
      duration: 0.24,
      peakGain: 0.1,
    })
    return
  }

  // Classic two-burst warm telephone ring / alert tone ("tooon — tooon")
  const ringChord = [
    { hz: 440, weight: 0.7 },
    { hz: 480, weight: 0.7 },
    { hz: 880, weight: 0.25 },
  ]

  scheduleDualToneBurst(ctx, filter, {
    frequencies: ringChord,
    startOffset: 0,
    duration: 0.44,
    peakGain: 0.18,
  })
  scheduleDualToneBurst(ctx, filter, {
    frequencies: ringChord,
    startOffset: 0.64,
    duration: 0.44,
    peakGain: 0.18,
  })
}

/**
 * Plays a realistic two-burst "tooon — tooon" phone alert sound on screen taps,
 * popup open, or live notifications.
 *
 * @param {object} [options]
 * @param {boolean} [options.muted=false]
 * @param {'popup' | 'notification' | 'tap'} [options.variant='popup']
 * @returns {boolean}
 */
export function playAlertChime({ muted = false, variant = 'popup' } = {}) {
  if (muted) {
    return false
  }

  const AudioCtx = getAudioContextClass()
  if (!AudioCtx) {
    return false
  }

  try {
    if (!sharedAudioContext) {
      sharedAudioContext = new AudioCtx()
    }
    const ctx = sharedAudioContext
    audioUnlocked = true

    if (ctx.state === 'suspended') {
      void ctx
        .resume()
        .then(() => {
          dispatchVariantTones(ctx, variant)
        })
        .catch(() => {})
      return true
    }

    dispatchVariantTones(ctx, variant)
    return true
  } catch {
    return false
  }
}
