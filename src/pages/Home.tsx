import React from 'react';
import { tools } from '@/src/data/tools';
import ToolCard from '@/src/components/ToolCard';
import { motion } from 'motion/react';
import { Search, Sparkles, Zap, Shield, MousePointer2, Flame, ArrowRight, Star } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { Link, useSearchParams } from 'react-router-dom';
import { useLanguage } from '@/src/lib/LanguageContext';

export default function Home() {
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = React.useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = React.useState<'all' | string>('all');
  const [streak, setStreak] = React.useState(0);
  const { t } = useLanguage();

  React.useEffect(() => {
    const q = searchParams.get('q');
    if (q) {
      setSearchQuery(q);
      const element = document.getElementById('tools-grid');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [searchParams]);

  React.useEffect(() => {
    const lastVisit = localStorage.getItem('lastVisit');
    const currentStreak = parseInt(localStorage.getItem('streak') || '0');
    const today = new Date().toDateString();

    if (lastVisit !== today) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      
      if (lastVisit === yesterday.toDateString()) {
        const newStreak = currentStreak + 1;
        setStreak(newStreak);
        localStorage.setItem('streak', newStreak.toString());
      } else {
        setStreak(1);
        localStorage.setItem('streak', '1');
      }
      localStorage.setItem('lastVisit', today);
    } else {
      setStreak(currentStreak);
    }
  }, []);

  const dailyTool = React.useMemo(() => {
    const dayOfYear = Math.floor((new Date().getTime() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
    return tools[dayOfYear % tools.length];
  }, []);

  const filteredTools = tools.filter(tool => {
    const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         tool.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || tool.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ['all', ...new Set(tools.map(t => t.category))];

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-grid-zinc-200/50 dark:bg-grid-zinc-800/20 [mask-image:radial-gradient(ellipse_at_center,white,transparent)]" />
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-wrap items-center justify-center gap-4 mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest border border-blue-100 dark:border-blue-900/50">
                <Sparkles size={14} />
                <span>{t.hero.badge}</span>
              </div>
              {streak > 0 && (
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 dark:bg-orange-950/30 text-orange-600 dark:text-orange-400 text-xs font-bold uppercase tracking-widest border border-orange-100 dark:border-orange-900/50">
                  <Flame size={14} className="animate-pulse" />
                  <span>{streak} {t.hero.streak}</span>
                </div>
              )}
              <div className="hidden sm:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest border border-blue-100 dark:border-blue-900/50">
                <Zap size={14} />
                <span>{t.hero.tip}</span>
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight text-zinc-900 dark:text-white mb-6">
              {t.hero.title} <span className="text-blue-600">YUTOOLSS.</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg text-zinc-600 dark:text-zinc-400 mb-10">
              {t.hero.subtitle}
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative group">
              <div className="absolute inset-0 bg-blue-500/20 blur-2xl group-hover:bg-blue-500/30 transition-all rounded-full" />
              <div className="relative flex items-center bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-2xl p-2 shadow-xl focus-within:border-blue-500 transition-all">
                <Search className="ml-4 text-zinc-400" size={24} />
                <input
                  type="text"
                  placeholder={t.hero.searchPlaceholder}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 bg-transparent border-none focus:ring-0 text-lg px-4 py-2 text-zinc-900 dark:text-white"
                />
                <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-1 rounded border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-400 text-xs font-mono mr-2">
                  <span className="text-lg">⌘</span>K
                </kbd>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Daily Tool Section */}
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-[2rem] md:rounded-[3.5rem] bg-zinc-900 dark:bg-white p-6 md:p-16 text-white dark:text-zinc-900 shadow-2xl"
          >
            {/* Background Effects */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute top-0 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-blue-600/20 blur-[80px] md:blur-[120px] -mr-24 md:-mr-48 -mt-24 md:-mt-48 rounded-full animate-pulse" />
              <div className="absolute bottom-0 left-0 w-[200px] md:w-[300px] h-[200px] md:h-[300px] bg-indigo-600/10 blur-[60px] md:blur-[100px] -ml-12 md:-ml-24 -mb-12 md:-mb-24 rounded-full" />
            </div>

            <div className="relative z-10 flex flex-col lg:flex-row items-center gap-8 md:gap-16">
              <div className="flex-1 space-y-6 md:space-y-8 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 bg-white/10 dark:bg-zinc-900/5 backdrop-blur-md rounded-full text-[10px] md:text-sm font-black uppercase tracking-widest">
                  <Star size={14} className="text-amber-400 fill-amber-400 md:w-[18px] md:h-[18px]" />
                  {t.dailyTool.badge}
                </div>
                
                <div className="space-y-2 md:space-y-4">
                  <h2 className="text-3xl md:text-7xl font-black tracking-tight leading-none">
                    {dailyTool.name}
                  </h2>
                  <p className="text-base md:text-xl text-zinc-400 dark:text-zinc-500 max-w-xl mx-auto lg:mx-0">
                    {dailyTool.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                  <Link
                    to={dailyTool.path}
                    className="btn-3d btn-3d-blue px-6 py-3 md:px-10 md:py-5 rounded-xl md:rounded-2xl font-black text-base md:text-xl flex items-center gap-2 md:gap-3 group"
                  >
                    {t.dailyTool.button}
                    <ArrowRight size={20} className="md:w-[24px] md:h-[24px] transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              <motion.div 
                whileHover={{ scale: 1.05, rotate: 2 }}
                className="relative shrink-0 w-full max-w-[200px] md:max-w-[400px] aspect-square"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-[2rem] md:rounded-[3rem] blur-xl md:blur-2xl opacity-20 animate-pulse" />
                <div className="relative h-full w-full bg-white/5 dark:bg-zinc-900/5 backdrop-blur-xl rounded-[2rem] md:rounded-[3rem] border border-white/10 dark:border-zinc-900/10 flex items-center justify-center shadow-2xl">
                  <dailyTool.icon size={80} className="md:w-[160px] md:h-[160px] text-blue-500 drop-shadow-[0_0_20px_rgba(59,130,246,0.3)] md:drop-shadow-[0_0_30px_rgba(59,130,246,0.3)]" />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-12 border-y border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400">
                <Zap size={24} />
              </div>
              <div>
                <h3 className="font-bold text-zinc-900 dark:text-white">{t.features.fast}</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">{t.features.fastDesc}</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400">
                <Shield size={24} />
              </div>
              <div>
                <h3 className="font-bold text-zinc-900 dark:text-white">{t.features.secure}</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">{t.features.secureDesc}</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-purple-50 dark:bg-purple-950/30 text-purple-600 dark:text-purple-400">
                <MousePointer2 size={24} />
              </div>
              <div>
                <h3 className="font-bold text-zinc-900 dark:text-white">{t.features.easy}</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">{t.features.easyDesc}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tools Grid */}
      <section id="tools-grid" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
            <h2 className="text-3xl font-black text-zinc-900 dark:text-white">
              {t.home.popular} <span className="text-blue-600">{t.home.utilities}</span>
            </h2>
            
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    "btn-3d px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-all border",
                    selectedCategory === cat
                      ? "btn-3d-blue border-blue-600 text-white shadow-lg shadow-blue-500/20"
                      : "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-blue-500/50"
                  )}
                >
                  {t.home.categories[cat] || cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredTools.map((tool, index) => (
              <motion.div
                key={tool.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <ToolCard tool={tool} />
              </motion.div>
            ))}
          </div>

          {filteredTools.length === 0 && (
            <div className="text-center py-20">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-zinc-100 dark:bg-zinc-900 text-zinc-400 mb-4">
                <Search size={40} />
              </div>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white">{t.home.noTools}</h3>
              <p className="text-zinc-600 dark:text-zinc-400">{t.home.noToolsDesc}</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
