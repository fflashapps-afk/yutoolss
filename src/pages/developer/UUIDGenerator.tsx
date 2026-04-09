import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { Zap, Copy, Check, RefreshCw } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

export default function UUIDGenerator() {
  const [uuids, setUuids] = React.useState<string[]>([]);
  const [count, setCount] = React.useState(5);
  const [copiedIndex, setCopiedIndex] = React.useState<number | null>(null);

  const generateUUIDs = () => {
    const newUuids = Array.from({ length: count }, () => uuidv4());
    setUuids(newUuids);
  };

  React.useEffect(() => {
    generateUUIDs();
  }, []);

  const handleCopy = (uuid: string, index: number) => {
    navigator.clipboard.writeText(uuid);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const copyAll = () => {
    navigator.clipboard.writeText(uuids.join('\n'));
  };

  return (
    <ToolPageLayout
      title="UUID Generator"
      description="Generate random Version 4 UUIDs (Universally Unique Identifiers) for your applications."
      icon={Zap}
      category="developer"
      howToUse={[
        "Select the number of UUIDs you want to generate.",
        "Click 'Generate New' to create a new set of IDs.",
        "Click the copy icon next to any ID to copy it.",
        "Use 'Copy All' to copy the entire list."
      ]}
    >
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row items-center gap-4 bg-white dark:bg-zinc-900 p-6 rounded-3xl border-2 border-zinc-100 dark:border-zinc-800 shadow-sm">
          <div className="flex-1 space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-zinc-400">Number of UUIDs</label>
            <input
              type="number"
              min="1"
              max="100"
              value={count}
              onChange={(e) => setCount(Math.min(100, Math.max(1, parseInt(e.target.value) || 1)))}
              className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-xl focus:ring-2 focus:ring-red-500 font-bold"
            />
          </div>
          <button
            onClick={generateUUIDs}
            className="w-full md:w-auto px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-black rounded-2xl transition-all shadow-lg shadow-red-500/20 flex items-center justify-center gap-2 active:scale-95"
          >
            <RefreshCw size={20} />
            Generate New
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between px-2">
            <h3 className="font-black text-zinc-900 dark:text-white uppercase tracking-widest text-sm">Generated IDs</h3>
            <button
              onClick={copyAll}
              className="text-xs font-bold text-red-600 hover:text-red-700 transition-colors"
            >
              Copy All
            </button>
          </div>
          <div className="grid gap-3">
            {uuids.map((uuid, index) => (
              <div
                key={index}
                className="group flex items-center justify-between p-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl hover:border-red-500 transition-all shadow-sm"
              >
                <code className="text-sm md:text-base font-mono text-zinc-600 dark:text-zinc-400 break-all">
                  {uuid}
                </code>
                <button
                  onClick={() => handleCopy(uuid, index)}
                  className="ml-4 p-2 text-zinc-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg transition-all"
                >
                  {copiedIndex === index ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
}
