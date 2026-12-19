import assert from 'node:assert/strict'
import { test } from 'node:test'

import { convert, convertAll, formatValue, parseValue } from './convert.js'

const close = (actual, expected, tolerance = 1e-9) => {
  assert.ok(
    Math.abs(actual - expected) <= tolerance,
    `expected ${actual} to be within ${tolerance} of ${expected}`,
  )
}

test('length: metric and imperial factors', () => {
  close(convert(1, 'length', 'm', 'ft'), 3.280839895013123)
  close(convert(1, 'length', 'mi', 'm'), 1609.344)
  close(convert(1, 'length', 'km', 'mi'), 0.621371192237334)
  close(convert(12, 'length', 'in', 'ft'), 1)
  close(convert(1, 'length', 'yd', 'in'), 36)
  close(convert(1000, 'length', 'mm', 'm'), 1)
})

test('weight: metric and imperial factors', () => {
  close(convert(1, 'weight', 'kg', 'lb'), 2.2046226218487757)
  close(convert(16, 'weight', 'oz', 'lb'), 1)
  close(convert(1, 'weight', 'kg', 'g'), 1000)
  close(convert(1, 'weight', 'mg', 'g'), 0.001)
})

test('temperature: offset scales', () => {
  close(convert(0, 'temperature', 'c', 'f'), 32)
  close(convert(100, 'temperature', 'c', 'f'), 212)
  close(convert(32, 'temperature', 'f', 'c'), 0)
  close(convert(98.6, 'temperature', 'f', 'c'), 37, 1e-12)
  close(convert(0, 'temperature', 'c', 'k'), 273.15)
  close(convert(0, 'temperature', 'k', 'c'), -273.15)
  close(convert(-40, 'temperature', 'c', 'f'), -40)
  close(convert(300, 'temperature', 'k', 'f'), 80.33, 1e-12)
})

test('volume: US customary factors', () => {
  close(convert(1, 'volume', 'gal', 'l'), 3.785411784)
  close(convert(1, 'volume', 'l', 'ml'), 1000)
  close(convert(1, 'volume', 'cup', 'floz'), 8)
  close(convert(1, 'volume', 'tbsp', 'tsp'), 3)
  close(convert(4, 'volume', 'qt', 'gal'), 1)
})

test('area: metric and imperial factors', () => {
  close(convert(1, 'area', 'acre', 'm2'), 4046.8564224)
  close(convert(1, 'area', 'ha', 'm2'), 10000)
  close(convert(1, 'area', 'ft2', 'in2'), 144)
  close(convert(1, 'area', 'yd2', 'ft2'), 9)
})

test('round trip returns the original value', () => {
  for (const [category, from, to] of [
    ['length', 'm', 'ft'],
    ['weight', 'kg', 'oz'],
    ['temperature', 'c', 'f'],
    ['volume', 'l', 'cup'],
    ['area', 'm2', 'acre'],
  ]) {
    const there = convert(12.5, category, from, to)
    const back = convert(there, category, to, from)
    close(back, 12.5, 1e-9)
  }
})

test('identical units are an identity', () => {
  for (const value of [0, 1, -7.25, 1234.5]) {
    close(convert(value, 'length', 'm', 'm'), value)
    close(convert(value, 'temperature', 'f', 'f'), value)
  }
})

test('unknown ids and bad values return NaN', () => {
  assert.ok(Number.isNaN(convert(1, 'length', 'm', 'parsec')))
  assert.ok(Number.isNaN(convert(1, 'nope', 'm', 'ft')))
  assert.ok(Number.isNaN(convert(NaN, 'length', 'm', 'ft')))
})

test('convertAll covers every unit in display order', () => {
  const rows = convertAll(1, 'length', 'm')
  assert.equal(rows.length, 8)
  assert.equal(rows[0].unit.id, 'mm')
  close(rows[0].value, 1000)
  close(rows.at(-1).value, 1 / 1609.344)
})

test('parseValue rejects empty and garbage input', () => {
  assert.equal(parseValue(''), null)
  assert.equal(parseValue('   '), null)
  assert.equal(parseValue('abc'), null)
  assert.equal(parseValue('-'), null)
  assert.equal(parseValue('12.5'), 12.5)
  assert.equal(parseValue('-40'), -40)
  assert.equal(parseValue('0'), 0)
})

test('formatValue keeps numbers honest', () => {
  assert.equal(formatValue(0), '0')
  assert.equal(formatValue(-0), '0')
  assert.equal(formatValue(3.280839895013123), '3.280839895')
  assert.equal(formatValue(1609.344), '1,609.344')
  assert.equal(formatValue(0.1 + 0.2), '0.3')
  assert.equal(formatValue(NaN), '—')
  assert.match(formatValue(1e15), /e\+?15/)
})
