import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { Binary, Copy, Check, Trash2, ArrowLeftRight } from 'lucide-react';

export default function Base64Converter() {
  const [input, setInput] = React.useState('');
  const [copied, setCopied] = React.useState(false);

  const handleProcess = (type: 'encode' | 'decode') => {
    try {
      const result = type === 'encode' ? btoa(input) : atob(input);
      setInput(result);
    } catch (e) {
      alert('Error: Invalid input for ' + type + '. ' + (e as Error).message);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(input);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolPageLayout
      title="Base64 Converter"
      description="Convert text to Base64 format and vice versa. Useful for data encoding and transmission."
      icon={Binary}
      category="developer"
      howToUse={[
        "Paste your text or Base64 string into the input field.",
        "Click 'Encode' to convert normal text to Base64.",
        "Click 'Decode' to convert Base64 back to normal text.",
        "Copy the result to your clipboard."
      ]}
    >
      <div className="space-y-6">
        <div className="relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste your text here..."
            className="w-full h-64 p-6 bg-zinc-50 dark:bg-zinc-800 border-2 border-zinc-200 dark:border-zinc-700 rounded-2xl focus:border-red-500 focus:ring-0 transition-all text-zinc-900 dark:text-white resize-none font-mono text-sm"
          />
          <div className="absolute top-4 right-4 flex gap-2">
            <button
              onClick={() => setInput('')}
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

        <div className="flex gap-4">
          <button
            onClick={() => handleProcess('encode')}
            className="flex-1 py-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-2xl transition-all shadow-lg shadow-red-500/20 flex items-center justify-center gap-2 active:scale-95"
          >
            <ArrowLeftRight size={20} />
            Encode to Base64
          </button>
          <button
            onClick={() => handleProcess('decode')}
            className="flex-1 py-4 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-900 dark:text-white font-bold rounded-2xl transition-all border border-zinc-200 dark:border-zinc-700 active:scale-95"
          >
            <ArrowLeftRight size={20} />
            Decode from Base64
          </button>
        </div>
      </div>
    </ToolPageLayout>
  );
}
