/**
 * A native <select> with a custom chevron.
 *
 * Native selects are used deliberately: on a phone they open the OS picker,
 * they are keyboard accessible for free, and they need no ARIA plumbing. Only
 * the appearance is replaced, never the behaviour.
 */
export default function UnitSelect({ id, label, units, value, onChange }) {
  return (
    <div className="relative">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full cursor-pointer appearance-none rounded border border-rule bg-panel py-2 pl-3 pr-9 text-sm font-medium text-ink transition-colors hover:border-muted"
      >
        {units.map((unit) => (
          <option key={unit.id} value={unit.id}>
            {unit.name} ({unit.symbol})
          </option>
        ))}
      </select>

      <svg
        aria-hidden="true"
        viewBox="0 0 12 8"
        className="pointer-events-none absolute right-3 top-1/2 h-2 w-3 -translate-y-1/2 text-muted"
      >
        <path d="M1 1.5 6 6.5l5-5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </div>
  )
}
