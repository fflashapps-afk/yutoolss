import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { Calculator, Info, AlertCircle } from 'lucide-react';

export default function BmiCalculator() {
  const [weight, setWeight] = React.useState<number>(70);
  const [height, setHeight] = React.useState<number>(175);
  const [unit, setUnit] = React.useState<'metric' | 'imperial'>('metric');

  const bmi = React.useMemo(() => {
    if (unit === 'metric') {
      const h = height / 100;
      return weight / (h * h);
    } else {
      // weight in lbs, height in inches
      return (weight / (height * height)) * 703;
    }
  }, [weight, height, unit]);

  const getCategory = (val: number) => {
    if (val < 18.5) return { label: 'Underweight', color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-950/30' };
    if (val < 25) return { label: 'Normal weight', color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-950/30' };
    if (val < 30) return { label: 'Overweight', color: 'text-orange-500', bg: 'bg-orange-50 dark:bg-orange-950/30' };
    return { label: 'Obese', color: 'text-red-500', bg: 'bg-red-50 dark:bg-red-950/30' };
  };

  const category = getCategory(bmi);

  return (
    <ToolPageLayout
      title="BMI Calculator"
      description="Calculate your Body Mass Index (BMI) to check if you're in a healthy weight range."
      icon={Calculator}
      category="utility"
      howToUse={[
        "Choose between Metric (kg/cm) or Imperial (lb/in) units.",
        "Enter your weight and height.",
        "Your BMI and weight category will be calculated instantly.",
        "Note: BMI is a general indicator and may not be accurate for athletes or children."
      ]}
    >
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="flex justify-center mb-8">
          <div className="inline-flex p-1 bg-zinc-100 dark:bg-zinc-800 rounded-xl">
            <button
              onClick={() => setUnit('metric')}
              className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${unit === 'metric' ? 'bg-white dark:bg-zinc-700 text-blue-600 dark:text-blue-400 shadow-sm' : 'text-zinc-500'}`}
            >
              Metric
            </button>
            <button
              onClick={() => setUnit('imperial')}
              className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${unit === 'imperial' ? 'bg-white dark:bg-zinc-700 text-blue-600 dark:text-blue-400 shadow-sm' : 'text-zinc-500'}`}
            >
              Imperial
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-zinc-400">Weight ({unit === 'metric' ? 'kg' : 'lbs'})</label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(parseFloat(e.target.value) || 0)}
              className="w-full px-6 py-4 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-2xl text-xl font-black focus:border-blue-500 focus:ring-0"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-zinc-400">Height ({unit === 'metric' ? 'cm' : 'in'})</label>
            <input
              type="number"
              value={height}
              onChange={(e) => setHeight(parseFloat(e.target.value) || 0)}
              className="w-full px-6 py-4 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-2xl text-xl font-black focus:border-blue-500 focus:ring-0"
            />
          </div>
        </div>

        <div className={`p-8 rounded-[2.5rem] text-center border-2 transition-all ${category.bg} border-transparent`}>
          <div className="text-xs font-black uppercase tracking-[0.3em] text-zinc-500 mb-2">Your BMI</div>
          <div className={`text-6xl md:text-8xl font-black mb-4 ${category.color}`}>
            {bmi.toFixed(1)}
          </div>
          <div className={`text-2xl font-black uppercase tracking-widest ${category.color}`}>
            {category.label}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-[10px] font-bold uppercase tracking-widest">
          <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 text-blue-600">Underweight<br/>&lt; 18.5</div>
          <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600">Normal<br/>18.5 - 24.9</div>
          <div className="p-3 rounded-xl bg-orange-50 dark:bg-orange-950/30 text-orange-600">Overweight<br/>25 - 29.9</div>
          <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/30 text-red-600">Obese<br/>&gt; 30</div>
        </div>

        <div className="p-6 bg-zinc-100 dark:bg-zinc-900 rounded-3xl flex gap-4">
          <Info className="text-zinc-400 shrink-0" size={24} />
          <p className="text-xs text-zinc-500 leading-relaxed">
            BMI is a useful measure of overweight and obesity. It is calculated from your height and weight. BMI is an estimate of body fat and a good gauge of your risk for diseases that can occur with more body fat.
          </p>
        </div>
      </div>
    </ToolPageLayout>
  );
}
