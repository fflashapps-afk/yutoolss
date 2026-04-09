import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { FileText, Search, Info, Copy, Check } from 'lucide-react';

const mimeTypes = [
  { ext: '.html', type: 'text/html', desc: 'HTML Document' },
  { ext: '.css', type: 'text/css', desc: 'Cascading Style Sheets' },
  { ext: '.js', type: 'text/javascript', desc: 'JavaScript' },
  { ext: '.json', type: 'application/json', desc: 'JSON format' },
  { ext: '.xml', type: 'application/xml', desc: 'XML format' },
  { ext: '.png', type: 'image/png', desc: 'Portable Network Graphics' },
  { ext: '.jpg', type: 'image/jpeg', desc: 'JPEG images' },
  { ext: '.gif', type: 'image/gif', desc: 'Graphics Interchange Format' },
  { ext: '.svg', type: 'image/svg+xml', desc: 'Scalable Vector Graphics' },
  { ext: '.webp', type: 'image/webp', desc: 'WebP image' },
  { ext: '.pdf', type: 'application/pdf', desc: 'Adobe Portable Document Format' },
  { ext: '.zip', type: 'application/zip', desc: 'ZIP archive' },
  { ext: '.mp3', type: 'audio/mpeg', desc: 'MP3 audio' },
  { ext: '.mp4', type: 'video/mp4', desc: 'MP4 video' },
  { ext: '.csv', type: 'text/csv', desc: 'Comma-separated values' },
];

export default function MimeTypes() {
  const [search, setSearch] = React.useState('');
  const [copied, setCopied] = React.useState<string | null>(null);

  const filtered = mimeTypes.filter(m => 
    m.ext.toLowerCase().includes(search.toLowerCase()) || 
    m.type.toLowerCase().includes(search.toLowerCase()) ||
    m.desc.toLowerCase().includes(search.toLowerCase())
  );

  const handleCopy = (type: string) => {
    navigator.clipboard.writeText(type);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <ToolPageLayout
      title="MIME Types Reference"
      description="A quick reference for common MIME types and their corresponding file extensions."
      icon={FileText}
      category="developer"
      howToUse={[
        "Search for a file extension or MIME type.",
        "View the standard MIME type string for each format.",
        "Click the copy icon to copy the MIME type to your clipboard.",
        "Use these types in your HTTP headers or HTML attributes."
      ]}
    >
      <div className="space-y-8">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search extension or type (e.g. .json, image)..."
            className="w-full pl-12 pr-6 py-4 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-2xl font-bold focus:border-blue-500 focus:ring-0 transition-all"
          />
        </div>

        <div className="overflow-hidden bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[2rem] shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-zinc-50 dark:bg-zinc-800/50">
                <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-zinc-400">Extension</th>
                <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-zinc-400">MIME Type</th>
                <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-zinc-400 hidden md:table-cell">Description</th>
                <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-zinc-400 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {filtered.map((m) => (
                <tr key={m.ext} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/30 transition-colors">
                  <td className="px-6 py-4 font-mono font-bold text-blue-600 dark:text-blue-400">{m.ext}</td>
                  <td className="px-6 py-4 font-mono text-sm text-zinc-900 dark:text-white">{m.type}</td>
                  <td className="px-6 py-4 text-sm text-zinc-500 dark:text-zinc-400 hidden md:table-cell">{m.desc}</td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => handleCopy(m.type)}
                      className="p-2 text-zinc-400 hover:text-blue-600 transition-colors"
                    >
                      {copied === m.type ? <Check size={18} /> : <Copy size={18} />}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </ToolPageLayout>
  );
}
