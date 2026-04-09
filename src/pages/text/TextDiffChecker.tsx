import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { FileText, ArrowRightLeft, Trash2, Info } from 'lucide-react';
import { diffChars, Change } from 'diff';

export default function TextDiffChecker() {
  const [text1, setText1] = React.useState('');
  const [text2, setText2] = React.useState('');
  const [diff, setDiff] = React.useState<Change[]>([]);

  React.useEffect(() => {
    setDiff(diffChars(text1, text2));
  }, [text1, text2]);

  return (
    <ToolPageLayout
      title="Text Diff Checker"
      description="Compare two pieces of text and see the differences highlighted instantly."
      icon={FileText}
      category="text"
      howToUse={[
        "Enter the original text in the first field.",
        "Enter the modified text in the second field.",
        "Differences will be highlighted: red for removals, green for additions.",
        "Use this to compare code, articles, or any text versions."
      ]}
    >
      <div className="space-y-8">
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-black uppercase tracking-widest text-zinc-400">Original Text</label>
              <button onClick={() => setText1('')} className="text-zinc-400 hover:text-red-500 transition-colors">
                <Trash2 size={16} />
              </button>
            </div>
            <textarea
              value={text1}
              onChange={(e) => setText1(e.target.value)}
              placeholder="Paste original text here..."
              className="w-full h-48 px-4 py-3 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-2xl focus:border-blue-500 focus:ring-0 transition-all font-mono text-sm"
            />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-black uppercase tracking-widest text-zinc-400">Modified Text</label>
              <button onClick={() => setText2('')} className="text-zinc-400 hover:text-red-500 transition-colors">
                <Trash2 size={16} />
              </button>
            </div>
            <textarea
              value={text2}
              onChange={(e) => setText2(e.target.value)}
              placeholder="Paste modified text here..."
              className="w-full h-48 px-4 py-3 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-2xl focus:border-blue-500 focus:ring-0 transition-all font-mono text-sm"
            />
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-black text-zinc-900 dark:text-white uppercase tracking-widest text-sm">Difference Result</h3>
          <div className="w-full min-h-[200px] p-8 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-[2.5rem] font-mono text-sm whitespace-pre-wrap break-all shadow-sm">
            {diff.map((part, index) => (
              <span
                key={index}
                className={
                  part.added
                    ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 px-0.5 rounded'
                    : part.removed
                    ? 'bg-red-100 dark:bg-red-950/30 text-red-700 dark:text-red-400 line-through px-0.5 rounded'
                    : 'text-zinc-600 dark:text-zinc-400'
                }
              >
                {part.value}
              </span>
            ))}
            {text1 === '' && text2 === '' && (
              <div className="text-zinc-400 text-center py-12">
                Enter text above to see the comparison
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-emerald-500 rounded-full" />
            <span className="text-xs font-bold text-zinc-500">Added</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-500 rounded-full" />
            <span className="text-xs font-bold text-zinc-500">Removed</span>
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
}
