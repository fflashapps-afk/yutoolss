import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { Clock, Play, Pause, RotateCcw, Bell } from 'lucide-react';

export default function CountdownTimer() {
  const [minutes, setMinutes] = React.useState(5);
  const [seconds, setSeconds] = React.useState(0);
  const [timeLeft, setTimeLeft] = React.useState(300); // in seconds
  const [isRunning, setIsRunning] = React.useState(false);
  const timerRef = React.useRef<any>(null);

  const startTimer = () => {
    if (isRunning || timeLeft <= 0) return;
    setIsRunning(true);
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          setIsRunning(false);
          // Play sound or notification here
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const pauseTimer = () => {
    setIsRunning(false);
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const resetTimer = () => {
    pauseTimer();
    setTimeLeft(minutes * 60 + seconds);
  };

  const handleSetTime = () => {
    pauseTimer();
    setTimeLeft(minutes * 60 + seconds);
  };

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <ToolPageLayout
      title="Countdown Timer"
      description="Set a countdown timer for your tasks, workouts, or cooking."
      icon={Clock}
      category="utility"
      howToUse={[
        "Set the desired minutes and seconds.",
        "Click 'Set Time' to update the countdown.",
        "Click 'Start' to begin the countdown.",
        "The timer will stop automatically when it reaches zero."
      ]}
    >
      <div className="space-y-12">
        <div className="text-center">
          <div className={`text-8xl md:text-[12rem] font-mono font-black tracking-tighter mb-12 transition-colors ${timeLeft === 0 ? 'text-red-600 animate-pulse' : 'text-zinc-900 dark:text-white'}`}>
            {formatTime(timeLeft)}
          </div>

          {!isRunning && timeLeft > 0 && (
            <div className="flex justify-center gap-4 mb-12">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Minutes</label>
                <input
                  type="number"
                  min="0"
                  max="999"
                  value={minutes}
                  onChange={(e) => setMinutes(Math.max(0, parseInt(e.target.value) || 0))}
                  className="w-24 px-4 py-3 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-2xl text-center font-black text-2xl focus:border-blue-500 focus:ring-0"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Seconds</label>
                <input
                  type="number"
                  min="0"
                  max="59"
                  value={seconds}
                  onChange={(e) => setSeconds(Math.min(59, Math.max(0, parseInt(e.target.value) || 0)))}
                  className="w-24 px-4 py-3 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-2xl text-center font-black text-2xl focus:border-blue-500 focus:ring-0"
                />
              </div>
              <div className="flex items-end">
                <button
                  onClick={handleSetTime}
                  className="px-6 py-4 bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white font-bold rounded-2xl hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-all"
                >
                  Set
                </button>
              </div>
            </div>
          )}

          <div className="flex flex-wrap justify-center gap-4">
            {!isRunning ? (
              <button
                onClick={startTimer}
                disabled={timeLeft === 0}
                className="px-10 py-5 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-2xl transition-all shadow-xl shadow-blue-500/20 flex items-center gap-3 text-xl disabled:opacity-50"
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
              onClick={resetTimer}
              className="px-10 py-5 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white border-2 border-zinc-200 dark:border-zinc-700 font-black rounded-2xl transition-all hover:bg-zinc-50 dark:hover:bg-zinc-700 flex items-center gap-3 text-xl"
            >
              <RotateCcw size={24} />
              Reset
            </button>
          </div>
        </div>

        {timeLeft === 0 && (
          <div className="flex items-center justify-center gap-3 p-6 bg-red-50 dark:bg-red-950/30 border-2 border-red-100 dark:border-red-900/50 rounded-[2.5rem] text-red-600 dark:text-red-400 font-black text-xl animate-bounce">
            <Bell size={32} className="animate-ring" />
            TIME'S UP!
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
}
