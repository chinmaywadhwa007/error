import assert from 'node:assert/strict'
import test from 'node:test'
import { buildCallHref, siteConfig } from '../src/config/siteConfig.js'

test('buildCallHref formats tel link using configured phone number', () => {
  assert.equal(buildCallHref(), `tel:${siteConfig.contact.phoneRaw}`)
})

test('buildCallHref accepts custom contact config', () => {
  assert.equal(
    buildCallHref({ phoneRaw: '+15551234567', phoneDisplay: '+1 (555) 123-4567' }),
    'tel:+15551234567',
  )
})

test('freeze duration defaults to an extended positive integer wait time', () => {
  assert.equal(Number.isInteger(siteConfig.popup.freezeDurationSeconds), true)
  assert.ok(siteConfig.popup.freezeDurationSeconds >= 15)
})
