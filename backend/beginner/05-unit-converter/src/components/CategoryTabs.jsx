/**
 * The category tab bar.
 *
 * Tabs are real buttons with `aria-pressed`, not a fake tablist: they change
 * what the page shows but they are not panels with a roving tabindex, and
 * over-claiming a role here would break more screen readers than it helps.
 */
export default function CategoryTabs({ categories, activeId, onChange }) {
  return (
    <div
      role="group"
      aria-label="Measurement category"
      className="-mx-1 flex gap-1 overflow-x-auto pb-px"
    >
      {categories.map((category) => {
        const active = category.id === activeId

        return (
          <button
            key={category.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(category.id)}
            className={[
              'shrink-0 rounded-t-md border-b-2 px-3 py-2 text-sm font-medium transition-colors',
              active
                ? 'border-signal text-signal'
                : 'border-transparent text-muted hover:border-rule hover:text-ink',
            ].join(' ')}
          >
            {category.label}
          </button>
        )
      })}
    </div>
  )
}
