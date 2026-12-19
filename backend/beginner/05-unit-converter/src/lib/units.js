/**
 * Unit definitions.
 *
 * Every unit stores how it relates to its category's *base* unit:
 *
 *   base = value * factor + offset
 *
 * For length, weight, volume and area the offset is 0, so a unit is just a
 * multiplier. Temperature is the exception: Celsius and Fahrenheit scales are
 * shifted, so they need an offset as well. Keeping that in the data instead of
 * special-casing temperature inside the converter means one formula handles
 * every category.
 */

const length = {
  id: "length",
  label: "Length",
  base: "meter",
  defaults: ["m", "ft"],
  units: [
    {
      id: "mm",
      name: "millimeter",
      plural: "millimeters",
      symbol: "mm",
      factor: 0.001,
    },
    {
      id: "cm",
      name: "centimeter",
      plural: "centimeters",
      symbol: "cm",
      factor: 0.01,
    },
    { id: "m", name: "meter", plural: "meters", symbol: "m", factor: 1 },
    {
      id: "km",
      name: "kilometer",
      plural: "kilometers",
      symbol: "km",
      factor: 1000,
    },
    { id: "in", name: "inch", plural: "inches", symbol: "in", factor: 0.0254 },
    { id: "ft", name: "foot", plural: "feet", symbol: "ft", factor: 0.3048 },
    { id: "yd", name: "yard", plural: "yards", symbol: "yd", factor: 0.9144 },
    { id: "mi", name: "mile", plural: "miles", symbol: "mi", factor: 1609.344 },
  ],
};

const weight = {
  id: "weight",
  label: "Weight",
  base: "gram",
  defaults: ["kg", "lb"],
  units: [
    {
      id: "mg",
      name: "milligram",
      plural: "milligrams",
      symbol: "mg",
      factor: 0.001,
    },
    { id: "g", name: "gram", plural: "grams", symbol: "g", factor: 1 },
    {
      id: "kg",
      name: "kilogram",
      plural: "kilograms",
      symbol: "kg",
      factor: 1000,
    },
    {
      id: "oz",
      name: "ounce",
      plural: "ounces",
      symbol: "oz",
      factor: 28.349523125,
    },
    {
      id: "lb",
      name: "pound",
      plural: "pounds",
      symbol: "lb",
      factor: 453.59237,
    },
  ],
};

const temperature = {
  id: "temperature",
  label: "Temperature",
  base: "kelvin",
  defaults: ["c", "f"],
  units: [
    {
      id: "c",
      name: "Celsius",
      plural: "Celsius",
      symbol: "°C",
      factor: 1,
      offset: 273.15,
    },
    {
      id: "f",
      name: "Fahrenheit",
      plural: "Fahrenheit",
      symbol: "°F",
      factor: 5 / 9,
      // 273.15 K - (32 °F * 5/9) = 255.372...
      offset: 273.15 - (32 * 5) / 9,
    },
    {
      id: "k",
      name: "Kelvin",
      plural: "Kelvin",
      symbol: "K",
      factor: 1,
      offset: 0,
    },
  ],
};

const volume = {
  id: "volume",
  label: "Volume",
  base: "liter",
  defaults: ["l", "gal"],
  units: [
    {
      id: "ml",
      name: "milliliter",
      plural: "milliliters",
      symbol: "mL",
      factor: 0.001,
    },
    { id: "l", name: "liter", plural: "liters", symbol: "L", factor: 1 },
    {
      id: "tsp",
      name: "teaspoon",
      plural: "teaspoons",
      symbol: "tsp",
      factor: 0.00492892159375,
    },
    {
      id: "tbsp",
      name: "tablespoon",
      plural: "tablespoons",
      symbol: "tbsp",
      factor: 0.01478676478125,
    },
    {
      id: "floz",
      name: "fluid ounce",
      plural: "fluid ounces",
      symbol: "fl oz",
      factor: 0.0295735295625,
    },
    {
      id: "cup",
      name: "cup",
      plural: "cups",
      symbol: "cup",
      factor: 0.2365882365,
    },
    {
      id: "pt",
      name: "pint",
      plural: "pints",
      symbol: "pt",
      factor: 0.473176473,
    },
    {
      id: "qt",
      name: "quart",
      plural: "quarts",
      symbol: "qt",
      factor: 0.946352946,
    },
    {
      id: "gal",
      name: "gallon",
      plural: "gallons",
      symbol: "gal",
      factor: 3.785411784,
    },
  ],
};

const area = {
  id: "area",
  label: "Area",
  base: "square meter",
  defaults: ["m2", "ft2"],
  units: [
    {
      id: "mm2",
      name: "square millimeter",
      plural: "square millimeters",
      symbol: "mm²",
      factor: 0.000001,
    },
    {
      id: "cm2",
      name: "square centimeter",
      plural: "square centimeters",
      symbol: "cm²",
      factor: 0.0001,
    },
    {
      id: "m2",
      name: "square meter",
      plural: "square meters",
      symbol: "m²",
      factor: 1,
    },
    {
      id: "ha",
      name: "hectare",
      plural: "hectares",
      symbol: "ha",
      factor: 10000,
    },
    {
      id: "km2",
      name: "square kilometer",
      plural: "square kilometers",
      symbol: "km²",
      factor: 1000000,
    },
    {
      id: "in2",
      name: "square inch",
      plural: "square inches",
      symbol: "in²",
      factor: 0.00064516,
    },
    {
      id: "ft2",
      name: "square foot",
      plural: "square feet",
      symbol: "ft²",
      factor: 0.09290304,
    },
    {
      id: "yd2",
      name: "square yard",
      plural: "square yards",
      symbol: "yd²",
      factor: 0.83612736,
    },
    {
      id: "acre",
      name: "acre",
      plural: "acres",
      symbol: "ac",
      factor: 4046.8564224,
    },
  ],
};

/** Categories in the order they appear in the tab bar. */
export const CATEGORIES = [length, weight, temperature, volume, area];

/** Lookup table: category id -> category. */
export const CATEGORY_BY_ID = Object.fromEntries(
  CATEGORIES.map((category) => [category.id, category]),
);

/** Lookup table: unit id -> unit, per category. */
export const UNIT_BY_ID = Object.fromEntries(
  CATEGORIES.map((category) => [
    category.id,
    Object.fromEntries(category.units.map((unit) => [unit.id, unit])),
  ]),
);
