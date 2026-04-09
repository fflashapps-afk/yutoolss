import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { FileCode, Copy, Check, Trash2, RefreshCw } from 'lucide-react';
import beautify from 'js-beautify';

export default function XmlFormatter() {
  const [input, setInput] = React.useState('');
  const [output, setOutput] = React.useState('');
  const [copied, setCopied] = React.useState(false);

  const handleFormat = () => {
    if (!input.trim()) return;
    const formatted = beautify.html(input, {
      indent_size: 2,
      indent_char: ' ',
      max_preserve_newlines: 2,
      preserve_newlines: true,
      wrap_line_length: 0,
      unformatted: [],
      end_with_newline: true
    });
    setOutput(formatted);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolPageLayout
      title="XML Formatter"
      description="Prettify and format your XML data for better readability and structure."
      icon={FileCode}
      category="developer"
      howToUse={[
        "Paste your XML code into the input field.",
        "Click 'Format XML' to prettify the code.",
        "The formatted XML will appear in the result area.",
        "Copy the result to your clipboard."
      ]}
    >
      <div className="space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-black uppercase tracking-widest text-zinc-400">Input XML</label>
            <button onClick={() => setInput('')} className="text-zinc-400 hover:text-red-500 transition-colors">
              <Trash2 size={16} />
            </button>
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="<root><user id='1'><name>John</name></user></root>"
            className="w-full h-48 px-4 py-3 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-2xl focus:border-blue-500 focus:ring-0 transition-all font-mono text-sm"
          />
        </div>

        <button
          onClick={handleFormat}
          className="w-full px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl transition-all shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2"
        >
          <RefreshCw size={20} />
          Format XML
        </button>

        {output && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-black uppercase tracking-widest text-zinc-400">Formatted Result</label>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? 'Copied' : 'Copy Result'}
              </button>
            </div>
            <pre className="w-full p-6 bg-zinc-900 text-blue-400 rounded-2xl font-mono text-sm overflow-x-auto border border-zinc-800">
              {output}
            </pre>
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
}
