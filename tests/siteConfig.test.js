import assert from 'node:assert/strict'
import test from 'node:test'
import { buildCallHref, buildEmailHref, siteConfig } from '../src/config/siteConfig.js'

test('buildCallHref formats tel link using configured phone number', () => {
  assert.equal(buildCallHref(), `tel:${siteConfig.contact.phoneRaw}`)
})

test('buildCallHref accepts custom contact config', () => {
  assert.equal(
    buildCallHref({ phoneRaw: '+15551234567', phoneDisplay: '+1 (555) 123-4567' }),
    'tel:+15551234567',
  )
})

test('buildEmailHref formats mailto link using configured email', () => {
  assert.equal(buildEmailHref(), `mailto:${siteConfig.contact.email}`)
})

test('siteConfig contains non-empty brand, highlights, timers, and notifications', () => {
  assert.ok(siteConfig.brand.name.length > 0)
  assert.ok(siteConfig.brand.highlights.length === 3)
  assert.ok(siteConfig.modal.title.length > 0)
  assert.ok(siteConfig.modal.description.length > 0)
  assert.ok(siteConfig.modal.freezeDurationSeconds >= 15)
  assert.ok(siteConfig.modal.notificationIntervalMs >= 3000)
  assert.ok(Array.isArray(siteConfig.modal.notifications))
  assert.ok(siteConfig.modal.notifications.length >= 2)
})
