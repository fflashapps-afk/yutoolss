import React from 'react';
import { motion } from 'motion/react';
import { User, Shield, Zap, Heart, Github, Globe, Mail, Instagram } from 'lucide-react';
import { useLanguage } from '@/src/lib/LanguageContext';

export default function About() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4 mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-black text-zinc-900 dark:text-white tracking-tight">
            {t.about.title} <span className="text-red-600">YUTOOLSS</span>
          </h1>
          <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            {t.about.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-8 rounded-[3rem] space-y-4"
          >
            <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-2xl flex items-center justify-center text-red-600">
              <Zap size={24} />
            </div>
            <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">{t.about.mission}</h3>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {t.about.missionDesc}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card p-8 rounded-[3rem] space-y-4"
          >
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center text-blue-600">
              <Shield size={24} />
            </div>
            <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">{t.about.privacy}</h3>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {t.about.privacyDesc}
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="relative glass-card p-12 rounded-[4rem] overflow-hidden text-center"
        >
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-red-600 via-purple-600 to-blue-600" />
          
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center text-zinc-400 border-4 border-white dark:border-zinc-700 shadow-2xl mb-6">
              <User size={64} />
            </div>
            <h2 className="text-3xl font-black text-zinc-900 dark:text-white mb-2">SH.ABDULLOJON</h2>
            <p className="text-red-600 font-bold uppercase tracking-widest text-sm">{t.about.creator}</p>
          </div>

          <p className="text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto mb-10 leading-relaxed">
            {t.about.creatorDesc}
          </p>

          <div className="flex justify-center gap-4">
            <a href="#" className="btn-3d btn-3d-zinc p-4 rounded-2xl">
              <Github size={24} />
            </a>
            <a href="#" className="btn-3d btn-3d-zinc p-4 rounded-2xl">
              <Instagram size={24} />
            </a>
            <a href="#" className="btn-3d btn-3d-zinc p-4 rounded-2xl">
              <Globe size={24} />
            </a>
            <a href="#" className="btn-3d btn-3d-zinc p-4 rounded-2xl">
              <Mail size={24} />
            </a>
          </div>
        </motion.div>

        <div className="mt-20 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-white dark:bg-zinc-900 rounded-full border border-zinc-200 dark:border-zinc-800 shadow-sm">
            <Heart className="text-red-600 fill-red-600" size={16} />
            <span className="text-sm font-bold text-zinc-600 dark:text-zinc-400">
              {t.about.builtWith}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
