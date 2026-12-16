import assert from 'node:assert/strict'
import test from 'node:test'
import { getPopPreset, POP_SIZE_PRESETS } from '../src/utils/popVariants.js'

test('POP_SIZE_PRESETS provides multiple distinct final card scales', () => {
  const finalScales = new Set(POP_SIZE_PRESETS.map((preset) => preset.scales[2]))
  assert.ok(POP_SIZE_PRESETS.length >= 3)
  assert.equal(finalScales.size, POP_SIZE_PRESETS.length)
})

test('getPopPreset cycles cleanly for any non-negative or wrapped tick', () => {
  assert.equal(getPopPreset(0).name, 'standard')
  assert.equal(getPopPreset(1).name, 'compact')
  assert.equal(getPopPreset(2).name, 'expanded')
  assert.equal(getPopPreset(3).name, 'medium')
  assert.equal(getPopPreset(4).name, 'standard')
  assert.equal(getPopPreset(-1).name, 'medium')
})
