# Unit Converter

A browser app that converts between units of length, weight, temperature,
volume and area. Type a value, pick the two units, and the result updates as
you type. A solution for **Beginner Backend Project #5 (Unit Converter)** from
[roadmap.sh](https://roadmap.sh/projects/unit-converter).

## Screenshots

### Desktop

![Unit Converter](screenshot.png)

## Features

- **Five categories** — length, weight, temperature, volume and area.
- **Live conversion** — no submit button; the answer follows every keystroke.
- **Every unit at once** — a reference table shows the same value expressed in
  each unit of the current category, with the two selected units marked.
- **Swap** — reverses the direction of the conversion in one click.
- **Honest numbers** — results are rounded to ten significant digits, so
  floating-point noise never reaches the screen.
- **Accessible and responsive** — labelled inputs, native selects, visible
  focus rings, `aria-live` results, and a layout that stacks on narrow screens.

## Tech Stack

- **React 19** — components and state
- **Vite 8** — dev server and production build
- **Tailwind CSS v4** — styling through design tokens
- **Node.js built-in test runner** (`node --test`) with `node:assert/strict` —
  no test framework dependency
- **Archivo** and **IBM Plex Mono** — fonts loaded from Google Fonts

## What I Learned

I learned about automated testing in JavaScript:

- **Using Node's built-in test runner** — writing tests with `node:test` and
  `node:assert/strict`, without adding a test framework.
- **Testing pure logic separately** — keeping the conversion maths in
  `src/lib/convert.js` makes it fast and simple to test without React or a
  browser.
- **Comparing floating-point numbers properly** — using a tolerance helper
  instead of strict equality for values like `3.280839895013123`.
- **Testing edge cases** — checking round-trip conversions, identical units,
  temperature offsets, unknown unit IDs, invalid input, and number formatting.
- **Why tests matter** — a passing `npm test` run gives confidence that
  changing a factor or adding a unit won't break existing conversions.

## Testing

The conversion logic is tested with Node's built-in test runner:

```bash
npm test
```

The 11 tests cover:

- Length, weight, temperature, volume and area conversion factors
- Round-trip conversions and identical-unit conversions
- Invalid values and unknown unit IDs returning `NaN`
- `convertAll` covering every unit in display order
- Parsing user input and formatting results

## How to Run

Requires Node.js 20 or newer.

```bash
npm install
npm run dev        # start the dev server at http://localhost:5173
```

Other scripts:

```bash
npm test           # run the conversion tests
npm run lint       # run ESLint
npm run build      # create a production build in dist/
npm run preview    # preview the production build
```

## Project Structure

```text
05-unit-converter/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx
│   ├── index.css
│   ├── App.jsx
│   ├── hooks/
│   │   └── useConverter.js
│   ├── components/
│   │   ├── CategoryTabs.jsx
│   │   ├── ConversionBench.jsx
│   │   ├── UnitSelect.jsx
│   │   └── UnitTable.jsx
│   └── lib/
│       ├── units.js
│       ├── convert.js
│       └── convert.test.js
└── README.md
```

## Author

Abukiya - 2026
