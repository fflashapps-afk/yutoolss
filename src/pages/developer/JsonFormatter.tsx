import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { FileJson, Copy, Check, Trash2, AlignLeft, Minimize2, FileCode } from 'lucide-react';
import { motion } from 'motion/react';

export default function JsonFormatter() {
  const [input, setInput] = React.useState('');
  const [error, setError] = React.useState<string | null>(null);
  const [copied, setCopied] = React.useState(false);

  const handleFormat = (type: 'pretty' | 'minify') => {
    try {
      if (!input.trim()) return;
      const parsed = JSON.parse(input);
      const result = type === 'pretty' ? JSON.stringify(parsed, null, 2) : JSON.stringify(parsed);
      setInput(result);
      setError(null);
    } catch (e) {
      setError('Invalid JSON: ' + (e as Error).message);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(input);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolPageLayout
      title="JSON Formatter"
      description="Prettify, minify, and validate your JSON data instantly. Make your JSON readable and error-free."
      icon={FileJson}
      category="developer"
      howToUse={[
        "Paste your JSON data into the editor.",
        "Click 'Format JSON' to make it readable or 'Minify JSON' to compress it.",
        "If there are errors, they will be displayed below the editor.",
        "Copy the formatted JSON to your clipboard."
      ]}
    >
      <div className="space-y-6">
        <div className="relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='Paste your JSON here... e.g. {"name": "John", "age": 30}'
            className={cn(
              "w-full h-96 p-6 bg-zinc-50 dark:bg-zinc-800 border-2 rounded-2xl focus:ring-0 transition-all text-zinc-900 dark:text-white resize-none font-mono text-sm",
              error ? "border-red-500" : "border-zinc-200 dark:border-zinc-700 focus:border-red-500"
            )}
          />
          <div className="absolute top-4 right-4 flex gap-2">
            <button
              onClick={() => setInput('')}
              className="p-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg text-zinc-500 hover:text-red-600 transition-colors shadow-sm"
              title="Clear"
            >
              <Trash2 size={18} />
            </button>
            <button
              onClick={handleCopy}
              className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg text-sm font-bold hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all shadow-sm"
            >
              {copied ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 rounded-xl text-red-600 dark:text-red-400 text-sm font-medium"
          >
            {error}
          </motion.div>
        )}

        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => handleFormat('pretty')}
            className="flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-red-500/20 active:scale-95"
          >
            <AlignLeft size={18} />
            Format JSON
          </button>
          <button
            onClick={() => handleFormat('minify')}
            className="flex items-center gap-2 px-6 py-3 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-900 dark:text-white font-bold rounded-xl transition-all border border-zinc-200 dark:border-zinc-700 active:scale-95"
          >
            <Minimize2 size={18} />
            Minify JSON
          </button>
          <button
            onClick={() => {
              try {
                JSON.parse(input);
                alert('JSON is valid!');
              } catch (e) {
                setError('Invalid JSON: ' + (e as Error).message);
              }
            }}
            className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-900 dark:text-white font-bold rounded-xl transition-all border border-zinc-200 dark:border-zinc-700 active:scale-95"
          >
            <FileCode size={18} />
            Validate JSON
          </button>
        </div>
      </div>
    </ToolPageLayout>
  );
}

import { cn } from '@/src/lib/utils';
