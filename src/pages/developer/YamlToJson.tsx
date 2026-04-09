import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { FileCode, Copy, Check, Trash2, ArrowRightLeft, AlertCircle } from 'lucide-react';
import yaml from 'js-yaml';

export default function YamlToJson() {
  const [input, setInput] = React.useState('');
  const [output, setOutput] = React.useState('');
  const [error, setError] = React.useState('');
  const [copied, setCopied] = React.useState(false);

  const convertYamlToJson = () => {
    setError('');
    if (!input.trim()) return;
    try {
      const obj = yaml.load(input);
      setOutput(JSON.stringify(obj, null, 2));
    } catch (e: any) {
      setError(e.message || 'Invalid YAML format');
      setOutput('');
    }
  };

  const convertJsonToYaml = () => {
    setError('');
    if (!input.trim()) return;
    try {
      const obj = JSON.parse(input);
      setOutput(yaml.dump(obj));
    } catch (e: any) {
      setError(e.message || 'Invalid JSON format');
      setOutput('');
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolPageLayout
      title="YAML ↔ JSON Converter"
      description="Convert between YAML and JSON formats instantly."
      icon={FileCode}
      category="developer"
      howToUse={[
        "Paste your YAML or JSON code into the input field.",
        "Click 'YAML to JSON' or 'JSON to YAML' to convert.",
        "The converted code will appear in the output field.",
        "Copy the result to use it in your project."
      ]}
    >
      <div className="space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-black uppercase tracking-widest text-zinc-400">Input Code</label>
            <button onClick={() => setInput('')} className="text-zinc-400 hover:text-red-500 transition-colors">
              <Trash2 size={16} />
            </button>
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="name: YUTOOLSS\nversion: 1.0.0"
            className="w-full h-48 px-4 py-3 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-2xl focus:border-blue-500 focus:ring-0 transition-all font-mono text-sm"
          />
        </div>

        <div className="flex flex-wrap gap-4">
          <button
            onClick={convertYamlToJson}
            className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl transition-all shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2"
          >
            YAML to JSON
          </button>
          <button
            onClick={convertJsonToYaml}
            className="flex-1 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-xl transition-all shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-2"
          >
            JSON to YAML
          </button>
        </div>

        {error && (
          <div className="flex items-center gap-3 p-4 bg-red-50 dark:bg-red-950/30 border border-red-100 dark:border-red-900/50 rounded-2xl text-red-600 dark:text-red-400 text-sm font-bold">
            <AlertCircle size={20} />
            {error}
          </div>
        )}

        {output && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-black uppercase tracking-widest text-zinc-400">Converted Result</label>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? 'Copied' : 'Copy Result'}
              </button>
            </div>
            <pre className="w-full p-6 bg-zinc-900 text-emerald-400 rounded-2xl font-mono text-sm overflow-x-auto border border-zinc-800">
              {output}
            </pre>
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
}
