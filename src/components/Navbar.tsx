import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Youtube, Menu, X, Search, Moon, Sun, Globe, ArrowRight, Plus, Settings, Database } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useLanguage } from '@/src/lib/LanguageContext';
import { Language } from '@/src/lib/translations';
import { tools } from '@/src/data/tools';

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState('');
  const navigate = useNavigate();
  const { language, setLanguage, t } = useLanguage();
  const [isQuickAccessEnabled, setIsQuickAccessEnabled] = React.useState(() => {
    return typeof window !== 'undefined' && localStorage.getItem('quick-access-enabled') === 'true';
  });

  React.useEffect(() => {
    const handleStorage = () => {
      setIsQuickAccessEnabled(localStorage.getItem('quick-access-enabled') === 'true');
    };
    window.addEventListener('storage', handleStorage);
    // Also check every few seconds as a fallback since same-page storage events don't fire
    const interval = setInterval(handleStorage, 500);
    return () => {
      window.removeEventListener('storage', handleStorage);
      clearInterval(interval);
    };
  }, []);
  const [isDark, setIsDark] = React.useState(() => {
    if (typeof window !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });

  const toggleTheme = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    if (newDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  React.useEffect(() => {
    // Sync with system theme changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      if (!localStorage.getItem('theme')) {
        setIsDark(e.matches);
        if (e.matches) document.documentElement.classList.add('dark');
        else document.documentElement.classList.remove('dark');
      }
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);
  const location = useLocation();

  const navLinks = [
    { name: t.nav.home, path: '/' },
    { name: t.nav.youtube, path: '/youtube' },
    { name: t.nav.text, path: '/text' },
    { name: t.nav.developer, path: '/developer' },
    { name: t.nav.about, path: '/about' },
    { name: t.widgets.title, path: '/mobile-widgets' },
  ];

  const languages: { code: Language; name: string; flag: string }[] = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'uz', name: 'O\'zbek', flag: '🇺🇿' },
    { code: 'ru', name: 'Русский', flag: '🇷🇺' },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/80 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-900 shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] overflow-hidden">
                {/* Glossy Effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent opacity-50" />
                <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-white/10 rotate-45 blur-xl" />
                
                {/* Main Letter Y */}
                <span className="relative z-10 text-2xl font-black text-white tracking-tighter drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">
                  Y
                </span>

                {/* Integrated Icons */}
                <div className="absolute bottom-1.5 right-1.5 flex flex-col gap-0.5 opacity-80">
                  <Settings size={8} className="text-blue-200 animate-[spin_4s_linear_infinite]" />
                  <Database size={8} className="text-blue-200" />
                </div>

                {/* Neon Highlight */}
                <div className="absolute inset-0 border border-white/20 rounded-full" />
                <div className="absolute inset-[1px] border border-blue-400/30 rounded-full" />
              </div>
              <div className="flex flex-col -space-y-1">
                <span className="text-xl font-black tracking-tighter text-zinc-900 dark:text-white bg-clip-text">
                  YU<span className="text-blue-600 dark:text-blue-400">TOOLSS</span>
                </span>
                <span className="text-[8px] font-bold uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-500">
                  Premium Utilities
                </span>
              </div>
            </Link>

            <div className="hidden md:block">
              <div className="flex items-baseline space-x-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={cn(
                      "px-3 py-2 text-sm font-medium transition-colors rounded-md",
                      location.pathname === link.path
                        ? "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-white"
                        : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white"
                    )}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                if (searchQuery.trim()) {
                  navigate(`/?q=${encodeURIComponent(searchQuery.trim())}`);
                  setSearchQuery('');
                }
              }}
              className="hidden sm:flex items-center bg-zinc-100 dark:bg-zinc-900 rounded-full px-3 py-1.5 border border-zinc-200 dark:border-zinc-800 focus-within:border-red-500 transition-all"
            >
              <button type="submit" className="text-zinc-400 hover:text-red-600 transition-colors">
                <Search size={16} />
              </button>
              <input 
                type="text" 
                placeholder={t.hero.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent border-none focus:ring-0 text-sm ml-2 w-32 lg:w-48 text-zinc-900 dark:text-white"
              />
            </form>
            
            <div className="relative group">
              <button className="p-2 text-zinc-600 hover:bg-zinc-100 rounded-full dark:text-zinc-400 dark:hover:bg-zinc-900 flex items-center gap-1">
                <Globe size={20} />
                <span className="text-xs font-bold uppercase">{language}</span>
              </button>
              <div className="absolute right-0 top-full mt-2 w-40 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all p-2 z-[60]">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => setLanguage(lang.code)}
                    className={cn(
                      "w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-xl transition-colors",
                      language === lang.code
                        ? "bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400"
                        : "text-zinc-600 hover:bg-zinc-50 dark:text-zinc-400 dark:hover:bg-zinc-800"
                    )}
                  >
                    <span>{lang.flag}</span>
                    {lang.name}
                  </button>
                ))}
              </div>
            </div>

            <button 
              onClick={toggleTheme}
              className="p-2 text-zinc-600 hover:bg-zinc-100 rounded-full dark:text-zinc-400 dark:hover:bg-zinc-900 transition-colors"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-zinc-600 hover:bg-zinc-100 rounded-full dark:text-zinc-400 dark:hover:bg-zinc-900"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Quick Access Bar */}
      {isQuickAccessEnabled && (
        <div className="bg-zinc-100 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 overflow-x-auto no-scrollbar">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center gap-4 py-2">
            <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400 shrink-0">Quick Access:</span>
            <div className="flex items-center gap-2">
              {(() => {
                const saved = localStorage.getItem('widget-shortcut-ids');
                const shortcutTools = saved 
                  ? JSON.parse(saved).map((id: string) => tools.find(t => t.id === id)).filter(Boolean)
                  : tools.slice(0, 5);
                
                return shortcutTools.slice(0, 5).map((tool: any) => (
                  <Link
                    key={tool.id}
                    to={tool.path}
                    className="px-3 py-1 bg-white dark:bg-zinc-800 rounded-full text-xs font-bold text-zinc-600 dark:text-zinc-400 hover:text-red-600 dark:hover:text-red-400 border border-zinc-200 dark:border-zinc-700 transition-all shrink-0"
                  >
                    {tool.name}
                  </Link>
                ));
              })()}
              <Link to="/mobile-widgets" className="p-1 text-zinc-400 hover:text-red-600 transition-colors">
                <Plus size={14} />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
          <div className="space-y-1 px-2 pb-3 pt-2 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "block px-3 py-2 text-base font-medium rounded-md",
                  location.pathname === link.path
                    ? "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-white"
                    : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white"
                )}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 pb-2 border-t border-zinc-100 dark:border-zinc-800 px-3">
              <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Language</p>
              <div className="grid grid-cols-3 gap-2">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setLanguage(lang.code);
                      setIsOpen(false);
                    }}
                    className={cn(
                      "flex flex-col items-center gap-1 p-2 rounded-xl border transition-all",
                      language === lang.code
                        ? "bg-red-50 border-red-200 text-red-600 dark:bg-red-900/20 dark:border-red-800 dark:text-red-400"
                        : "bg-zinc-50 border-zinc-100 text-zinc-600 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-400"
                    )}
                  >
                    <span className="text-xl">{lang.flag}</span>
                    <span className="text-[10px] font-bold uppercase">{lang.code}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
