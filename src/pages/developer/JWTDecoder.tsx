import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { ShieldCheck, Copy, Check, AlertCircle, Trash2 } from 'lucide-react';

export default function JWTDecoder() {
  const [token, setToken] = React.useState('');
  const [header, setHeader] = React.useState<any>(null);
  const [payload, setPayload] = React.useState<any>(null);
  const [error, setError] = React.useState('');
  const [copiedSection, setCopiedSection] = React.useState<string | null>(null);

  const decodeJWT = (val: string) => {
    setToken(val);
    setError('');
    setHeader(null);
    setPayload(null);

    if (!val.trim()) return;

    try {
      const parts = val.split('.');
      if (parts.length !== 3) {
        throw new Error('Invalid JWT format. A JWT must have 3 parts separated by dots.');
      }

      const decodedHeader = JSON.parse(atob(parts[0].replace(/-/g, '+').replace(/_/g, '/')));
      const decodedPayload = JSON.parse(atob(parts[1].replace(/-/g, '+').replace(/_/g, '/')));

      setHeader(decodedHeader);
      setPayload(decodedPayload);
    } catch (e: any) {
      setError(e.message || 'Failed to decode token. Please ensure it is a valid JWT.');
    }
  };

  const handleCopy = (data: any, section: string) => {
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    setCopiedSection(section);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  return (
    <ToolPageLayout
      title="JWT Decoder"
      description="Decode and inspect JSON Web Tokens (JWT) to see their header and payload content."
      icon={ShieldCheck}
      category="developer"
      howToUse={[
        "Paste your JWT into the input field.",
        "The tool will automatically decode the header and payload.",
        "Review the claims and metadata stored in the token.",
        "Note: This tool only decodes the token, it does not verify the signature."
      ]}
    >
      <div className="space-y-8">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-black uppercase tracking-widest text-zinc-400">Encoded Token</label>
            <button
              onClick={() => decodeJWT('')}
              className="text-zinc-400 hover:text-red-500 transition-colors"
            >
              <Trash2 size={18} />
            </button>
          </div>
          <textarea
            value={token}
            onChange={(e) => decodeJWT(e.target.value)}
            placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
            className="w-full h-32 px-6 py-4 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-3xl focus:border-red-500 focus:ring-0 transition-all text-zinc-900 dark:text-white font-mono text-sm resize-none"
          />
        </div>

        {error && (
          <div className="flex items-center gap-3 p-4 bg-red-50 dark:bg-red-950/30 border border-red-100 dark:border-red-900/50 rounded-2xl text-red-600 dark:text-red-400 text-sm font-bold">
            <AlertCircle size={20} />
            {error}
          </div>
        )}

        {(header || payload) && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-black text-zinc-900 dark:text-white uppercase tracking-widest text-xs">Header</h3>
                <button
                  onClick={() => handleCopy(header, 'header')}
                  className="text-zinc-400 hover:text-red-600 transition-colors"
                >
                  {copiedSection === 'header' ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
                </button>
              </div>
              <pre className="p-6 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl text-xs font-mono text-zinc-600 dark:text-zinc-400 overflow-auto max-h-96">
                {JSON.stringify(header, null, 2)}
              </pre>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-black text-zinc-900 dark:text-white uppercase tracking-widest text-xs">Payload</h3>
                <button
                  onClick={() => handleCopy(payload, 'payload')}
                  className="text-zinc-400 hover:text-red-600 transition-colors"
                >
                  {copiedSection === 'payload' ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
                </button>
              </div>
              <pre className="p-6 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl text-xs font-mono text-zinc-600 dark:text-zinc-400 overflow-auto max-h-96">
                {JSON.stringify(payload, null, 2)}
              </pre>
            </div>
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
}
