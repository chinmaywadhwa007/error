import assert from 'node:assert/strict'
import test from 'node:test'
import { buildCallHref, siteConfig } from '../src/config/siteConfig.js'
import { shouldAutoReopen } from '../src/utils/freezeTiming.js'

test('buildCallHref formats tel link using configured phone number', () => {
  assert.equal(buildCallHref(), `tel:${siteConfig.contact.phoneRaw}`)
})

test('buildCallHref accepts custom contact config', () => {
  assert.equal(
    buildCallHref({ phoneRaw: '+15551234567', phoneDisplay: '+1 (555) 123-4567' }),
    'tel:+15551234567',
  )
})

test('freeze, continuous pop, and reopen durations default to positive numbers', () => {
  assert.equal(Number.isInteger(siteConfig.popup.freezeDurationSeconds), true)
  assert.ok(siteConfig.popup.freezeDurationSeconds >= 15)
  assert.equal(Number.isInteger(siteConfig.popup.continuousPopSeconds), true)
  assert.ok(siteConfig.popup.continuousPopSeconds >= 30)
  assert.ok(siteConfig.popup.popIntervalMs >= 500)
  assert.equal(Number.isInteger(siteConfig.popup.reopenWindowSeconds), true)
  assert.ok(siteConfig.popup.reopenWindowSeconds >= 30)
  assert.ok(siteConfig.popup.reopenDelayMs > 0)
})

test('shouldAutoReopen returns true only when closed and inside reopen window', () => {
  assert.equal(shouldAutoReopen({ isOpen: false, now: 1000, reopenUntil: 5000 }), true)
  assert.equal(shouldAutoReopen({ isOpen: true, now: 1000, reopenUntil: 5000 }), false)
  assert.equal(shouldAutoReopen({ isOpen: false, now: 5000, reopenUntil: 5000 }), false)
  assert.equal(shouldAutoReopen({ isOpen: false, now: 6000, reopenUntil: 5000 }), false)
  assert.equal(shouldAutoReopen({ isOpen: false, now: 1000, reopenUntil: 0 }), false)
})
