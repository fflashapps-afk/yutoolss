import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { Calculator, Percent } from 'lucide-react';

export default function PercentageCalculator() {
  const [val1, setVal1] = React.useState('10');
  const [val2, setVal2] = React.useState('100');
  const [result1, setResult1] = React.useState('');

  const [val3, setVal3] = React.useState('50');
  const [val4, setVal4] = React.useState('200');
  const [result2, setResult2] = React.useState('');

  const calc1 = () => {
    const r = (parseFloat(val1) / 100) * parseFloat(val2);
    setResult1(isNaN(r) ? '0' : r.toString());
  };

  const calc2 = () => {
    const r = (parseFloat(val3) / parseFloat(val4)) * 100;
    setResult2(isNaN(r) ? '0' : r.toFixed(2) + '%');
  };

  React.useEffect(() => { calc1(); }, [val1, val2]);
  React.useEffect(() => { calc2(); }, [val3, val4]);

  return (
    <ToolPageLayout
      title="Percentage Calculator"
      description="Solve common percentage problems instantly. Calculate percentage of a value or percentage change."
      icon={Calculator}
      category="utility"
      howToUse={[
        "Enter the values in the respective fields.",
        "The results will be calculated automatically as you type.",
        "Use the first section for 'What is X% of Y?'.",
        "Use the second section for 'X is what percentage of Y?'."
      ]}
    >
      <div className="space-y-12">
        {/* Section 1 */}
        <div className="p-8 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-[3rem] shadow-sm">
          <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-8 flex items-center gap-2">
            <Percent className="text-red-600" size={20} />
            What is X% of Y?
          </h3>
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex-grow space-y-2 w-full">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Percentage (X)</label>
              <input
                type="number"
                value={val1}
                onChange={(e) => setVal1(e.target.value)}
                className="w-full px-6 py-4 bg-zinc-50 dark:bg-zinc-800 border-2 border-zinc-200 dark:border-zinc-700 rounded-2xl focus:border-red-500 focus:ring-0 transition-all text-zinc-900 dark:text-white font-bold"
              />
            </div>
            <span className="text-2xl font-black text-zinc-300 mt-6">% of</span>
            <div className="flex-grow space-y-2 w-full">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Value (Y)</label>
              <input
                type="number"
                value={val2}
                onChange={(e) => setVal2(e.target.value)}
                className="w-full px-6 py-4 bg-zinc-50 dark:bg-zinc-800 border-2 border-zinc-200 dark:border-zinc-700 rounded-2xl focus:border-red-500 focus:ring-0 transition-all text-zinc-900 dark:text-white font-bold"
              />
            </div>
            <span className="text-2xl font-black text-zinc-300 mt-6">=</span>
            <div className="flex-grow space-y-2 w-full">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Result</label>
              <div className="w-full px-6 py-4 bg-red-50 dark:bg-red-900/20 border-2 border-red-100 dark:border-red-900/30 rounded-2xl text-red-600 font-black text-2xl">
                {result1}
              </div>
            </div>
          </div>
        </div>

        {/* Section 2 */}
        <div className="p-8 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-[3rem] shadow-sm">
          <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-8 flex items-center gap-2">
            <Percent className="text-red-600" size={20} />
            X is what percentage of Y?
          </h3>
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex-grow space-y-2 w-full">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Value (X)</label>
              <input
                type="number"
                value={val3}
                onChange={(e) => setVal3(e.target.value)}
                className="w-full px-6 py-4 bg-zinc-50 dark:bg-zinc-800 border-2 border-zinc-200 dark:border-zinc-700 rounded-2xl focus:border-red-500 focus:ring-0 transition-all text-zinc-900 dark:text-white font-bold"
              />
            </div>
            <span className="text-2xl font-black text-zinc-300 mt-6">is what % of</span>
            <div className="flex-grow space-y-2 w-full">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Value (Y)</label>
              <input
                type="number"
                value={val4}
                onChange={(e) => setVal4(e.target.value)}
                className="w-full px-6 py-4 bg-zinc-50 dark:bg-zinc-800 border-2 border-zinc-200 dark:border-zinc-700 rounded-2xl focus:border-red-500 focus:ring-0 transition-all text-zinc-900 dark:text-white font-bold"
              />
            </div>
            <span className="text-2xl font-black text-zinc-300 mt-6">=</span>
            <div className="flex-grow space-y-2 w-full">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Result</label>
              <div className="w-full px-6 py-4 bg-red-50 dark:bg-red-900/20 border-2 border-red-100 dark:border-red-900/30 rounded-2xl text-red-600 font-black text-2xl">
                {result2}
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
}
