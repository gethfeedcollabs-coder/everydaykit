// Unit conversion tables. Each unit's factor converts it to the group's base unit.
export const UNIT_GROUPS = {
  length: {
    label: 'Length',
    base: 'm',
    units: [
      ['mm', 'Millimetres (mm)', 0.001],
      ['cm', 'Centimetres (cm)', 0.01],
      ['m', 'Metres (m)', 1],
      ['km', 'Kilometres (km)', 1000],
      ['in', 'Inches (in)', 0.0254],
      ['ft', 'Feet (ft)', 0.3048],
      ['yd', 'Yards (yd)', 0.9144],
      ['mi', 'Miles (mi)', 1609.344],
    ],
    defaults: ['cm', 'in'],
  },
  weight: {
    label: 'Weight',
    base: 'kg',
    units: [
      ['mg', 'Milligrams (mg)', 1e-6],
      ['g', 'Grams (g)', 0.001],
      ['kg', 'Kilograms (kg)', 1],
      ['t', 'Tonnes (t)', 1000],
      ['oz', 'Ounces (oz)', 0.028349523125],
      ['lb', 'Pounds (lb)', 0.45359237],
      ['st', 'Stone (st)', 6.35029318],
    ],
    defaults: ['kg', 'lb'],
  },
  cooking: {
    label: 'Cooking & volume',
    base: 'ml',
    units: [
      ['ml', 'Millilitres (ml)', 1],
      ['l', 'Litres (l)', 1000],
      ['tsp', 'Teaspoons (US tsp)', 4.92892159375],
      ['tbsp', 'Tablespoons (US tbsp)', 14.78676478125],
      ['floz', 'Fluid ounces (US fl oz)', 29.5735295625],
      ['cup', 'Cups (US cup)', 236.5882365],
      ['mcup', 'Metric cups (250 ml)', 250],
      ['pt', 'Pints (US pt)', 473.176473],
      ['qt', 'Quarts (US qt)', 946.352946],
      ['gal', 'Gallons (US gal)', 3785.411784],
      ['ukgal', 'Gallons (UK gal)', 4546.09],
    ],
    defaults: ['cup', 'ml'],
  },
  temperature: {
    label: 'Temperature',
    base: 'c',
    units: [
      ['c', 'Celsius (°C)'],
      ['f', 'Fahrenheit (°F)'],
      ['k', 'Kelvin (K)'],
    ],
    defaults: ['c', 'f'],
  },
  area: {
    label: 'Area',
    base: 'm2',
    units: [
      ['cm2', 'Square centimetres (cm²)', 0.0001],
      ['m2', 'Square metres (m²)', 1],
      ['ha', 'Hectares (ha)', 10000],
      ['km2', 'Square kilometres (km²)', 1e6],
      ['in2', 'Square inches (in²)', 0.00064516],
      ['ft2', 'Square feet (ft²)', 0.09290304],
      ['yd2', 'Square yards (yd²)', 0.83612736],
      ['acre', 'Acres', 4046.8564224],
      ['mi2', 'Square miles (mi²)', 2589988.110336],
    ],
    defaults: ['m2', 'ft2'],
  },
  speed: {
    label: 'Speed',
    base: 'ms',
    units: [
      ['kmh', 'Kilometres per hour (km/h)', 1 / 3.6],
      ['mph', 'Miles per hour (mph)', 0.44704],
      ['ms', 'Metres per second (m/s)', 1],
      ['kn', 'Knots (kn)', 0.514444444],
    ],
    defaults: ['kmh', 'mph'],
  },
};

const toC = { c: (v) => v, f: (v) => ((v - 32) * 5) / 9, k: (v) => v - 273.15 };
const fromC = { c: (v) => v, f: (v) => (v * 9) / 5 + 32, k: (v) => v + 273.15 };

export function convertUnit(group, value, from, to) {
  if (group === 'temperature') return fromC[to](toC[from](value));
  const g = UNIT_GROUPS[group];
  const f = g.units.find((u) => u[0] === from)[2];
  const t = g.units.find((u) => u[0] === to)[2];
  return (value * f) / t;
}
