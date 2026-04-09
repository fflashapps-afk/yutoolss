import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { tools } from '@/src/data/tools';
import ToolCard from '@/src/components/ToolCard';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';

export default function CategoryPage() {
  const { category } = useParams<{ category: string }>();
  
  const filteredTools = tools.filter(t => t.category === category);

  if (filteredTools.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold mb-4">Category not found</h2>
        <Link to="/" className="text-red-600 hover:underline">Go back home</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-red-600 transition-colors mb-6">
            <ArrowLeft size={16} />
            Back to Home
          </Link>
          <h1 className="text-4xl font-black text-zinc-900 dark:text-white capitalize">
            {category} <span className="text-red-600">Tools</span>
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400 mt-2">
            Browse our collection of free online tools for {category}.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredTools.map((tool, index) => (
            <motion.div
              key={tool.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <ToolCard tool={tool} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
