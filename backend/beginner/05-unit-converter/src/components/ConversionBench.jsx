import { formatValue, unitLabel } from "../lib/convert";
import UnitSelect from "./UnitSelect";

function SwapIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3.5 w-3.5">
      <path
        d="M2 5.5h9M8.5 3l2.5 2.5L8.5 8M14 10.5H5M7.5 8 5 10.5 7.5 13"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="square"
      />
    </svg>
  );
}

/**
 * The instrument face: input on the left, result on the right, read as an
 * equation ("1 meter = 3.28084 foot").
 */
export default function ConversionBench({
  category,
  value,
  onValueChange,
  numericValue,
  fromId,
  toId,
  from,
  to,
  onFromChange,
  onToChange,
  onSwap,
  result,
}) {
  const isEmpty = value.trim() === "";
  const isInvalid = !isEmpty && numericValue === null;
  const hasResult = result !== null && Number.isFinite(result);

  const sentence = isInvalid
    ? "Enter a number, for example 12.5."
    : isEmpty
      ? "Type a value to convert it."
      : hasResult
        ? `${formatValue(numericValue)} ${unitLabel(from, numericValue)} = ${formatValue(result)} ${unitLabel(to, result)}`
        : "That value is too large to convert.";

  return (
    <section className="bench overflow-hidden rounded-lg border border-rule bg-panel">
      <header className="flex items-center justify-between gap-4 border-b border-rule px-4 py-2.5 sm:px-5">
        <p className="font-mono text-xs text-muted">
          Base unit: {category.base}
        </p>

        <button
          type="button"
          onClick={onSwap}
          className="inline-flex items-center gap-1.5 rounded border border-rule px-2 py-1 font-mono text-xs text-muted transition-colors hover:border-muted hover:text-ink"
        >
          <SwapIcon />
          Swap
        </button>
      </header>
      <div className="grid gap-5 px-4 py-5 sm:grid-cols-[1fr_auto_1fr] sm:items-start sm:gap-4 sm:px-5 sm:py-6">
        {/* From */}
        <div>
          <label
            htmlFor="convert-value"
            className="mb-1.5 block font-mono text-xs text-muted"
          >
            From
          </label>

          <input
            id="convert-value"
            type="text"
            inputMode="decimal"
            autoComplete="off"
            spellCheck="false"
            value={value}
            onChange={(event) => onValueChange(event.target.value)}
            aria-invalid={isInvalid}
            aria-describedby="conversion-sentence"
            className={[
              "tnum w-full rounded-none border-b bg-transparent pb-1 font-mono text-4xl text-ink",
              "transition-colors placeholder:text-rule focus:outline-none sm:text-5xl",
              isInvalid ? "border-red-700" : "border-rule focus:border-signal",
            ].join(" ")}
            placeholder="0"
          />

          <div className="mt-2.5">
            <UnitSelect
              id="from-unit"
              label="Convert from"
              units={category.units}
              value={fromId}
              onChange={onFromChange}
            />
          </div>
        </div>

        {/* Equals */}
        <div
          aria-hidden="true"
          className="hidden select-none items-center justify-center pt-11 font-mono text-2xl text-muted/70 sm:flex"
        >
          =
        </div>

        {/* To */}
        <div className="border-t border-rule pt-6 sm:border-t-0 sm:pt-2">
          <p className="mb-1.5 font-mono text-xs text-muted">To</p>

          <output
            aria-live="polite"
            aria-label="Converted value"
            className={[
              "tnum block min-h-[1.2em] truncate border-b pb-1 font-mono text-4xl sm:text-5xl",
              hasResult
                ? "border-signal/30 text-signal"
                : "border-rule text-rule",
            ].join(" ")}
            title={hasResult ? formatValue(result) : undefined}
          >
            {hasResult ? formatValue(result) : "—"}
          </output>

          <div className="mt-2.5">
            <UnitSelect
              id="to-unit"
              label="Convert to"
              units={category.units}
              value={toId}
              onChange={onToChange}
            />
          </div>
        </div>
      </div>

      <footer className="border-t border-rule bg-paper/40 px-4 py-3 sm:px-5">
        <p
          id="conversion-sentence"
          className={[
            "font-mono text-xs sm:text-sm",
            isInvalid ? "text-red-800" : "text-muted",
          ].join(" ")}
        >
          {sentence}
        </p>
      </footer>
    </section>
  );
}
