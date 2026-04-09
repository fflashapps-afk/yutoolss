import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { Hash, Copy, Check, Trash2 } from 'lucide-react';

export default function WordCounter() {
  const [text, setText] = React.useState('');
  const [copied, setCopied] = React.useState(false);

  const stats = {
    words: text.trim() ? text.trim().split(/\s+/).length : 0,
    chars: text.length,
    charsNoSpaces: text.replace(/\s/g, '').length,
    lines: text.trim() ? text.split('\n').length : 0,
    readingTime: Math.ceil((text.trim() ? text.trim().split(/\s+/).length : 0) / 200),
    speakingTime: Math.ceil((text.trim() ? text.trim().split(/\s+/).length : 0) / 130),
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolPageLayout
      title="Word Counter"
      description="Count words, characters, sentences, and estimate reading/speaking time for your text."
      icon={Hash}
      category="text"
      howToUse={[
        "Type or paste your text into the editor.",
        "The statistics will update in real-time as you type.",
        "Check the reading and speaking time estimates.",
        "Use the copy button to save your text."
      ]}
    >
      <div className="space-y-8">
        <div className="relative">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Start typing or paste your text here..."
            className="w-full h-80 p-6 bg-zinc-50 dark:bg-zinc-800 border-2 border-zinc-200 dark:border-zinc-700 rounded-2xl focus:border-red-500 focus:ring-0 transition-all text-zinc-900 dark:text-white resize-none text-lg"
          />
          <div className="absolute top-4 right-4 flex gap-2">
            <button
              onClick={() => setText('')}
              className="p-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg text-zinc-500 hover:text-red-600 transition-colors shadow-sm"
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

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <div className="p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl border border-zinc-200 dark:border-zinc-700 text-center">
            <p className="text-xs text-zinc-500 dark:text-zinc-400 uppercase font-bold tracking-wider mb-1">Words</p>
            <p className="text-3xl font-black text-zinc-900 dark:text-white">{stats.words}</p>
          </div>
          <div className="p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl border border-zinc-200 dark:border-zinc-700 text-center">
            <p className="text-xs text-zinc-500 dark:text-zinc-400 uppercase font-bold tracking-wider mb-1">Chars</p>
            <p className="text-3xl font-black text-zinc-900 dark:text-white">{stats.chars}</p>
          </div>
          <div className="p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl border border-zinc-200 dark:border-zinc-700 text-center">
            <p className="text-xs text-zinc-500 dark:text-zinc-400 uppercase font-bold tracking-wider mb-1">No Spaces</p>
            <p className="text-3xl font-black text-zinc-900 dark:text-white">{stats.charsNoSpaces}</p>
          </div>
          <div className="p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl border border-zinc-200 dark:border-zinc-700 text-center">
            <p className="text-xs text-zinc-500 dark:text-zinc-400 uppercase font-bold tracking-wider mb-1">Lines</p>
            <p className="text-3xl font-black text-zinc-900 dark:text-white">{stats.lines}</p>
          </div>
          <div className="p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl border border-zinc-200 dark:border-zinc-700 text-center">
            <p className="text-xs text-zinc-500 dark:text-zinc-400 uppercase font-bold tracking-wider mb-1">Read Time</p>
            <p className="text-3xl font-black text-zinc-900 dark:text-white">{stats.readingTime}m</p>
          </div>
          <div className="p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl border border-zinc-200 dark:border-zinc-700 text-center">
            <p className="text-xs text-zinc-500 dark:text-zinc-400 uppercase font-bold tracking-wider mb-1">Speak Time</p>
            <p className="text-3xl font-black text-zinc-900 dark:text-white">{stats.speakingTime}m</p>
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
}
