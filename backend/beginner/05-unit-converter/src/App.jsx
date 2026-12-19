import CategoryTabs from "./components/CategoryTabs";
import ConversionBench from "./components/ConversionBench";
import UnitTable from "./components/UnitTable";
import { useConverter } from "./hooks/useConverter";
import { CATEGORIES } from "./lib/units";

function App() {
  const {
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
  } = useConverter("length");

  return (
    <main className="mx-auto w-full max-w-3xl px-5 pb-16 pt-10 sm:pt-16">
      <header className="mb-8">
        <h1 className="text-4xl font-semibold tracking-[-0.025em] sm:text-5xl">
          Unit converter
        </h1>
        <p className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-muted">
          Length, weight, temperature, volume and area. Type a value, pick the
          two units, and the answer updates as you go.
        </p>
      </header>

      <CategoryTabs
        categories={CATEGORIES}
        activeId={category.id}
        onChange={selectCategory}
      />

      <div className="mt-3">
        <ConversionBench
          category={category}
          value={value}
          onValueChange={setValue}
          numericValue={numericValue}
          fromId={fromId}
          toId={toId}
          from={from}
          to={to}
          onFromChange={setFromId}
          onToChange={setToId}
          onSwap={swapUnits}
          result={result}
        />
      </div>

      {numericValue !== null && (
        <UnitTable
          category={category}
          value={numericValue}
          fromUnit={from}
          rows={allUnits}
          fromId={fromId}
          toId={toId}
        />
      )}

      <footer className="mt-12 border-t border-rule pt-4">
        <p className="font-mono text-[11px] leading-relaxed text-muted">
          Exact factors throughout: 1 in = 25.4 mm, 1 lb = 453.59237 g, 1 US gal
          = 3.785411784 L. Volume and area use US customary units.
        </p>
      </footer>
    </main>
  );
}

export default App;
