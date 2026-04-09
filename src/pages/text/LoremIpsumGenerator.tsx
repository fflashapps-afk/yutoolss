import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { Layout, Copy, Check, RefreshCw } from 'lucide-react';

const LOREM_TEXT = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.";

export default function LoremIpsumGenerator() {
  const [paragraphs, setParagraphs] = React.useState(3);
  const [generatedText, setGeneratedText] = React.useState('');
  const [copied, setCopied] = React.useState(false);

  const generateLorem = React.useCallback(() => {
    let result = [];
    const sentences = LOREM_TEXT.split('. ');
    
    for (let i = 0; i < paragraphs; i++) {
      let p = [];
      const sentenceCount = Math.floor(Math.random() * 3) + 4; // 4-6 sentences per paragraph
      for (let j = 0; j < sentenceCount; j++) {
        p.push(sentences[Math.floor(Math.random() * sentences.length)]);
      }
      result.push(p.join('. ') + '.');
    }
    setGeneratedText(result.join('\n\n'));
  }, [paragraphs]);

  React.useEffect(() => {
    generateLorem();
  }, [generateLorem]);

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolPageLayout
      title="Lorem Ipsum Generator"
      description="Generate placeholder text for your designs and mockups."
      icon={Layout}
      category="text"
      howToUse={[
        "Select the number of paragraphs you want to generate.",
        "The text will update automatically.",
        "Click 'Generate New' to get a different variation.",
        "Copy the text and use it in your project."
      ]}
    >
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="flex-grow space-y-2">
            <label className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider">Number of Paragraphs</label>
            <input
              type="range"
              min="1"
              max="20"
              value={paragraphs}
              onChange={(e) => setParagraphs(parseInt(e.target.value))}
              className="w-full h-2 bg-zinc-200 dark:bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-red-600"
            />
            <div className="flex justify-between text-xs text-zinc-500 font-bold">
              <span>1</span>
              <span className="text-red-600 text-lg">{paragraphs}</span>
              <span>20</span>
            </div>
          </div>
          <button
            onClick={generateLorem}
            className="px-8 py-4 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-bold rounded-2xl hover:scale-105 transition-all flex items-center gap-2"
          >
            <RefreshCw size={20} />
            Generate New
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-zinc-900 dark:text-white">Generated Text</h3>
            <button
              onClick={handleCopy}
              className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl text-zinc-600 dark:text-zinc-400 hover:text-red-600 transition-all shadow-sm font-bold text-sm"
            >
              {copied ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
              {copied ? 'Copied!' : 'Copy All'}
            </button>
          </div>
          <div className="w-full min-h-[400px] p-8 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-3xl text-zinc-700 dark:text-zinc-300 leading-relaxed whitespace-pre-wrap">
            {generatedText}
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
}
