import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { Clock, Copy, Check, RefreshCw, Info } from 'lucide-react';

export default function CronGenerator() {
  const [minute, setMinute] = React.useState('*');
  const [hour, setHour] = React.useState('*');
  const [dayOfMonth, setDayOfMonth] = React.useState('*');
  const [month, setMonth] = React.useState('*');
  const [dayOfWeek, setDayOfWeek] = React.useState('*');
  const [copied, setCopied] = React.useState(false);

  const cronExpression = `${minute} ${hour} ${dayOfMonth} ${month} ${dayOfWeek}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(cronExpression);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const presets = [
    { name: 'Every Minute', val: ['*', '*', '*', '*', '*'] },
    { name: 'Every Hour', val: ['0', '*', '*', '*', '*'] },
    { name: 'Every Day at Midnight', val: ['0', '0', '*', '*', '*'] },
    { name: 'Every Sunday at Midnight', val: ['0', '0', '*', '*', '0'] },
    { name: 'Every 1st of Month', val: ['0', '0', '1', '*', '*'] },
  ];

  const applyPreset = (vals: string[]) => {
    setMinute(vals[0]);
    setHour(vals[1]);
    setDayOfMonth(vals[2]);
    setMonth(vals[3]);
    setDayOfWeek(vals[4]);
  };

  return (
    <ToolPageLayout
      title="Cron Expression Generator"
      description="Easily create cron schedule expressions for your automation tasks."
      icon={Clock}
      category="developer"
      howToUse={[
        "Adjust the values for minutes, hours, days, and months.",
        "Use '*' for 'every' or specific numbers for fixed times.",
        "The cron expression updates in real-time.",
        "Copy the expression to use in your crontab or cloud scheduler."
      ]}
    >
      <div className="space-y-8">
        <div className="p-8 bg-zinc-900 rounded-[2rem] border border-zinc-800 shadow-2xl text-center">
          <div className="text-xs font-black uppercase tracking-[0.3em] text-zinc-500 mb-4">Generated Expression</div>
          <div className="text-3xl md:text-5xl font-mono font-black text-blue-400 mb-6 break-all">
            {cronExpression}
          </div>
          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-2 px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl transition-all shadow-lg shadow-blue-500/20"
          >
            {copied ? <Check size={20} /> : <Copy size={20} />}
            {copied ? 'Copied!' : 'Copy Expression'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
          {[
            { label: 'Minute', val: minute, set: setMinute, hint: '0-59' },
            { label: 'Hour', val: hour, set: setHour, hint: '0-23' },
            { label: 'Day (Month)', val: dayOfMonth, set: setDayOfMonth, hint: '1-31' },
            { label: 'Month', val: month, set: setMonth, hint: '1-12' },
            { label: 'Day (Week)', val: dayOfWeek, set: setDayOfWeek, hint: '0-6 (Sun-Sat)' },
          ].map((field, i) => (
            <div key={i} className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-zinc-400">{field.label}</label>
              <input
                type="text"
                value={field.val}
                onChange={(e) => field.set(e.target.value)}
                className="w-full px-4 py-3 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-xl focus:border-blue-500 focus:ring-0 transition-all font-mono text-center"
              />
              <div className="text-[10px] text-zinc-500 text-center">{field.hint}</div>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          <h3 className="font-black text-zinc-900 dark:text-white uppercase tracking-widest text-sm">Common Presets</h3>
          <div className="flex flex-wrap gap-2">
            {presets.map((p, i) => (
              <button
                key={i}
                onClick={() => applyPreset(p.val)}
                className="px-4 py-2 bg-zinc-100 dark:bg-zinc-800 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 rounded-full text-xs font-bold transition-all border border-zinc-200 dark:border-zinc-700"
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>

        <div className="p-6 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/30 rounded-3xl flex gap-4">
          <Info className="text-blue-600 shrink-0" size={24} />
          <div className="text-sm text-zinc-600 dark:text-zinc-400">
            <p className="font-bold text-zinc-900 dark:text-white mb-1">How it works:</p>
            Cron expressions use five fields to represent a schedule. The fields are: 
            <span className="font-mono text-blue-600 dark:text-blue-400"> minute, hour, day of month, month, day of week</span>.
            Use <span className="font-mono">*</span> for every value, or <span className="font-mono">*/n</span> for every n-th value.
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
}
