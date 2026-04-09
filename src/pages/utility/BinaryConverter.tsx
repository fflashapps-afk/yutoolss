import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { Binary, Copy, Check, Trash2, ArrowRightLeft } from 'lucide-react';

export default function BinaryConverter() {
  const [input, setInput] = React.useState('');
  const [output, setOutput] = React.useState('');
  const [mode, setMode] = React.useState<'textToBinary' | 'binaryToText'>('textToBinary');
  const [copied, setCopied] = React.useState(false);

  const textToBinary = (text: string) => {
    return text.split('').map(char => {
      return char.charCodeAt(0).toString(2).padStart(8, '0');
    }).join(' ');
  };

  const binaryToText = (binary: string) => {
    try {
      return binary.split(' ').map(bin => {
        return String.fromCharCode(parseInt(bin, 2));
      }).join('');
    } catch (e) {
      return 'Invalid binary input';
    }
  };

  const handleConvert = () => {
    if (mode === 'textToBinary') {
      setOutput(textToBinary(input));
    } else {
      setOutput(binaryToText(input));
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleMode = () => {
    setMode(prev => prev === 'textToBinary' ? 'binaryToText' : 'textToBinary');
    setInput(output);
    setOutput(input);
  };

  return (
    <ToolPageLayout
      title="Binary Converter"
      description="Convert text to binary code and binary code to readable text instantly."
      icon={Binary}
      category="utility"
      howToUse={[
        "Select the conversion mode (Text to Binary or Binary to Text).",
        "Enter your input in the text area.",
        "Click 'Convert' to see the result.",
        "Copy the output to your clipboard."
      ]}
    >
      <div className="space-y-6">
        <div className="flex justify-center">
          <button
            onClick={toggleMode}
            className="flex items-center gap-3 px-8 py-3 bg-zinc-100 dark:bg-zinc-800 rounded-2xl font-bold text-zinc-900 dark:text-white hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 transition-all border-2 border-transparent hover:border-red-500/30"
          >
            <span className={mode === 'textToBinary' ? 'text-red-600' : ''}>Text</span>
            <ArrowRightLeft size={20} className="text-zinc-400" />
            <span className={mode === 'binaryToText' ? 'text-red-600' : ''}>Binary</span>
          </button>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider">
              {mode === 'textToBinary' ? 'Input Text' : 'Input Binary'}
            </label>
            <button
              onClick={() => setInput('')}
              className="text-zinc-400 hover:text-red-500 transition-colors"
            >
              <Trash2 size={18} />
            </button>
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={mode === 'textToBinary' ? 'Hello World' : '01001000 01100101 01101100 01101100 01101111'}
            className="w-full h-48 px-6 py-4 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-3xl focus:border-red-500 focus:ring-0 transition-all text-zinc-900 dark:text-white font-mono text-sm resize-none"
          />
        </div>

        <button
          onClick={handleConvert}
          disabled={!input.trim()}
          className="w-full py-4 bg-red-600 hover:bg-red-700 disabled:bg-zinc-400 text-white font-bold rounded-2xl transition-all shadow-lg shadow-red-500/20 active:scale-[0.98]"
        >
          Convert
        </button>

        {output && (
          <div className="space-y-4 pt-6 border-t border-zinc-100 dark:border-zinc-800">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-zinc-900 dark:text-white">Output</h3>
              <button
                onClick={handleCopy}
                className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl text-zinc-600 dark:text-zinc-400 hover:text-red-600 transition-all shadow-sm font-bold text-sm"
              >
                {copied ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
                {copied ? 'Copied!' : 'Copy Result'}
              </button>
            </div>
            <div className="w-full p-6 bg-zinc-50 dark:bg-zinc-800/50 border-2 border-zinc-200 dark:border-zinc-700 rounded-3xl text-zinc-900 dark:text-white font-mono text-sm break-all">
              {output}
            </div>
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
}
