import { useCallback, useMemo, useState } from 'react'

import { CATEGORY_BY_ID, UNIT_BY_ID } from '../lib/units'
import { convert, convertAll, parseValue } from '../lib/convert'

/**
 * All of the converter's state in one place.
 *
 * `value` is kept as a string so the input can hold half-typed text ("-", "1.")
 * without the browser or React rewriting it mid-keystroke.
 */
export function useConverter(initialCategoryId = 'length') {
  const [categoryId, setCategoryId] = useState(initialCategoryId)
  const [value, setValue] = useState('1')
  const [fromId, setFromId] = useState(CATEGORY_BY_ID[initialCategoryId].defaults[0])
  const [toId, setToId] = useState(CATEGORY_BY_ID[initialCategoryId].defaults[1])

  const category = CATEGORY_BY_ID[categoryId]
  const units = UNIT_BY_ID[categoryId]
  const from = units[fromId]
  const to = units[toId]

  const numericValue = useMemo(() => parseValue(value), [value])

  const result = useMemo(
    () => (numericValue === null ? null : convert(numericValue, categoryId, fromId, toId)),
    [numericValue, categoryId, fromId, toId],
  )

  /** Every unit in the category, for the reference table. */
  const allUnits = useMemo(
    () => (numericValue === null ? [] : convertAll(numericValue, categoryId, fromId)),
    [numericValue, categoryId, fromId],
  )

  // Switching category replaces both unit choices in the same update, so the
  // UI never renders a category paired with a unit from a different one.
  const selectCategory = useCallback((nextId) => {
    const next = CATEGORY_BY_ID[nextId]
    if (!next) return
    setCategoryId(nextId)
    setFromId(next.defaults[0])
    setToId(next.defaults[1])
  }, [])

  const swapUnits = useCallback(() => {
    setFromId(toId)
    setToId(fromId)
  }, [fromId, toId])

  return {
    category,
    value,
    setValue,
    numericValue,
    fromId,
    toId,
    from,
    to,
    setFromId,
    setToId,
    swapUnits,
    selectCategory,
    result,
    allUnits,
  }
}
