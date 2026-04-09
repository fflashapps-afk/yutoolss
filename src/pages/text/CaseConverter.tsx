import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { CaseSensitive, Copy, Check, Trash2, RefreshCw } from 'lucide-react';
import { motion } from 'motion/react';

export default function CaseConverter() {
  const [text, setText] = React.useState('');
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const convertCase = (type: 'upper' | 'lower' | 'title' | 'sentence' | 'camel' | 'pascal' | 'snake' | 'kebab') => {
    let result = text;
    switch (type) {
      case 'upper':
        result = text.toUpperCase();
        break;
      case 'lower':
        result = text.toLowerCase();
        break;
      case 'sentence':
        result = text.toLowerCase().replace(/(^\s*\w|[\.\!\?]\s*\w)/g, c => c.toUpperCase());
        break;
      case 'title':
        result = text.toLowerCase().split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
        break;
      case 'camel':
        result = text.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (m, chr) => chr.toUpperCase());
        break;
      case 'pascal':
        result = text.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (m, chr) => chr.toUpperCase());
        result = result.charAt(0).toUpperCase() + result.slice(1);
        break;
      case 'snake':
        result = text.toLowerCase().replace(/\s+/g, '_').replace(/[^a-z0-9_]/g, '');
        break;
      case 'kebab':
        result = text.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
        break;
    }
    setText(result);
  };

  return (
    <ToolPageLayout
      title="Case Converter"
      description="Easily convert your text between different letter cases: UPPERCASE, lowercase, Title Case, and more."
      icon={CaseSensitive}
      category="text"
      howToUse={[
        "Type or paste your text into the input area.",
        "Click on the desired conversion button.",
        "Your text will be instantly updated.",
        "Click 'Copy' to save the result to your clipboard."
      ]}
    >
      <div className="space-y-6">
        <div className="relative">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type or paste your text here..."
            className="w-full h-64 p-6 bg-zinc-50 dark:bg-zinc-800 border-2 border-zinc-200 dark:border-zinc-700 rounded-2xl focus:border-red-500 focus:ring-0 transition-all text-zinc-900 dark:text-white resize-none font-mono text-sm"
          />
          <div className="absolute top-4 right-4 flex gap-2">
            <button
              onClick={() => setText('')}
              className="p-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg text-zinc-500 hover:text-red-600 transition-colors shadow-sm"
              title="Clear text"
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

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <button
            onClick={() => convertCase('upper')}
            className="px-4 py-3 bg-zinc-100 dark:bg-zinc-800 hover:bg-red-600 hover:text-white rounded-xl text-sm font-bold transition-all border border-zinc-200 dark:border-zinc-700"
          >
            UPPERCASE
          </button>
          <button
            onClick={() => convertCase('lower')}
            className="px-4 py-3 bg-zinc-100 dark:bg-zinc-800 hover:bg-red-600 hover:text-white rounded-xl text-sm font-bold transition-all border border-zinc-200 dark:border-zinc-700"
          >
            lowercase
          </button>
          <button
            onClick={() => convertCase('sentence')}
            className="px-4 py-3 bg-zinc-100 dark:bg-zinc-800 hover:bg-red-600 hover:text-white rounded-xl text-sm font-bold transition-all border border-zinc-200 dark:border-zinc-700"
          >
            Sentence case
          </button>
          <button
            onClick={() => convertCase('title')}
            className="px-4 py-3 bg-zinc-100 dark:bg-zinc-800 hover:bg-red-600 hover:text-white rounded-xl text-sm font-bold transition-all border border-zinc-200 dark:border-zinc-700"
          >
            Title Case
          </button>
          <button
            onClick={() => convertCase('camel')}
            className="px-4 py-3 bg-zinc-100 dark:bg-zinc-800 hover:bg-red-600 hover:text-white rounded-xl text-sm font-bold transition-all border border-zinc-200 dark:border-zinc-700"
          >
            camelCase
          </button>
          <button
            onClick={() => convertCase('pascal')}
            className="px-4 py-3 bg-zinc-100 dark:bg-zinc-800 hover:bg-red-600 hover:text-white rounded-xl text-sm font-bold transition-all border border-zinc-200 dark:border-zinc-700"
          >
            PascalCase
          </button>
          <button
            onClick={() => convertCase('snake')}
            className="px-4 py-3 bg-zinc-100 dark:bg-zinc-800 hover:bg-red-600 hover:text-white rounded-xl text-sm font-bold transition-all border border-zinc-200 dark:border-zinc-700"
          >
            snake_case
          </button>
          <button
            onClick={() => convertCase('kebab')}
            className="px-4 py-3 bg-zinc-100 dark:bg-zinc-800 hover:bg-red-600 hover:text-white rounded-xl text-sm font-bold transition-all border border-zinc-200 dark:border-zinc-700"
          >
            kebab-case
          </button>
        </div>

        <div className="pt-6 border-t border-zinc-100 dark:border-zinc-800">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 uppercase font-bold tracking-wider mb-1">Words</p>
              <p className="text-2xl font-black text-zinc-900 dark:text-white">{text.trim() ? text.trim().split(/\s+/).length : 0}</p>
            </div>
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 uppercase font-bold tracking-wider mb-1">Characters</p>
              <p className="text-2xl font-black text-zinc-900 dark:text-white">{text.length}</p>
            </div>
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 uppercase font-bold tracking-wider mb-1">Sentences</p>
              <p className="text-2xl font-black text-zinc-900 dark:text-white">{text.trim() ? text.split(/[.!?]+/).filter(Boolean).length : 0}</p>
            </div>
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 uppercase font-bold tracking-wider mb-1">Lines</p>
              <p className="text-2xl font-black text-zinc-900 dark:text-white">{text.trim() ? text.split('\n').length : 0}</p>
            </div>
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
}
