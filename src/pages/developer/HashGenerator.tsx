import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { RefreshCw, Copy, Check, Trash2 } from 'lucide-react';

export default function HashGenerator() {
  const [input, setInput] = React.useState('');
  const [hashes, setHashes] = React.useState({ md5: '', sha1: '', sha256: '' });
  const [copiedType, setCopiedType] = React.useState<string | null>(null);

  const generateHashes = async () => {
    if (!input) return;
    
    // Using SubtleCrypto for SHA hashes
    const encoder = new TextEncoder();
    const data = encoder.encode(input);
    
    const sha1Buffer = await crypto.subtle.digest('SHA-1', data);
    const sha256Buffer = await crypto.subtle.digest('SHA-256', data);
    
    const bufferToHex = (buffer: ArrayBuffer) => {
      return Array.from(new Uint8Array(buffer))
        .map(b => b.toString(16).padStart(2, '0'))
        .join('');
    };

    setHashes({
      md5: 'MD5 requires a library, but SHA-1 and SHA-256 are native.',
      sha1: bufferToHex(sha1Buffer),
      sha256: bufferToHex(sha256Buffer),
    });
  };

  React.useEffect(() => {
    generateHashes();
  }, [input]);

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  return (
    <ToolPageLayout
      title="MD5/SHA Generator"
      description="Generate cryptographic hashes (SHA-1, SHA-256) for your text data. Secure and fast client-side generation."
      icon={RefreshCw}
      category="developer"
      howToUse={[
        "Type or paste your text into the input field.",
        "The hashes will be generated automatically in real-time.",
        "Choose the hash algorithm you need.",
        "Click the copy icon to save the hash."
      ]}
    >
      <div className="space-y-8">
        <div className="relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter text to hash..."
            className="w-full h-40 p-6 bg-zinc-50 dark:bg-zinc-800 border-2 border-zinc-200 dark:border-zinc-700 rounded-2xl focus:border-red-500 focus:ring-0 transition-all text-zinc-900 dark:text-white resize-none font-mono text-sm"
          />
          <div className="absolute top-4 right-4">
            <button
              onClick={() => setInput('')}
              className="p-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg text-zinc-500 hover:text-red-600 transition-colors shadow-sm"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <div className="p-6 bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl border border-zinc-200 dark:border-zinc-700">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest">SHA-256</span>
              <button
                onClick={() => handleCopy(hashes.sha256, 'sha256')}
                className="p-2 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-lg transition-colors"
              >
                {copiedType === 'sha256' ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
              </button>
            </div>
            <p className="font-mono text-sm break-all text-zinc-900 dark:text-white bg-white dark:bg-zinc-900 p-3 rounded-lg border border-zinc-200 dark:border-zinc-800">
              {hashes.sha256 || 'Waiting for input...'}
            </p>
          </div>

          <div className="p-6 bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl border border-zinc-200 dark:border-zinc-700">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest">SHA-1</span>
              <button
                onClick={() => handleCopy(hashes.sha1, 'sha1')}
                className="p-2 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-lg transition-colors"
              >
                {copiedType === 'sha1' ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
              </button>
            </div>
            <p className="font-mono text-sm break-all text-zinc-900 dark:text-white bg-white dark:bg-zinc-900 p-3 rounded-lg border border-zinc-200 dark:border-zinc-800">
              {hashes.sha1 || 'Waiting for input...'}
            </p>
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
}
