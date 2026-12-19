import { formatValue, unitLabel } from '../lib/convert'

/**
 * The same value expressed in every unit of the current category.
 * This is the reference-chart half of the page: after the single answer, it
 * shows where that answer sits against the whole scale.
 */
export default function UnitTable({ category, value, fromUnit, rows, fromId, toId }) {
  if (rows.length === 0) return null

  return (
    <section aria-labelledby="table-heading" className="mt-10">
      <h2
        id="table-heading"
        className="mb-3 font-mono text-xs text-muted sm:text-sm"
      >
        {formatValue(value)} {unitLabel(fromUnit, value)} in every{' '}
        {category.label.toLowerCase()} unit
      </h2>

      <div className="overflow-hidden rounded-lg border border-rule bg-panel">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-rule font-mono text-xs text-muted">
              <th scope="col" className="px-4 py-2 font-normal">
                Unit
              </th>
              <th scope="col" className="hidden px-4 py-2 font-normal sm:table-cell">
                Symbol
              </th>
              <th scope="col" className="px-4 py-2 text-right font-normal">
                Value
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ unit, value: unitValue }) => {
              const isFrom = unit.id === fromId
              const isTo = unit.id === toId

              return (
                <tr
                  key={unit.id}
                  className={[
                    'border-b border-rule/60 text-sm last:border-b-0',
                    isFrom || isTo ? 'bg-signal-soft/70' : '',
                  ].join(' ')}
                >
                  <th
                    scope="row"
                    className={[
                      'px-4 py-2 font-normal',
                      isFrom || isTo ? 'font-medium text-ink' : 'text-muted',
                    ].join(' ')}
                  >
                    {unit.name}
                    {isFrom && <span className="ml-2 font-mono text-xs text-signal">from</span>}
                    {isTo && <span className="ml-2 font-mono text-xs text-signal">to</span>}
                  </th>
                  <td className="hidden px-4 py-2 font-mono text-xs text-muted sm:table-cell">
                    {unit.symbol}
                  </td>
                  <td className="tnum px-4 py-2 text-right font-mono text-ink">
                    {formatValue(unitValue)}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </section>
  )
}
