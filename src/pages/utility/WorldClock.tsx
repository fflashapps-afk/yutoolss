import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { Clock, Globe, Search, Plus, Trash2 } from 'lucide-react';

const timezones = [
  { name: 'London', zone: 'Europe/London' },
  { name: 'New York', zone: 'America/New_York' },
  { name: 'Tokyo', zone: 'Asia/Tokyo' },
  { name: 'Dubai', zone: 'Asia/Dubai' },
  { name: 'Tashkent', zone: 'Asia/Tashkent' },
  { name: 'Sydney', zone: 'Australia/Sydney' },
  { name: 'Los Angeles', zone: 'America/Los_Angeles' },
  { name: 'Paris', zone: 'Europe/Paris' },
];

export default function WorldClock() {
  const [selectedZones, setSelectedZones] = React.useState<string[]>(['UTC', 'Asia/Tashkent', 'America/New_York', 'Europe/London']);
  const [time, setTime] = React.useState(new Date());

  React.useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (zone: string) => {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: zone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(time);
  };

  const formatDate = (zone: string) => {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: zone,
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    }).format(time);
  };

  return (
    <ToolPageLayout
      title="World Clock"
      description="Track current time across different time zones around the world."
      icon={Globe}
      category="utility"
      howToUse={[
        "View the current time for pre-selected major cities.",
        "The clocks update in real-time every second.",
        "Check the date to see if it's tomorrow or yesterday in other zones.",
        "Use this for scheduling international meetings or calls."
      ]}
    >
      <div className="space-y-12">
        <div className="text-center mb-12">
          <div className="text-xs font-black uppercase tracking-[0.3em] text-zinc-500 mb-2">Local Time</div>
          <div className="text-6xl md:text-8xl font-black text-zinc-900 dark:text-white tracking-tighter">
            {time.toLocaleTimeString('en-US', { hour12: false })}
          </div>
          <div className="text-xl font-bold text-blue-600 mt-2">
            {time.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {selectedZones.map((zone) => (
            <div key={zone} className="p-8 bg-white dark:bg-zinc-900 border-2 border-zinc-100 dark:border-zinc-800 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all group">
              <div className="flex items-center justify-between mb-4">
                <div className="text-[10px] font-black uppercase tracking-widest text-zinc-400">{zone.split('/').pop()?.replace('_', ' ') || zone}</div>
                <Clock size={16} className="text-zinc-300 group-hover:text-blue-500 transition-colors" />
              </div>
              <div className="text-4xl font-mono font-black text-zinc-900 dark:text-white mb-2">
                {formatTime(zone)}
              </div>
              <div className="text-xs font-bold text-zinc-500">
                {formatDate(zone)}
              </div>
            </div>
          ))}
        </div>

        <div className="p-8 bg-zinc-100 dark:bg-zinc-800 rounded-[3rem] border-2 border-dashed border-zinc-200 dark:border-zinc-700 text-center">
          <h3 className="font-black text-zinc-900 dark:text-white uppercase tracking-widest text-sm mb-6">Common Timezones</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {timezones.map((t) => (
              <button
                key={t.zone}
                onClick={() => {
                  if (!selectedZones.includes(t.zone)) {
                    setSelectedZones([...selectedZones, t.zone]);
                  }
                }}
                className="px-4 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-full text-xs font-bold text-zinc-600 dark:text-zinc-400 hover:border-blue-500 hover:text-blue-600 transition-all"
              >
                {t.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
}
