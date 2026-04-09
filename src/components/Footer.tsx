import { Link } from 'react-router-dom';
import { Github, Twitter, Mail, Settings, Database } from 'lucide-react';
import { useLanguage } from '@/src/lib/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-900 shadow-lg overflow-hidden">
                <span className="relative z-10 text-sm font-black text-white">Y</span>
                <div className="absolute bottom-0.5 right-0.5 flex flex-col gap-0.5 opacity-50">
                  <Settings size={4} className="text-white" />
                  <Database size={4} className="text-white" />
                </div>
              </div>
              <span className="text-lg font-black tracking-tighter text-zinc-900 dark:text-white">
                YU<span className="text-blue-600">TOOLSS</span>
              </span>
            </Link>
            <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400 max-w-xs">
              {t.footer.desc}
            </p>
            <div className="mt-6 flex gap-4">
              <a href="#" className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300">
                <Github size={20} />
              </a>
              <a href="#" className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300">
                <Mail size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-white uppercase tracking-wider">{t.footer.tools}</h3>
            <ul className="mt-4 space-y-2">
              <li><Link to="/youtube" className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white">{t.nav.youtube} Tools</Link></li>
              <li><Link to="/text" className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white">{t.nav.text} Tools</Link></li>
              <li><Link to="/developer" className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white">{t.nav.developer} Tools</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-white uppercase tracking-wider">{t.footer.company}</h3>
            <ul className="mt-4 space-y-2">
              <li><Link to="/about" className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white">{t.footer.about}</Link></li>
              <li><a href="#" className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white">{t.footer.contact}</a></li>
              <li><a href="#" className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white">{t.footer.support}</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-zinc-200 pt-8 dark:border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            &copy; {new Date().getFullYear()} YUTOOLSS. {t.footer.rights}
          </p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 font-bold">
            {t.footer.created} <span className="text-blue-600">SH.ABDULLOJON</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
