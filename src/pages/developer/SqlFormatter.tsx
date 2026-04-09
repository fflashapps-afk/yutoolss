import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { Database, Copy, Check, Trash2, RefreshCw } from 'lucide-react';
import { format } from 'sql-formatter';

export default function SqlFormatter() {
  const [input, setInput] = React.useState('');
  const [output, setOutput] = React.useState('');
  const [copied, setCopied] = React.useState(false);
  const [dialect, setDialect] = React.useState('sql');

  const handleFormat = () => {
    try {
      const formatted = format(input, {
        language: dialect as any,
        keywordCase: 'upper',
      });
      setOutput(formatted);
    } catch (error) {
      setOutput('Error: Invalid SQL syntax');
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const dialects = [
    { id: 'sql', name: 'Standard SQL' },
    { id: 'mysql', name: 'MySQL' },
    { id: 'postgresql', name: 'PostgreSQL' },
    { id: 'sqlite', name: 'SQLite' },
    { id: 'mariadb', name: 'MariaDB' },
  ];

  return (
    <ToolPageLayout
      title="SQL Formatter"
      description="Prettify and format your SQL queries for better readability."
      icon={Database}
      category="developer"
      howToUse={[
        "Paste your SQL query into the input field.",
        "Select the SQL dialect (optional).",
        "Click 'Format SQL' to prettify your code.",
        "Copy the formatted result to your clipboard."
      ]}
    >
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-black uppercase tracking-widest text-zinc-400">Input SQL</label>
              <button onClick={() => setInput('')} className="text-zinc-400 hover:text-red-500 transition-colors">
                <Trash2 size={16} />
              </button>
            </div>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="SELECT * FROM users WHERE id = 1;"
              className="w-full h-48 px-4 py-3 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-2xl focus:border-blue-500 focus:ring-0 transition-all font-mono text-sm"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex-1 min-w-[200px]">
            <select
              value={dialect}
              onChange={(e) => setDialect(e.target.value)}
              className="w-full bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-2 text-sm font-bold focus:border-blue-500 focus:ring-0"
            >
              {dialects.map(d => (
                <option key={d.id} value={d.id}>{d.name}</option>
              ))}
            </select>
          </div>
          <button
            onClick={handleFormat}
            className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl transition-all shadow-lg shadow-blue-500/20 flex items-center gap-2"
          >
            <RefreshCw size={18} />
            Format SQL
          </button>
        </div>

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
