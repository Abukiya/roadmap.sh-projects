// The explicit `.js` extension is required: this module is also imported by
// Node's test runner, which does not resolve extensionless paths the way Vite does.
import { CATEGORY_BY_ID, UNIT_BY_ID } from './units.js'

/**
 * Convert `value` from one unit to another inside a category.
 *
 * Both units are first expressed in the category's base unit, which makes the
 * conversion a two-step trip through a common meeting point:
 *
 *   value --toBase--> base --fromBase--> result
 *
 * Temperature fits this model because each unit also carries an offset.
 */
export function convert(value, categoryId, fromId, toId) {
  const category = CATEGORY_BY_ID[categoryId]
  const units = UNIT_BY_ID[categoryId]
  if (!category || !units || !Number.isFinite(value)) return NaN

  const from = units[fromId]
  const to = units[toId]
  if (!from || !to) return NaN

  const base = value * from.factor + (from.offset ?? 0)
  return (base - (to.offset ?? 0)) / to.factor
}

/** Convert one value into every unit of a category, in display order. */
export function convertAll(value, categoryId, fromId) {
  const category = CATEGORY_BY_ID[categoryId]
  if (!category) return []

  return category.units.map((unit) => ({
    unit,
    value: convert(value, categoryId, fromId, unit.id),
  }))
}

/**
 * Turn raw input text into a number, or null when it is not a usable value.
 * Empty text is treated as "nothing to convert" rather than zero.
 */
export function parseValue(text) {
  const trimmed = String(text ?? '').trim()
  if (trimmed === '') return null

  const value = Number(trimmed)
  return Number.isFinite(value) ? value : null
}

/**
 * Format a number for display without pretending to more precision than the
 * maths actually has. Ten significant digits keeps float noise (0.30000000004)
 * out of the interface while still showing 3.280839895 for a metre in feet.
 */
export function formatValue(value) {
  if (!Number.isFinite(value)) return '—'

  // "-0" is technically correct and always confusing.
  if (value === 0) return '0'

  const magnitude = Math.abs(value)
  if (magnitude >= 1e12 || magnitude < 1e-6) {
    return value.toExponential(6).replace(/\.?0+e/, 'e')
  }

  const rounded = Number(value.toPrecision(10))
  return rounded.toLocaleString('en-US', { maximumSignificantDigits: 10 })
}

/** "1 meter" but "2 meters". */
export function unitLabel(unit, value) {
  if (Math.abs(value) === 1) return unit.name
  return unit.plural
}

/**
 * The equivalence shown under the result, e.g. "1 meter = 3.28084 foot".
 * Written out in words so it reads as a sentence, not a data dump.
 */
export function describeConversion(value, categoryId, fromId, toId) {
  const units = UNIT_BY_ID[categoryId]
  if (!units) return ''

  const from = units[fromId]
  const to = units[toId]
  if (!from || !to) return ''

  const result = convert(value, categoryId, fromId, toId)
  return `${formatValue(value)} ${unitLabel(from, value)} = ${formatValue(result)} ${unitLabel(to, result)}`
}
