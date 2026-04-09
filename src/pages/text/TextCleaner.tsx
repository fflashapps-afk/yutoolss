import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { Scissors, Copy, Check, Trash2, Eraser, AlignJustify, Space } from 'lucide-react';

export default function TextCleaner() {
  const [text, setText] = React.useState('');
  const [copied, setCopied] = React.useState(false);

  const handleClean = (type: 'duplicates' | 'spaces' | 'empty' | 'trim') => {
    let result = text;
    switch (type) {
      case 'duplicates':
        result = Array.from(new Set(text.split('\n'))).join('\n');
        break;
      case 'spaces':
        result = text.replace(/\s+/g, ' ');
        break;
      case 'empty':
        result = text.split('\n').filter(line => line.trim() !== '').join('\n');
        break;
      case 'trim':
        result = text.split('\n').map(line => line.trim()).join('\n');
        break;
    }
    setText(result);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolPageLayout
      title="Text Cleaner"
      description="Clean up your text by removing duplicate lines, extra spaces, and empty lines. Perfect for formatting lists and data."
      icon={Scissors}
      category="text"
      howToUse={[
        "Paste your messy text into the editor.",
        "Choose a cleaning option like 'Remove Duplicates' or 'Remove Empty Lines'.",
        "The text will be instantly cleaned and formatted.",
        "Copy the clean text to your clipboard."
      ]}
    >
      <div className="space-y-6">
        <div className="relative">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste your text here..."
            className="w-full h-80 p-6 bg-zinc-50 dark:bg-zinc-800 border-2 border-zinc-200 dark:border-zinc-700 rounded-2xl focus:border-red-500 focus:ring-0 transition-all text-zinc-900 dark:text-white resize-none font-mono text-sm"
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            onClick={() => handleClean('duplicates')}
            className="flex items-center justify-center gap-2 px-4 py-4 bg-zinc-100 dark:bg-zinc-800 hover:bg-red-600 hover:text-white rounded-xl text-sm font-bold transition-all border border-zinc-200 dark:border-zinc-700"
          >
            <Eraser size={18} />
            Remove Duplicates
          </button>
          <button
            onClick={() => handleClean('empty')}
            className="flex items-center justify-center gap-2 px-4 py-4 bg-zinc-100 dark:bg-zinc-800 hover:bg-red-600 hover:text-white rounded-xl text-sm font-bold transition-all border border-zinc-200 dark:border-zinc-700"
          >
            <AlignJustify size={18} />
            Remove Empty Lines
          </button>
          <button
            onClick={() => handleClean('spaces')}
            className="flex items-center justify-center gap-2 px-4 py-4 bg-zinc-100 dark:bg-zinc-800 hover:bg-red-600 hover:text-white rounded-xl text-sm font-bold transition-all border border-zinc-200 dark:border-zinc-700"
          >
            <Space size={18} />
            Remove Extra Spaces
          </button>
          <button
            onClick={() => handleClean('trim')}
            className="flex items-center justify-center gap-2 px-4 py-4 bg-zinc-100 dark:bg-zinc-800 hover:bg-red-600 hover:text-white rounded-xl text-sm font-bold transition-all border border-zinc-200 dark:border-zinc-700"
          >
            <Scissors size={18} />
            Trim Lines
          </button>
        </div>
      </div>
    </ToolPageLayout>
  );
}
