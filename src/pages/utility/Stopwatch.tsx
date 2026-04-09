import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { Clock, Play, Pause, RotateCcw, Flag, Trash2 } from 'lucide-react';

export default function Stopwatch() {
  const [time, setTime] = React.useState(0);
  const [isRunning, setIsRunning] = React.useState(false);
  const [laps, setLaps] = React.useState<number[]>([]);
  const timerRef = React.useRef<any>(null);

  const startTimer = () => {
    if (isRunning) return;
    setIsRunning(true);
    timerRef.current = setInterval(() => {
      setTime(prev => prev + 10);
    }, 10);
  };

  const pauseTimer = () => {
    setIsRunning(false);
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const resetTimer = () => {
    pauseTimer();
    setTime(0);
    setLaps([]);
  };

  const addLap = () => {
    setLaps(prev => [time, ...prev]);
  };

  const formatTime = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const centiseconds = Math.floor((ms % 1000) / 10);
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${centiseconds.toString().padStart(2, '0')}`;
  };

  return (
    <ToolPageLayout
      title="Stopwatch"
      description="A precise stopwatch with lap timing functionality."
      icon={Clock}
      category="utility"
      howToUse={[
        "Click 'Start' to begin timing.",
        "Click 'Lap' to record the current time without stopping.",
        "Click 'Pause' to temporarily stop the timer.",
        "Click 'Reset' to clear the time and laps."
      ]}
    >
      <div className="space-y-12">
        <div className="text-center">
          <div className="text-7xl md:text-9xl font-mono font-black text-zinc-900 dark:text-white tracking-tighter mb-12">
            {formatTime(time)}
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {!isRunning ? (
              <button
                onClick={startTimer}
                className="px-10 py-5 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-2xl transition-all shadow-xl shadow-blue-500/20 flex items-center gap-3 text-xl"
              >
                <Play size={24} fill="currentColor" />
                Start
              </button>
            ) : (
              <button
                onClick={pauseTimer}
                className="px-10 py-5 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-black rounded-2xl transition-all shadow-xl flex items-center gap-3 text-xl"
              >
                <Pause size={24} fill="currentColor" />
                Pause
              </button>
            )}
            
            <button
              onClick={addLap}
              disabled={!isRunning && time === 0}
              className="px-10 py-5 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white border-2 border-zinc-200 dark:border-zinc-700 font-black rounded-2xl transition-all hover:bg-zinc-50 dark:hover:bg-zinc-700 disabled:opacity-50 flex items-center gap-3 text-xl"
            >
              <Flag size={24} />
              Lap
            </button>

            <button
              onClick={resetTimer}
              className="px-10 py-5 bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 border-2 border-red-100 dark:border-red-900/50 font-black rounded-2xl transition-all hover:bg-red-100 dark:hover:bg-red-900/50 flex items-center gap-3 text-xl"
            >
              <RotateCcw size={24} />
              Reset
            </button>
          </div>
        </div>

        {laps.length > 0 && (
          <div className="max-w-md mx-auto space-y-4">
            <div className="flex items-center justify-between px-4">
              <h3 className="font-black text-zinc-900 dark:text-white uppercase tracking-widest text-sm">Laps</h3>
              <span className="text-xs text-zinc-400 font-bold">{laps.length} recorded</span>
            </div>
            <div className="space-y-2 max-h-64 overflow-y-auto pr-2 no-scrollbar">
              {laps.map((lap, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl">
                  <span className="text-zinc-400 font-bold">Lap {laps.length - i}</span>
                  <span className="font-mono font-bold text-zinc-900 dark:text-white">{formatTime(lap)}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
}
