import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { FileText, Eye, Code, Copy, Check, Trash2 } from 'lucide-react';
import Markdown from 'react-markdown';

export default function MarkdownPreview() {
  const [input, setInput] = React.useState('# Hello World\n\nThis is a **Markdown** preview.\n\n- List item 1\n- List item 2\n\n```js\nconsole.log("Hello");\n```');
  const [mode, setMode] = React.useState<'edit' | 'preview' | 'split'>('split');
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(input);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolPageLayout
      title="Markdown Preview"
      description="Write and preview your Markdown code in real-time with a live renderer."
      icon={FileText}
      category="developer"
      howToUse={[
        "Type your Markdown code into the editor.",
        "Switch between 'Edit', 'Preview', or 'Split' view modes.",
        "See the rendered HTML output instantly.",
        "Copy your Markdown source code when finished."
      ]}
    >
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="inline-flex p-1 bg-zinc-100 dark:bg-zinc-800 rounded-xl">
            {[
              { id: 'edit', icon: Code, label: 'Edit' },
              { id: 'preview', icon: Eye, label: 'Preview' },
              { id: 'split', icon: null, label: 'Split' },
            ].map((m) => (
              <button
                key={m.id}
                onClick={() => setMode(m.id as any)}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${
                  mode === m.id
                    ? 'bg-white dark:bg-zinc-700 text-blue-600 dark:text-blue-400 shadow-sm'
                    : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'
                }`}
              >
                {m.icon && <m.icon size={14} />}
                {m.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setInput('')} className="p-2 text-zinc-400 hover:text-red-500 transition-colors">
              <Trash2 size={18} />
            </button>
            <button
              onClick={handleCopy}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition-all shadow-lg shadow-blue-500/20"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? 'Copied' : 'Copy MD'}
            </button>
          </div>
        </div>

        <div className={`grid gap-6 ${mode === 'split' ? 'lg:grid-cols-2' : 'grid-cols-1'}`}>
          {(mode === 'edit' || mode === 'split') && (
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-zinc-400 px-2">Editor</label>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="w-full h-[500px] p-6 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-[2rem] focus:border-blue-500 focus:ring-0 transition-all font-mono text-sm resize-none shadow-sm"
              />
            </div>
          )}
          
          {(mode === 'preview' || mode === 'split') && (
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-zinc-400 px-2">Preview</label>
              <div className="w-full h-[500px] p-8 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-[2rem] overflow-auto shadow-sm prose dark:prose-invert prose-blue max-w-none">
                <Markdown>{input}</Markdown>
              </div>
            </div>
          )}
        </div>
      </div>
    </ToolPageLayout>
  );
}
