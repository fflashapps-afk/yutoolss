import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { Eraser, Copy, Check, Trash2 } from 'lucide-react';

export default function LineBreakRemover() {
  const [input, setInput] = React.useState('');
  const [output, setOutput] = React.useState('');
  const [copied, setCopied] = React.useState(false);

  const removeLineBreaks = () => {
    const cleaned = input.replace(/(\r\n|\n|\r)/gm, " ").replace(/\s+/g, " ").trim();
    setOutput(cleaned);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolPageLayout
      title="Line Break Remover"
      description="Remove unwanted line breaks from your text and turn it into a single paragraph."
      icon={Eraser}
      category="text"
      howToUse={[
        "Paste your text with line breaks into the input area.",
        "Click 'Remove Line Breaks' to process the text.",
        "The result will be a single continuous paragraph.",
        "Copy the cleaned text to your clipboard."
      ]}
    >
      <div className="space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider">Input Text</label>
            <button
              onClick={() => setInput('')}
              className="text-zinc-400 hover:text-red-500 transition-colors"
              title="Clear Input"
            >
              <Trash2 size={18} />
            </button>
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste your text here..."
            className="w-full h-64 px-6 py-4 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-3xl focus:border-red-500 focus:ring-0 transition-all text-zinc-900 dark:text-white resize-none"
          />
        </div>

        <button
          onClick={removeLineBreaks}
          disabled={!input.trim()}
          className="w-full py-4 bg-red-600 hover:bg-red-700 disabled:bg-zinc-400 text-white font-bold rounded-2xl transition-all shadow-lg shadow-red-500/20 active:scale-[0.98]"
        >
          Remove Line Breaks
        </button>

        {output && (
          <div className="space-y-4 pt-6 border-t border-zinc-100 dark:border-zinc-800">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-zinc-900 dark:text-white">Cleaned Text</h3>
              <button
                onClick={handleCopy}
                className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl text-zinc-600 dark:text-zinc-400 hover:text-red-600 transition-all shadow-sm font-bold text-sm"
              >
                {copied ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
                {copied ? 'Copied!' : 'Copy Result'}
              </button>
            </div>
            <div className="w-full p-6 bg-zinc-50 dark:bg-zinc-800/50 border-2 border-zinc-200 dark:border-zinc-700 rounded-3xl text-zinc-900 dark:text-white leading-relaxed">
              {output}
            </div>
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
}
