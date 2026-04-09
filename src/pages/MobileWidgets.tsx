import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Layout, Smartphone, MousePointer2, ArrowRight, Check, Plus, Star, Info, Youtube, Type, ImageIcon, Tag, Search, FileText, Instagram, CaseSensitive, Hash, Scissors, FileJson, Link as LinkIcon, Binary, RefreshCw, Code, Palette, Maximize, QrCode, Lock, Calculator, Clock, Languages, Zap, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/src/lib/LanguageContext';
import { tools, Tool } from '@/src/data/tools';
import { cn } from '@/src/lib/utils';

export default function MobileWidgets() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = React.useState<'tutorial' | 'dashboard'>('tutorial');
  const [shortcuts, setShortcuts] = React.useState<Tool[]>(() => {
    const saved = localStorage.getItem('widget-shortcut-ids');
    if (saved) {
      const ids = JSON.parse(saved);
      return ids.map((id: string) => tools.find(t => t.id === id)).filter(Boolean) as Tool[];
    }
    return tools.slice(0, 7);
  });
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [isQuickAccessEnabled, setIsQuickAccessEnabled] = React.useState(() => {
    return localStorage.getItem('quick-access-enabled') === 'true';
  });

  const toggleQuickAccess = () => {
    const newState = !isQuickAccessEnabled;
    setIsQuickAccessEnabled(newState);
    localStorage.setItem('quick-access-enabled', newState.toString());
  };

  const addShortcut = (tool: Tool) => {
    if (shortcuts.find(s => s.id === tool.id)) return;
    const newShortcuts = [...shortcuts, tool];
    setShortcuts(newShortcuts);
    localStorage.setItem('widget-shortcut-ids', JSON.stringify(newShortcuts.map(s => s.id)));
    setIsModalOpen(false);
  };

  const removeShortcut = (id: string) => {
    const newShortcuts = shortcuts.filter(s => s.id !== id);
    setShortcuts(newShortcuts);
    localStorage.setItem('widget-shortcut-ids', JSON.stringify(newShortcuts.map(s => s.id)));
  };

  const steps = [
    { icon: Smartphone, text: t.widgets.step1 },
    { icon: MousePointer2, text: t.widgets.step2 },
    { icon: Plus, text: t.widgets.step3 },
    { icon: Check, text: t.widgets.step4 },
  ];

  const quickTools = tools.slice(0, 8); // Show first 8 tools for the dashboard

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full text-sm font-bold mb-4"
          >
            <Layout size={18} />
            {t.widgets.title}
          </motion.div>
          <h1 className="text-4xl md:text-6xl font-black text-zinc-900 dark:text-white tracking-tight mb-4">
            {t.widgets.title}
          </h1>
          <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            {t.widgets.subtitle}
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1 bg-zinc-200 dark:bg-zinc-800 rounded-2xl">
            <button
              onClick={() => setActiveTab('tutorial')}
              className={cn(
                "px-6 py-3 rounded-xl font-bold transition-all",
                activeTab === 'tutorial'
                  ? "bg-white dark:bg-zinc-700 text-zinc-900 dark:text-white shadow-sm"
                  : "text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
              )}
            >
              Tutorial
            </button>
            <button
              onClick={() => setActiveTab('dashboard')}
              className={cn(
                "px-6 py-3 rounded-xl font-bold transition-all",
                activeTab === 'dashboard'
                  ? "bg-white dark:bg-zinc-700 text-zinc-900 dark:text-white shadow-sm"
                  : "text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
              )}
            >
              Dashboard
            </button>
          </div>
        </div>

        {activeTab === 'tutorial' ? (
          <div className="space-y-12">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-black text-zinc-900 dark:text-white mb-2">
                {t.widgets.tutorialTitle}
              </h2>
              <p className="text-zinc-600 dark:text-zinc-400">
                Follow these simple steps to transform YUTOOLSS into a mobile app.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                {steps.map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="glass-card p-6 rounded-[2rem] flex items-center gap-6 border-2 border-transparent hover:border-blue-500/20 transition-all"
                  >
                    <div className="w-10 h-10 shrink-0 bg-blue-600 text-white rounded-xl flex items-center justify-center font-black shadow-lg shadow-blue-500/20">
                      {index + 1}
                    </div>
                    <p className="text-zinc-700 dark:text-zinc-300 font-bold leading-tight">
                      {step.text}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Mockup Preview */}
              <div className="relative flex justify-center">
                <div className="w-64 h-[500px] bg-zinc-900 rounded-[3rem] border-[8px] border-zinc-800 shadow-2xl relative overflow-hidden">
                  {/* Speaker */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-6 bg-zinc-800 rounded-b-2xl z-20" />
                  
                  {/* Screen Content */}
                  <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/wallpaper/400/800')] bg-cover bg-center">
                    <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px]" />
                    
                    {/* Status Bar */}
                    <div className="h-10 flex items-center justify-between px-6 text-white text-[10px] font-bold">
                      <span>9:41</span>
                      <div className="flex gap-1">
                        <div className="w-3 h-3 bg-white/50 rounded-sm" />
                        <div className="w-3 h-3 bg-white rounded-sm" />
                      </div>
                    </div>

                    {/* App Icons */}
                    <div className="grid grid-cols-4 gap-4 p-6 mt-4">
                      {[1, 2, 3, 4, 5, 6, 7].map((i) => (
                        <div key={i} className="flex flex-col items-center gap-1">
                          <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl" />
                          <div className="w-8 h-1 bg-white/30 rounded-full" />
                        </div>
                      ))}
                      {/* YUTOOLSS Icon */}
                      <motion.div 
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="flex flex-col items-center gap-1"
                      >
                        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/50">
                          <span className="text-xs font-black">Y</span>
                        </div>
                        <div className="w-10 h-1 bg-white rounded-full" />
                      </motion.div>
                    </div>

                    {/* Widget Mockup */}
                    <div className="mx-4 mt-8 p-4 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-4 h-4 bg-blue-600 rounded-sm flex items-center justify-center">
                          <Zap size={8} className="text-white" />
                        </div>
                        <div className="w-16 h-2 bg-white/50 rounded-full" />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="h-8 bg-white/20 rounded-lg" />
                        <div className="h-8 bg-white/20 rounded-lg" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-12 p-8 bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-100 dark:border-blue-900/30 rounded-[3rem] text-center relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-blue-600/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <Info className="mx-auto text-blue-600 mb-4 relative z-10" size={32} />
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2 relative z-10">Pro Tip</h3>
              <p className="text-zinc-600 dark:text-zinc-400 mb-6 relative z-10">
                Once added to your home screen, the app will work in full-screen mode, giving you a native app-like experience without any address bar!
              </p>
              <button 
                onClick={() => {
                  navigator.clipboard.writeText(window.location.origin);
                  alert(t.toolPage.copied);
                }}
                className="relative z-10 inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20"
              >
                <LinkIcon size={18} />
                {t.toolPage.shareApp}
              </button>
            </motion.div>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-black text-zinc-900 dark:text-white mb-2">
                {t.widgets.dashboardTitle}
              </h2>
              <p className="text-zinc-600 dark:text-zinc-400">
                {t.widgets.dashboardDesc}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {shortcuts.map((tool, index) => (
                <motion.div
                  key={tool.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="relative group"
                >
                  <Link
                    to={tool.path}
                    className="flex flex-col items-center justify-center p-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[2rem] hover:border-blue-500/50 transition-all group shadow-sm hover:shadow-xl"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-zinc-50 dark:bg-zinc-800 flex items-center justify-center text-zinc-600 dark:text-zinc-400 group-hover:bg-blue-600 group-hover:text-white transition-all mb-4">
                      <tool.icon size={32} />
                    </div>
                    <span className="text-sm font-bold text-zinc-900 dark:text-white text-center line-clamp-1">
                      {tool.name}
                    </span>
                  </Link>
                  <button
                    onClick={() => removeShortcut(tool.id)}
                    className="absolute -top-2 -right-2 w-8 h-8 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                  >
                    <X size={16} />
                  </button>
                </motion.div>
              ))}
              <button 
                onClick={() => setIsModalOpen(true)}
                className="flex flex-col items-center justify-center p-6 bg-zinc-100 dark:bg-zinc-800 border-2 border-dashed border-zinc-300 dark:border-zinc-700 rounded-[2rem] text-zinc-400 hover:border-blue-500/50 hover:text-blue-500 transition-all"
              >
                <Plus size={32} className="mb-4" />
                <span className="text-sm font-bold">{t.widgets.addShortcut}</span>
              </button>
            </div>

            {/* Tool Selection Modal */}
            <AnimatePresence>
              {isModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setIsModalOpen(false)}
                    className="absolute inset-0 bg-zinc-950/60 backdrop-blur-sm"
                  />
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    className="relative w-full max-w-2xl bg-white dark:bg-zinc-900 rounded-[3rem] shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
                  >
                    <div className="p-8 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
                      <h3 className="text-2xl font-black text-zinc-900 dark:text-white">Select Tool</h3>
                      <button 
                        onClick={() => setIsModalOpen(false)}
                        className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
                      >
                        <X size={24} />
                      </button>
                    </div>
                    <div className="flex-1 overflow-y-auto p-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {tools.filter(t => !shortcuts.find(s => s.id === t.id)).map((tool) => (
                        <button
                          key={tool.id}
                          onClick={() => addShortcut(tool)}
                          className="flex items-center gap-4 p-4 rounded-2xl border border-zinc-100 dark:border-zinc-800 hover:border-blue-500/50 hover:bg-blue-50/50 dark:hover:bg-blue-900/10 transition-all text-left group"
                        >
                          <div className="w-12 h-12 rounded-xl bg-zinc-50 dark:bg-zinc-800 flex items-center justify-center text-zinc-600 dark:text-zinc-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                            <tool.icon size={24} />
                          </div>
                          <div>
                            <div className="font-bold text-zinc-900 dark:text-white">{tool.name}</div>
                            <div className="text-xs text-zinc-500 line-clamp-1">{tool.description}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-[3rem] flex flex-col md:flex-row items-center gap-8 shadow-2xl relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-indigo-600/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="flex-1 space-y-4 text-center md:text-left relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 dark:bg-zinc-900/5 rounded-full text-xs font-bold uppercase tracking-widest">
                  <Star size={14} className="text-amber-400 fill-amber-400" />
                  Featured Widget
                </div>
                <h3 className="text-2xl font-black">Quick Access Bar</h3>
                <p className="text-zinc-400 dark:text-zinc-500">
                  Enable the quick access bar to see your most used tools at the top of every page.
                </p>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                  <button 
                    onClick={toggleQuickAccess}
                    className={cn(
                      "btn-3d px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all",
                      isQuickAccessEnabled ? "btn-3d-blue" : "bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white border-zinc-200 dark:border-zinc-800"
                    )}
                  >
                    {isQuickAccessEnabled ? 'Enabled' : 'Enable Now'}
                    <ArrowRight size={18} />
                  </button>
                  {isQuickAccessEnabled && (
                    <div className="flex items-center gap-1 p-1 bg-white/5 dark:bg-zinc-900/5 rounded-full border border-white/10 dark:border-zinc-900/10">
                      {shortcuts.slice(0, 3).map((s, i) => (
                        <div key={i} className="w-8 h-8 rounded-full bg-white dark:bg-zinc-900 flex items-center justify-center text-zinc-400">
                          <s.icon size={14} />
                        </div>
                      ))}
                      <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-[10px] font-bold">
                        +{shortcuts.length > 3 ? shortcuts.length - 3 : 0}
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div className="relative shrink-0 w-48 h-48 bg-white/5 dark:bg-zinc-900/5 rounded-[2rem] border border-white/10 dark:border-zinc-900/10 flex items-center justify-center group-hover:scale-105 transition-transform duration-500 relative z-10">
                <div className="absolute inset-0 bg-blue-600/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <Layout size={80} className={cn("transition-colors duration-500", isQuickAccessEnabled ? "text-blue-600" : "text-zinc-600 dark:text-zinc-400")} />
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}
