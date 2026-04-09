import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { Calculator, RefreshCw, ArrowRightLeft } from 'lucide-react';

type UnitType = 'length' | 'weight' | 'temperature';

const units = {
  length: {
    meters: 1,
    kilometers: 0.001,
    centimeters: 100,
    millimeters: 1000,
    miles: 0.000621371,
    yards: 1.09361,
    feet: 3.28084,
    inches: 39.3701
  },
  weight: {
    kilograms: 1,
    grams: 1000,
    milligrams: 1000000,
    pounds: 2.20462,
    ounces: 35.274
  },
  temperature: {
    celsius: 'C',
    fahrenheit: 'F',
    kelvin: 'K'
  }
};

export default function UnitConverter() {
  const [type, setType] = React.useState<UnitType>('length');
  const [fromUnit, setFromUnit] = React.useState('');
  const [toUnit, setToUnit] = React.useState('');
  const [value, setValue] = React.useState('1');
  const [result, setResult] = React.useState('');

  React.useEffect(() => {
    const availableUnits = Object.keys(units[type]);
    setFromUnit(availableUnits[0]);
    setToUnit(availableUnits[1]);
  }, [type]);

  const convert = React.useCallback(() => {
    const val = parseFloat(value);
    if (isNaN(val)) {
      setResult('Invalid input');
      return;
    }

    if (type === 'temperature') {
      let celsius = val;
      if (fromUnit === 'fahrenheit') celsius = (val - 32) * 5/9;
      if (fromUnit === 'kelvin') celsius = val - 273.15;

      let final = celsius;
      if (toUnit === 'fahrenheit') final = (celsius * 9/5) + 32;
      if (toUnit === 'kelvin') final = celsius + 273.15;
      
      setResult(final.toFixed(4));
    } else {
      const fromFactor = (units[type] as any)[fromUnit];
      const toFactor = (units[type] as any)[toUnit];
      const final = (val / fromFactor) * toFactor;
      setResult(final.toFixed(4));
    }
  }, [value, fromUnit, toUnit, type]);

  React.useEffect(() => {
    convert();
  }, [convert]);

  const swapUnits = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

  return (
    <ToolPageLayout
      title="Unit Converter"
      description="Convert between different units of length, weight, and temperature."
      icon={Calculator}
      category="utility"
      howToUse={[
        "Select the type of conversion (Length, Weight, Temperature).",
        "Choose the 'From' and 'To' units.",
        "Enter the value you want to convert.",
        "The result will be calculated automatically."
      ]}
    >
      <div className="space-y-8">
        <div className="flex gap-2 p-1 bg-zinc-100 dark:bg-zinc-800 rounded-2xl w-fit mx-auto">
          {(['length', 'weight', 'temperature'] as UnitType[]).map((t) => (
            <button
              key={t}
              onClick={() => setType(t)}
              className={`px-6 py-2 rounded-xl text-sm font-bold uppercase tracking-wider transition-all ${
                type === t 
                  ? 'bg-white dark:bg-zinc-900 text-red-600 shadow-sm' 
                  : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1fr,auto,1fr] items-center gap-6">
          <div className="space-y-4">
            <label className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider">From</label>
            <div className="space-y-2">
              <input
                type="number"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="w-full px-6 py-4 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-2xl focus:border-red-500 focus:ring-0 transition-all text-zinc-900 dark:text-white font-bold text-xl"
              />
              <select
                value={fromUnit}
                onChange={(e) => setFromUnit(e.target.value)}
                className="w-full px-6 py-3 bg-zinc-50 dark:bg-zinc-800 border-2 border-zinc-200 dark:border-zinc-700 rounded-2xl focus:border-red-500 focus:ring-0 transition-all text-zinc-700 dark:text-zinc-300 capitalize font-medium"
              >
                {Object.keys(units[type]).map(u => (
                  <option key={u} value={u}>{u}</option>
                ))}
              </select>
            </div>
          </div>

          <button
            onClick={swapUnits}
            className="p-4 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-full hover:rotate-180 transition-all duration-500 mt-8"
          >
            <ArrowRightLeft size={24} />
          </button>

          <div className="space-y-4">
            <label className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider">To</label>
            <div className="space-y-2">
              <div className="w-full px-6 py-4 bg-zinc-50 dark:bg-zinc-800/50 border-2 border-zinc-200 dark:border-zinc-700 rounded-2xl text-red-600 font-black text-xl">
                {result}
              </div>
              <select
                value={toUnit}
                onChange={(e) => setToUnit(e.target.value)}
                className="w-full px-6 py-3 bg-zinc-50 dark:bg-zinc-800 border-2 border-zinc-200 dark:border-zinc-700 rounded-2xl focus:border-red-500 focus:ring-0 transition-all text-zinc-700 dark:text-zinc-300 capitalize font-medium"
              >
                {Object.keys(units[type]).map(u => (
                  <option key={u} value={u}>{u}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
}
