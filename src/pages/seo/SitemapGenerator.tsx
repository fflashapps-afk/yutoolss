import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { FileCode, Copy, Check, Plus, Trash2, Globe } from 'lucide-react';

export default function SitemapGenerator() {
  const [baseUrl, setBaseUrl] = React.useState('https://example.com');
  const [pages, setPages] = React.useState<string[]>(['/', '/about', '/contact', '/services']);
  const [newPage, setNewPage] = React.useState('');
  const [copied, setCopied] = React.useState(false);

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(page => `  <url>
    <loc>${baseUrl}${page.startsWith('/') ? page : `/${page}`}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${page === '/' ? '1.0' : '0.8'}</priority>
  </url>`).join('\n')}
</urlset>`;

  const handleCopy = () => {
    navigator.clipboard.writeText(sitemapXml);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const addPage = () => {
    if (newPage && !pages.includes(newPage)) {
      setPages([...pages, newPage]);
      setNewPage('');
    }
  };

  const removePage = (page: string) => {
    setPages(pages.filter(p => p !== page));
  };

  return (
    <ToolPageLayout
      title="XML Sitemap Generator"
      description="Create an XML sitemap to help search engines discover and index all your website's pages."
      icon={Globe}
      category="seo"
      howToUse={[
        "Enter your website's base URL.",
        "Add all the pages you want to include in the sitemap.",
        "The XML structure will be generated automatically.",
        "Copy the XML and save it as 'sitemap.xml' in your site's root directory."
      ]}
    >
      <div className="grid lg:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-zinc-400">Base URL</label>
            <input
              type="text"
              value={baseUrl}
              onChange={(e) => setBaseUrl(e.target.value)}
              placeholder="https://example.com"
              className="w-full px-6 py-4 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-2xl font-bold focus:border-blue-500 focus:ring-0"
            />
          </div>

          <div className="space-y-4">
            <label className="text-xs font-black uppercase tracking-widest text-zinc-400">Pages to Include</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={newPage}
                onChange={(e) => setNewPage(e.target.value)}
                placeholder="/new-page"
                className="flex-1 px-6 py-3 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-xl font-bold focus:border-blue-500 focus:ring-0"
              />
              <button
                onClick={addPage}
                className="px-6 py-3 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-bold rounded-xl hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-all"
              >
                Add
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {pages.map((page, i) => (
                <div key={i} className="flex items-center justify-between px-4 py-2 bg-zinc-100 dark:bg-zinc-800 rounded-xl text-xs font-bold text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700">
                  <span className="truncate">{page}</span>
                  <button onClick={() => removePage(page)} className="text-zinc-400 hover:text-red-500 ml-2">
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-xs font-black uppercase tracking-widest text-zinc-400">Generated sitemap.xml</label>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? 'Copied' : 'Copy XML'}
            </button>
          </div>
          <pre className="w-full h-[450px] p-8 bg-zinc-900 text-blue-400 rounded-[2.5rem] font-mono text-xs overflow-auto border border-zinc-800 shadow-2xl">
            {sitemapXml}
          </pre>
        </div>
      </div>
    </ToolPageLayout>
  );
}
