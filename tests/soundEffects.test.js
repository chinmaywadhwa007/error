import assert from 'node:assert/strict'
import test from 'node:test'
import { startBackgroundAlert, stopBackgroundAlert } from '../src/utils/soundEffects.js'

test('startBackgroundAlert returns false safely when muted or outside browser audio env', () => {
  assert.equal(startBackgroundAlert({ muted: true }), false)
  assert.equal(startBackgroundAlert({ muted: false }), false)
  assert.doesNotThrow(() => stopBackgroundAlert())
})
