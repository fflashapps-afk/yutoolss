import { Link } from 'react-router-dom';
import { cn } from '@/src/lib/utils';
import { Tool } from '@/src/data/tools';
import { motion } from 'motion/react';
import { useLanguage } from '@/src/lib/LanguageContext';

interface ToolCardProps {
  tool: Tool;
}

export default function ToolCard({ tool }: ToolCardProps) {
  const Icon = tool.icon;
  const { t } = useLanguage();
  
  const categoryColors = {
    youtube: 'bg-red-50 text-red-600 dark:bg-red-950/30 dark:text-red-400',
    text: 'bg-blue-50 text-blue-600 dark:bg-blue-950/30 dark:text-blue-400',
    image: 'bg-purple-50 text-purple-600 dark:bg-purple-950/30 dark:text-purple-400',
    developer: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400',
    seo: 'bg-amber-50 text-amber-600 dark:bg-amber-950/30 dark:text-amber-400',
    utility: 'bg-zinc-50 text-zinc-600 dark:bg-zinc-950/30 dark:text-zinc-400',
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <Link
        to={tool.path}
        className="group relative flex flex-col h-full p-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl hover:border-red-500/50 dark:hover:border-red-500/50 transition-all shadow-sm hover:shadow-xl hover:shadow-red-500/5"
      >
        <div className={cn(
          "w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110",
          categoryColors[tool.category as keyof typeof categoryColors]
        )}>
          <Icon size={24} />
        </div>
        
        <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2 group-hover:text-red-600 transition-colors">
          {tool.name}
        </h3>
        
        <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2">
          {tool.description}
        </p>

        <div className="mt-auto pt-4 flex items-center text-xs font-medium text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
          <span className="px-2 py-1 rounded-md bg-zinc-100 dark:bg-zinc-800">
            {t.home.categories[tool.category] || tool.category}
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
