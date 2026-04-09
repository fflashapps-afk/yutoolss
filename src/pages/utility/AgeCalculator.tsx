import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { Clock, Calculator, Calendar } from 'lucide-react';

export default function AgeCalculator() {
  const [birthDate, setBirthDate] = React.useState('');
  const [age, setAge] = React.useState<{ years: number, months: number, days: number } | null>(null);

  const calculateAge = () => {
    if (!birthDate) return;
    
    const today = new Date();
    const birth = new Date(birthDate);
    
    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();
    
    if (months < 0 || (months === 0 && days < 0)) {
      years--;
      months += 12;
    }
    
    if (days < 0) {
      const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      days += lastMonth.getDate();
      months--;
    }
    
    setAge({ years, months, days });
  };

  return (
    <ToolPageLayout
      title="Age Calculator"
      description="Calculate your exact age in years, months, and days based on your birth date."
      icon={Clock}
      category="utility"
      howToUse={[
        "Select your date of birth from the calendar.",
        "Click 'Calculate Age' to see the result.",
        "The tool will show your age in years, months, and days."
      ]}
    >
      <div className="space-y-8">
        <div className="max-w-md mx-auto space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider">Date of Birth</label>
            <div className="relative">
              <input
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                className="w-full px-6 py-4 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-2xl focus:border-red-500 focus:ring-0 transition-all text-zinc-900 dark:text-white font-bold"
              />
            </div>
          </div>

          <button
            onClick={calculateAge}
            disabled={!birthDate}
            className="w-full py-4 bg-red-600 hover:bg-red-700 disabled:bg-zinc-400 text-white font-bold rounded-2xl transition-all shadow-lg shadow-red-500/20 flex items-center justify-center gap-2 active:scale-[0.98]"
          >
            <Calculator size={20} />
            Calculate Age
          </button>
        </div>

        {age && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-zinc-100 dark:border-zinc-800">
            <div className="p-8 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-[2.5rem] text-center shadow-sm">
              <span className="text-5xl font-black text-red-600 mb-2 block">{age.years}</span>
              <span className="text-sm font-bold text-zinc-500 uppercase tracking-widest">Years</span>
            </div>
            <div className="p-8 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-[2.5rem] text-center shadow-sm">
              <span className="text-5xl font-black text-red-600 mb-2 block">{age.months}</span>
              <span className="text-sm font-bold text-zinc-500 uppercase tracking-widest">Months</span>
            </div>
            <div className="p-8 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-[2.5rem] text-center shadow-sm">
              <span className="text-5xl font-black text-red-600 mb-2 block">{age.days}</span>
              <span className="text-sm font-bold text-zinc-500 uppercase tracking-widest">Days</span>
            </div>
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
}
