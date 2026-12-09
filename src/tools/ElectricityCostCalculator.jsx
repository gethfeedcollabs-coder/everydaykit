import { useState } from 'react';
import { BigResult, CurrencySelect, NumberField, ResultPanel, ResultRows, SelectField, ToolActions, numberError } from '../components/ui.jsx';
import { electricityCost } from '../lib/calc.js';
import { formatMoney, formatNumber, parseNumber } from '../lib/format.js';
import { useStoredState } from '../lib/storage.js';

// Typical power ratings. Real appliances vary, so check the label.
const PRESETS = [
  { label: 'Choose an appliance…', watts: '' },
  { label: 'LED light bulb (10 W)', watts: '10' },
  { label: 'Wi-Fi router (10 W)', watts: '10' },
  { label: 'Laptop (60 W)', watts: '60' },
  { label: 'TV (100 W)', watts: '100' },
  { label: 'Desktop computer (200 W)', watts: '200' },
  { label: 'Games console (150 W)', watts: '150' },
  { label: 'Fridge (150 W)', watts: '150' },
  { label: 'Electric blanket (100 W)', watts: '100' },
  { label: 'Dehumidifier (300 W)', watts: '300' },
  { label: 'Microwave (1000 W)', watts: '1000' },
  { label: 'Air conditioner (1500 W)', watts: '1500' },
  { label: 'Space heater (2000 W)', watts: '2000' },
  { label: 'Kettle (2200 W)', watts: '2200' },
  { label: 'Washing machine (500 W)', watts: '500' },
  { label: 'Tumble dryer (2500 W)', watts: '2500' },
  { label: 'Electric car charger (7000 W)', watts: '7000' },
];

const DEFAULTS = { watts: '', hours: '4', quantity: '1' };

export default function ElectricityCostCalculator() {
  const [v, setV] = useState(DEFAULTS);
  const [preset, setPreset] = useState('');
  const [rate, setRate] = useStoredState('electricity-rate', '0.25');
  const [currency, setCurrency] = useStoredState('currency', 'USD');
  const set = (key) => (value) => setV((s) => ({ ...s, [key]: value }));
  const money = (n) => formatMoney(n, currency);

  const errors = {
    watts: numberError(v.watts, { max: 100000 }),
    hours: numberError(v.hours, { max: 24 }),
    quantity: numberError(v.quantity, { min: 1, max: 1000, integer: true, required: true }),
    rate: numberError(rate, { max: 100 }),
  };
  const watts = parseNumber(v.watts);
  const hours = parseNumber(v.hours);
  const price = parseNumber(rate);
  const valid = !Object.values(errors).some(Boolean) && watts !== null && hours !== null && price !== null;
  const r = valid ? electricityCost(watts, hours, price, parseNumber(v.quantity)) : null;

  const copyText = r
    ? `${formatNumber(watts, 0)} W × ${formatNumber(hours)} h/day at ${money(price)}/kWh\nPer day: ${money(r.costPerDay)} (${formatNumber(r.kwhPerDay)} kWh)\nPer month: ${money(r.costPerMonth)}\nPer year: ${money(r.costPerYear)}`
    : '';

  return (
    <>
      <div className="toolbar">
        <CurrencySelect value={currency} onChange={setCurrency} />
      </div>
      <div className="form-grid">
        <SelectField
          label="Common appliances"
          value={preset}
          onChange={(value) => {
            setPreset(value);
            const p = PRESETS.find((x) => x.label === value);
            if (p?.watts) set('watts')(p.watts);
          }}
          options={PRESETS.map((p) => ({ value: p.watts ? p.label : '', label: p.label }))}
        />
      </div>
      <div className="form-grid">
        <NumberField label="Power" value={v.watts} onChange={(x) => { setPreset(''); set('watts')(x); }} error={errors.watts} suffix="W" placeholder="e.g. 2000" hint="1 kW = 1,000 W" />
        <NumberField label="Use per day" value={v.hours} onChange={set('hours')} error={errors.hours} suffix="hours" />
        <NumberField label="Number of appliances" value={v.quantity} onChange={set('quantity')} error={errors.quantity} />
        <NumberField label="Electricity price" value={rate} onChange={setRate} error={errors.rate} suffix="per kWh" hint="Shown on your energy bill." />
      </div>

      <ResultPanel empty="Enter the appliance's power to see what it costs to run.">
        {r && (
          <>
            <BigResult label="Cost per month (30 days)" value={money(r.costPerMonth)} sub={`${formatNumber(r.kwhPerMonth, 1)} kWh per month`} />
            <ResultRows
              rows={[
                ['Per day', `${money(r.costPerDay)} · ${formatNumber(r.kwhPerDay, 2)} kWh`],
                ['Per month', `${money(r.costPerMonth)} · ${formatNumber(r.kwhPerMonth, 1)} kWh`],
                ['Per year', `${money(r.costPerYear)} · ${formatNumber(r.kwhPerYear, 0)} kWh`],
              ]}
            />
          </>
        )}
      </ResultPanel>
      <ToolActions
        onReset={() => {
          setV(DEFAULTS);
          setPreset('');
        }}
        copyText={copyText}
      />
    </>
  );
}
