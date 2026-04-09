import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { Search, Copy, Check, Eye, Globe } from 'lucide-react';

export default function MetaTagGenerator() {
  const [title, setTitle] = React.useState('');
  const [description, setDescription] = React.useState('');
  const [keywords, setKeywords] = React.useState('');
  const [author, setAuthor] = React.useState('');
  const [copied, setCopied] = React.useState(false);

  const metaTags = `<!-- Primary Meta Tags -->
<title>${title}</title>
<meta name="title" content="${title}">
<meta name="description" content="${description}">
<meta name="keywords" content="${keywords}">
<meta name="author" content="${author}">

<!-- Open Graph / Facebook -->
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">

<!-- Twitter -->
<meta property="twitter:card" content="summary_large_image">
<meta property="twitter:title" content="${title}">
<meta property="twitter:description" content="${description}">`;

  const handleCopy = () => {
    navigator.clipboard.writeText(metaTags);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolPageLayout
      title="Meta Tag Generator"
      description="Generate SEO-friendly meta tags for your website to improve search engine rankings."
      icon={Globe}
      category="seo"
      howToUse={[
        "Enter your website's title and description.",
        "Add relevant keywords separated by commas.",
        "Include the author's name if desired.",
        "Copy the generated HTML tags and paste them into your website's <head> section."
      ]}
    >
      <div className="grid lg:grid-cols-2 gap-12">
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-zinc-400">Site Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. YUTOOLSS - Professional Online Tools"
              className="w-full px-6 py-4 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-2xl font-bold focus:border-blue-500 focus:ring-0"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-zinc-400">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Free online tools for text, image, developer, SEO, and YouTube..."
              className="w-full h-32 px-6 py-4 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-2xl font-bold focus:border-blue-500 focus:ring-0 resize-none"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-zinc-400">Keywords</label>
            <input
              type="text"
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              placeholder="e.g. tools, seo, developer, youtube"
              className="w-full px-6 py-4 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-2xl font-bold focus:border-blue-500 focus:ring-0"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-zinc-400">Author</label>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="e.g. SH.ABDULLOJON"
              className="w-full px-6 py-4 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-2xl font-bold focus:border-blue-500 focus:ring-0"
            />
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-black uppercase tracking-widest text-zinc-400">Generated HTML</label>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? 'Copied' : 'Copy Tags'}
              </button>
            </div>
            <pre className="w-full h-[400px] p-6 bg-zinc-900 text-blue-400 rounded-[2rem] font-mono text-xs overflow-auto border border-zinc-800">
              {metaTags}
            </pre>
          </div>

          <div className="p-6 bg-zinc-100 dark:bg-zinc-900 rounded-3xl">
            <h4 className="text-xs font-black uppercase tracking-widest text-zinc-400 mb-4 flex items-center gap-2">
              <Eye size={14} /> Google Preview
            </h4>
            <div className="space-y-1">
              <div className="text-blue-700 dark:text-blue-400 text-xl hover:underline cursor-pointer truncate">
                {title || 'Your Site Title'}
              </div>
              <div className="text-emerald-700 dark:text-emerald-500 text-sm truncate">
                https://yourwebsite.com
              </div>
              <div className="text-zinc-600 dark:text-zinc-400 text-sm line-clamp-2">
                {description || 'Your site description will appear here in search engine results...'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
}
