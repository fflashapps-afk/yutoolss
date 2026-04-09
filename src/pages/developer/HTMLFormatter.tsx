import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { Code, Copy, Check, Trash2, FileCode } from 'lucide-react';
import beautify from 'js-beautify';

export default function HTMLFormatter() {
  const [input, setInput] = React.useState('');
  const [output, setOutput] = React.useState('');
  const [copied, setCopied] = React.useState(false);

  const formatHTML = () => {
    try {
      const formatted = beautify.html(input, {
        indent_size: 2,
        indent_char: ' ',
        max_preserve_newlines: 2,
        preserve_newlines: true,
        keep_array_indentation: false,
        break_chained_methods: false,
        indent_scripts: 'normal',
        brace_style: 'collapse',
        space_before_conditional: true,
        unescape_strings: false,
        jslint_happy: false,
        end_with_newline: false,
        wrap_line_length: 0,
        indent_inner_html: false,
        comma_first: false,
        e4x: false,
        indent_empty_lines: false
      });
      setOutput(formatted);
    } catch (error) {
      console.error("Format error:", error);
      setOutput("Error: Could not format HTML. Please check your syntax.");
    }
  };

  const minifyHTML = () => {
    const minified = input
      .replace(/>\s+</g, '><')
      .replace(/\s{2,}/g, ' ')
      .replace(/\n/g, '')
      .trim();
    setOutput(minified);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolPageLayout
      title="HTML Formatter"
      description="Clean, format, and minify your HTML code for better readability and performance."
      icon={Code}
      category="developer"
      howToUse={[
        "Paste your HTML code into the input area.",
        "Click 'Format HTML' to prettify the code.",
        "Click 'Minify HTML' to compress the code.",
        "Copy the result to your clipboard."
      ]}
    >
      <div className="space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider">Input HTML</label>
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
            placeholder="<html><body><h1>Hello World</h1></body></html>"
            className="w-full h-64 px-6 py-4 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-3xl focus:border-red-500 focus:ring-0 transition-all text-zinc-900 dark:text-white font-mono text-sm resize-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={formatHTML}
            disabled={!input.trim()}
            className="py-4 bg-red-600 hover:bg-red-700 disabled:bg-zinc-400 text-white font-bold rounded-2xl transition-all shadow-lg shadow-red-500/20 active:scale-[0.98] flex items-center justify-center gap-2"
          >
            <FileCode size={20} />
            Format HTML
          </button>
          <button
            onClick={minifyHTML}
            disabled={!input.trim()}
            className="py-4 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-bold rounded-2xl transition-all shadow-xl active:scale-[0.98] flex items-center justify-center gap-2"
          >
            <Code size={20} />
            Minify HTML
          </button>
        </div>

        {output && (
          <div className="space-y-4 pt-6 border-t border-zinc-100 dark:border-zinc-800">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-zinc-900 dark:text-white">Result</h3>
              <button
                onClick={handleCopy}
                className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl text-zinc-600 dark:text-zinc-400 hover:text-red-600 transition-all shadow-sm font-bold text-sm"
              >
                {copied ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
                {copied ? 'Copied!' : 'Copy Result'}
              </button>
            </div>
            <textarea
              readOnly
              value={output}
              className="w-full h-96 px-6 py-4 bg-zinc-50 dark:bg-zinc-800/50 border-2 border-zinc-200 dark:border-zinc-700 rounded-3xl text-zinc-900 dark:text-white font-mono text-sm resize-none focus:outline-none"
            />
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
}
