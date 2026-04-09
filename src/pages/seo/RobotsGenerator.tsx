import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { FileText, Copy, Check, Trash2, Globe } from 'lucide-react';

export default function RobotsGenerator() {
  const [sitemapUrl, setSitemapUrl] = React.useState('');
  const [allowAll, setAllowAll] = React.useState(true);
  const [disallowedPaths, setDisallowedPaths] = React.useState<string[]>(['/admin', '/private']);
  const [newPath, setNewPath] = React.useState('');
  const [copied, setCopied] = React.useState(false);

  const robotsTxt = `User-agent: *
${allowAll ? 'Allow: /' : 'Disallow: /'}
${disallowedPaths.map(path => `Disallow: ${path}`).join('\n')}

${sitemapUrl ? `Sitemap: ${sitemapUrl}` : ''}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(robotsTxt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const addPath = () => {
    if (newPath && !disallowedPaths.includes(newPath)) {
      setDisallowedPaths([...disallowedPaths, newPath]);
      setNewPath('');
    }
  };

  const removePath = (path: string) => {
    setDisallowedPaths(disallowedPaths.filter(p => p !== path));
  };

  return (
    <ToolPageLayout
      title="Robots.txt Generator"
      description="Create a robots.txt file to guide search engine crawlers on which parts of your site to index."
      icon={FileText}
      category="seo"
      howToUse={[
        "Choose whether to allow all crawlers by default.",
        "Add specific paths you want to hide from search engines.",
        "Optionally include your sitemap URL.",
        "Copy the generated text and save it as 'robots.txt' in your site's root directory."
      ]}
    >
      <div className="grid lg:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div className="space-y-4">
            <label className="text-xs font-black uppercase tracking-widest text-zinc-400">General Access</label>
            <div className="flex gap-4">
              <button
                onClick={() => setAllowAll(true)}
                className={`flex-1 py-4 rounded-2xl font-bold border-2 transition-all ${allowAll ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-500/20' : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-500'}`}
              >
                Allow All
              </button>
              <button
                onClick={() => setAllowAll(false)}
                className={`flex-1 py-4 rounded-2xl font-bold border-2 transition-all ${!allowAll ? 'bg-red-600 border-red-600 text-white shadow-lg shadow-red-500/20' : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-500'}`}
              >
                Disallow All
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-xs font-black uppercase tracking-widest text-zinc-400">Disallowed Paths</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={newPath}
                onChange={(e) => setNewPath(e.target.value)}
                placeholder="/private-folder"
                className="flex-1 px-6 py-3 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-xl font-bold focus:border-blue-500 focus:ring-0"
              />
              <button
                onClick={addPath}
                className="px-6 py-3 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-bold rounded-xl hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-all"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {disallowedPaths.map((path, i) => (
                <div key={i} className="flex items-center gap-2 px-3 py-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-lg text-xs font-bold text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700">
                  {path}
                  <button onClick={() => removePath(path)} className="text-zinc-400 hover:text-red-500">
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-zinc-400">Sitemap URL (Optional)</label>
            <input
              type="text"
              value={sitemapUrl}
              onChange={(e) => setSitemapUrl(e.target.value)}
              placeholder="https://example.com/sitemap.xml"
              className="w-full px-6 py-4 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-2xl font-bold focus:border-blue-500 focus:ring-0"
            />
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-xs font-black uppercase tracking-widest text-zinc-400">Generated robots.txt</label>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? 'Copied' : 'Copy Text'}
            </button>
          </div>
          <pre className="w-full h-[400px] p-8 bg-zinc-900 text-emerald-400 rounded-[2.5rem] font-mono text-sm overflow-auto border border-zinc-800 shadow-2xl">
            {robotsTxt}
          </pre>
        </div>
      </div>
    </ToolPageLayout>
  );
}
