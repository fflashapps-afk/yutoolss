import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Share2, Star, Info, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/src/lib/utils';
import { useLanguage } from '@/src/lib/LanguageContext';

interface ToolPageLayoutProps {
  title: string;
  description: string;
  icon: any;
  category: string;
  children: React.ReactNode;
  howToUse?: string[];
}

export default function ToolPageLayout({
  title,
  description,
  icon: Icon,
  category,
  children,
  howToUse
}: ToolPageLayoutProps) {
  const [linkCopied, setLinkCopied] = React.useState(false);
  const { t } = useLanguage();

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setLinkCopied(true);
    setTimeout(() => setLinkCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400 mb-8">
          <Link to="/" className="hover:text-red-600 transition-colors">{t.toolPage.home}</Link>
          <span>/</span>
          <Link to={`/${category}`} className="capitalize hover:text-red-600 transition-colors">
            {t.home.categories[category] || category}
          </Link>
          <span>/</span>
          <span className="text-zinc-900 dark:text-white font-medium">{title}</span>
        </nav>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 rounded-2xl bg-red-600 text-white flex items-center justify-center shadow-lg shadow-red-500/20">
              <Icon size={32} />
            </div>
            <div>
              <h1 className="text-3xl font-black text-zinc-900 dark:text-white">{title}</h1>
              <p className="text-zinc-600 dark:text-zinc-400 mt-1">{description}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button 
              onClick={handleShare}
              className="flex items-center gap-2 px-4 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:border-red-500/50 transition-all font-bold text-sm"
            >
              {linkCopied ? <Check size={18} className="text-green-500" /> : <Share2 size={18} />}
              {linkCopied ? t.toolPage.copied : t.toolPage.share}
            </button>
          </div>
        </div>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 shadow-sm mb-12"
        >
          {children}
        </motion.div>

        {/* Info Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-8">
            <section>
              <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-4 flex items-center gap-2">
                <Info className="text-red-600" size={20} />
                {t.toolPage.about}
              </h2>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {description} {t.toolPage.privacyNote}
              </p>
            </section>

            {howToUse && (
              <section>
                <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-4">{t.toolPage.howToUse}</h2>
                <ul className="space-y-3">
                  {howToUse.map((step, i) => (
                    <li key={i} className="flex items-start gap-3 text-zinc-600 dark:text-zinc-400">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-red-100 dark:bg-red-950/30 text-red-600 dark:text-red-400 flex items-center justify-center text-xs font-bold">
                        {i + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-zinc-100 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700">
              <h3 className="font-bold text-zinc-900 dark:text-white mb-2">{t.toolPage.proTip}</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                You can use the keyboard shortcut <kbd className="px-1 py-0.5 rounded border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-900 text-xs">Ctrl+V</kbd> to quickly paste links.
              </p>
            </div>
            
            <div className="p-6 rounded-2xl bg-red-600 text-white shadow-xl shadow-red-500/20">
              <h3 className="font-bold mb-2">{t.toolPage.support}</h3>
              <p className="text-sm text-red-100 mb-4">
                {t.toolPage.supportDesc}
              </p>
              <button 
                onClick={handleShare}
                className="w-full py-2 bg-white text-red-600 rounded-xl font-bold text-sm hover:bg-red-50 transition-colors"
              >
                {t.toolPage.shareApp}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
