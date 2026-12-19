# Unit Converter

A browser app that converts between units of length, weight, temperature,
volume and area. Type a value, pick the units on either side, and the result
updates as you type. A solution for **Beginner Backend Project #5 (Unit
Converter)** from [roadmap.sh](https://roadmap.sh/projects/unit-converter).

![Screenshot of the unit converter](./docs/screenshot.png)

## Features

- **Five categories** — length, weight, temperature, volume and area.
- **Live conversion** — no submit button; the answer follows every keystroke.
- **Every unit at once** — a reference table shows the same value expressed in
  each unit of the current category, with the two selected units marked.
- **Swap** — reverses the direction of the conversion in one click.
- **Honest numbers** — results are rounded to ten significant digits, so
  floating-point noise (`0.30000000004`) never reaches the screen, while
  `1 m = 3.280839895 ft` keeps its precision.
- **Keyboard and screen-reader friendly** — labelled inputs, native selects,
  visible focus rings, and the result announced through `aria-live`.
- **Responsive** — the equation stacks vertically on narrow screens.
- **Reduced-motion aware** — the single entrance animation is disabled when the
  operating system asks for it.

## Units supported

| Category | Units |
|---|---|
| Length | millimeter, centimeter, meter, kilometer, inch, foot, yard, mile |
| Weight | milligram, gram, kilogram, ounce, pound |
| Temperature | Celsius, Fahrenheit, Kelvin |
| Volume | milliliter, liter, teaspoon, tablespoon, fluid ounce, cup, pint, quart, gallon |
| Area | square millimeter, square centimeter, square meter, hectare, square kilometer, square inch, square foot, square yard, acre |

Volume and area use **US customary** units (1 US gal = 3.785411784 L, 1 US
cup = 8 US fl oz). All stored factors are exact definitions, not approximations.

## Tech stack

- **React 19** — components and state
- **Vite 8** — dev server and production build
- **Tailwind CSS 4** — styling through design tokens declared with `@theme`
- **Node's built-in test runner** (`node --test`) — no test framework dependency
- **Archivo** and **IBM Plex Mono** — UI and numerals, loaded from Google Fonts

## Getting started

Requires Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
```

Other scripts:

```bash
npm test           # run the conversion maths tests
npm run lint       # ESLint
npm run build      # production build into dist/
npm run preview    # serve the production build
```

## Project structure

```text
05-unit-converter/
├── index.html                  # document shell, fonts, meta
├── vite.config.js              # React + Tailwind plugins
├── src/
│   ├── main.jsx                # mounts <App />
│   ├── index.css               # design tokens, base styles, animation
│   ├── App.jsx                 # page layout
│   ├── hooks/
│   │   └── useConverter.js     # all converter state in one hook
│   ├── components/
│   │   ├── CategoryTabs.jsx    # Length / Weight / Temperature / …
│   │   ├── ConversionBench.jsx # the input = result equation
│   │   ├── UnitSelect.jsx      # styled native <select>
│   │   └── UnitTable.jsx       # reference table for every unit
│   └── lib/
│       ├── units.js            # unit definitions and factors
│       ├── convert.js          # pure conversion, parsing, formatting
│       └── convert.test.js     # tests for the maths
├── docs/
│   └── screenshot.png
├── BUILDING.md                 # how the project was built, step by step
├── TESTING.md                  # testing explained from scratch
└── README.md
```

## How it works

### One base unit per category

Every unit stores how it relates to its category's base unit:

```js
{ id: 'ft', name: 'foot', plural: 'feet', symbol: 'ft', factor: 0.3048 } // meters
```

Converting is then a two-step trip through that base:

```js
const base = value * from.factor + (from.offset ?? 0)
return (base - (to.offset ?? 0)) / to.factor
```

This means **no pairwise conversion table**. Adding a new unit to `units.js` is
enough for it to work with every other unit in its category, including in the
reference table.

### Temperature is the exception, handled in the data

Celsius, Fahrenheit and Kelvin are not proportional — they are *affine*
(`base = value × factor + offset`). Fahrenheit, for example:

```js
factor: 5 / 9,
offset: 273.15 - (32 * 5) / 9, // 255.372…
```

Because the offset lives in the unit definition, the same `convert()` function
handles temperatures without a single `if (category === 'temperature')`.

### State

`useConverter` holds four pieces of state: category, input text, and the two
unit ids. The input is kept as a **string**, so half-typed text like `-` or `1.`
is not rewritten mid-keystroke; it is parsed with `parseValue()` on render.
Changing category replaces both unit ids in the same update, which prevents a
render where a category is paired with a unit from a different one.

### Numbers

`formatValue()` rounds to ten significant digits, strips `-0`, uses grouping
separators, and switches to exponential notation above `1e12` or below `1e-6`.
`Number(1.005).toPrecision(10)` style rounding is applied before formatting so
values like `0.1 + 0.2` display as `0.3`.

## Testing

New to automated testing? [TESTING.md](./TESTING.md) explains it from scratch:
what a test is, the vocabulary, and a line-by-line walkthrough of every test in
this project.

The conversion maths is isolated from React in `src/lib/convert.js`, so it can
be tested directly with Node:

```bash
$ npm test
✔ length: metric and imperial factors
✔ weight: metric and imperial factors
✔ temperature: offset scales
✔ volume: US customary factors
✔ area: metric and imperial factors
✔ round trip returns the original value
✔ identical units are an identity
✔ unknown ids and bad values return NaN
✔ convertAll covers every unit in display order
✔ parseValue rejects empty and garbage input
✔ formatValue keeps numbers honest
```

## A note on the project brief

The roadmap.sh brief describes a **server-rendered** page: a form that posts to
itself, with the server checking whether the form was submitted and returning
the converted value. This implementation keeps the same behaviour but runs it in
the browser instead, because this repository's scaffold for project #5 is a Vite
+ React app rather than a Node server.

The conversion logic was deliberately written as a **framework-free module**
(`src/lib/convert.js`) with no DOM or React imports. That is exactly what a
server-side version needs:

```js
// Express equivalent, using the same src/lib/units.js
app.post('/convert', (req, res) => {
  const { value, category, from, to } = req.body
  const result = convert(Number(value), category, from, to)
  res.render('converter', { result, ...req.body })
})
```

The form fields map one-to-one to `convert(value, category, from, to)`.

## What I learned

- Modelling units around a **base unit with an optional offset** turns six
  categories and thirty-four units into one three-line formula.
- Keeping the raw input as a string, and parsing it at render time, avoids a
  whole class of controlled-input bugs.
- Significant-digit formatting matters more than raw precision: users want
  `3.280839895`, not `3.280839895013123`.
- A pure `lib/` module is easier to test, easier to port to a server, and
  easier to reason about than logic mixed into components.
- Native `<select>` elements give correct keyboard, mobile and screen-reader
  behaviour for free; only their appearance needs replacing.

## Author

Abukiya — 2026

See [BUILDING.md](./BUILDING.md) for a step-by-step walkthrough of how this was
built, including the design decisions and the mistakes made along the way.
