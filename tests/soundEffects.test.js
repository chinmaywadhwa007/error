import assert from 'node:assert/strict'
import test from 'node:test'
import {
  isAudioUnlocked,
  playAlertChime,
  stopAlertChime,
  unlockAudioContext,
} from '../src/utils/soundEffects.js'

test('playAlertChime returns false safely when muted or outside browser audio env', () => {
  assert.equal(playAlertChime({ muted: true }), false)
  assert.equal(playAlertChime({ muted: false, variant: 'popup' }), false)
  assert.equal(playAlertChime({ muted: false, variant: 'notification' }), false)
  assert.equal(playAlertChime({ muted: false, variant: 'tap' }), false)
  assert.doesNotThrow(() => stopAlertChime())
})

test('unlockAudioContext returns null safely in Node SSR environment', () => {
  assert.equal(unlockAudioContext(), null)
  assert.equal(isAudioUnlocked(), false)
})
