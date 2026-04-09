import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { Search, Check, AlertCircle, Info } from 'lucide-react';

export default function RegexTester() {
  const [regex, setRegex] = React.useState('');
  const [flags, setFlags] = React.useState('g');
  const [testString, setTestString] = React.useState('');
  const [matches, setMatches] = React.useState<RegExpMatchArray[]>([]);
  const [error, setError] = React.useState('');

  React.useEffect(() => {
    if (!regex) {
      setMatches([]);
      setError('');
      return;
    }

    try {
      const re = new RegExp(regex, flags);
      const allMatches = Array.from(testString.matchAll(re));
      setMatches(allMatches);
      setError('');
    } catch (e: any) {
      setError(e.message);
      setMatches([]);
    }
  }, [regex, flags, testString]);

  return (
    <ToolPageLayout
      title="Regex Tester"
      description="Test your regular expressions against strings and see matches in real-time."
      icon={Search}
      category="developer"
      howToUse={[
        "Enter your regular expression pattern.",
        "Select flags like 'g' (global) or 'i' (case-insensitive).",
        "Enter the test string to check for matches.",
        "View the highlighted matches and capture groups."
      ]}
    >
      <div className="space-y-8">
        <div className="grid md:grid-cols-3 gap-4">
          <div className="md:col-span-2 space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-zinc-400">Regex Pattern</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 font-mono">/</span>
              <input
                type="text"
                value={regex}
                onChange={(e) => setRegex(e.target.value)}
                placeholder="[a-z]+"
                className="w-full pl-8 pr-12 py-3 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-xl focus:border-blue-500 focus:ring-0 transition-all font-mono"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 font-mono">/</span>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-zinc-400">Flags</label>
            <input
              type="text"
              value={flags}
              onChange={(e) => setFlags(e.target.value)}
              placeholder="gim"
              className="w-full px-4 py-3 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-xl focus:border-blue-500 focus:ring-0 transition-all font-mono"
            />
          </div>
        </div>

        {error && (
          <div className="flex items-center gap-3 p-4 bg-red-50 dark:bg-red-950/30 border border-red-100 dark:border-red-900/50 rounded-2xl text-red-600 dark:text-red-400 text-sm font-bold">
            <AlertCircle size={20} />
            {error}
          </div>
        )}

        <div className="space-y-2">
          <label className="text-xs font-black uppercase tracking-widest text-zinc-400">Test String</label>
          <textarea
            value={testString}
            onChange={(e) => setTestString(e.target.value)}
            placeholder="Enter text to test here..."
            className="w-full h-48 px-4 py-3 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-2xl focus:border-blue-500 focus:ring-0 transition-all font-mono text-sm"
          />
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-black text-zinc-900 dark:text-white uppercase tracking-widest text-sm">
              Matches ({matches.length})
            </h3>
          </div>
          
          {matches.length > 0 ? (
            <div className="grid gap-3">
              {matches.slice(0, 10).map((match, i) => (
                <div key={i} className="p-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-[10px] font-black rounded-full uppercase">Match {i + 1}</span>
                    <span className="text-[10px] text-zinc-400 font-mono">Index: {match.index}</span>
                  </div>
                  <code className="text-sm font-mono text-zinc-900 dark:text-white">
                    {match[0]}
                  </code>
                  {match.length > 1 && (
                    <div className="mt-2 pl-4 border-l-2 border-zinc-100 dark:border-zinc-800 space-y-1">
                      {Array.from(match).slice(1).map((group, gi) => (
                        <div key={gi} className="text-[10px] text-zinc-500 font-mono">
                          Group {gi + 1}: {group}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              {matches.length > 10 && (
                <div className="text-center text-xs text-zinc-400 py-2">
                  Showing first 10 matches...
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-12 bg-zinc-50 dark:bg-zinc-900/50 rounded-[2rem] border-2 border-dashed border-zinc-200 dark:border-zinc-800">
              <Info className="mx-auto text-zinc-300 mb-2" size={32} />
              <p className="text-zinc-500 text-sm">No matches found</p>
            </div>
          )}
        </div>
      </div>
    </ToolPageLayout>
  );
}
