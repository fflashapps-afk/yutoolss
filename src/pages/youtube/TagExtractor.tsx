import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { Tag, Sparkles, Copy, Check, Loader2, Wand2, Search, AlertCircle } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { motion, AnimatePresence } from 'motion/react';

export default function TagExtractor() {
  const [input, setInput] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [tags, setTags] = React.useState<string[]>([]);
  const [copied, setCopied] = React.useState(false);

  const generateTags = async () => {
    if (!input.trim()) return;
    
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

      const prompt = `Generate 30 high-ranking, relevant YouTube tags and keywords for a video with the following title or description: "${input}". 
      The tags should be optimized for SEO and include a mix of broad and specific terms. 
      Return ONLY the tags as a comma-separated list.`;

      const res = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt
      });
      
      const text = res.text || '';
      
      const parsedTags = text.split(',')
        .map(t => t.trim())
        .filter(t => t.length > 0);
        
      setTags(parsedTags);
    } catch (error) {
      console.error("Error generating tags:", error);
      alert("Failed to generate tags. Please check your API key.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopyAll = () => {
    navigator.clipboard.writeText(tags.join(', '));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolPageLayout
      title="YouTube Tag Generator"
      description="Generate high-ranking SEO tags and keywords for your YouTube videos using AI. Improve your video discoverability."
      icon={Tag}
      category="youtube"
      howToUse={[
        "Enter your video title or a brief description.",
        "Click 'Generate Tags' to get AI-powered keyword suggestions.",
        "Review the generated tags optimized for YouTube SEO.",
        "Click 'Copy All' to use them in your video metadata."
      ]}
    >
      <div className="space-y-8">
        <div className="space-y-2">
          <label className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider">Video Title or Description</label>
          <textarea
            placeholder="e.g. How to grow your YouTube channel in 2024"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full h-32 px-6 py-4 bg-zinc-50 dark:bg-zinc-800 border-2 border-zinc-200 dark:border-zinc-700 rounded-2xl focus:border-red-500 focus:ring-0 transition-all text-zinc-900 dark:text-white resize-none"
          />
        </div>

        <button
          onClick={generateTags}
          disabled={loading || !input.trim()}
          className="w-full py-4 bg-red-600 hover:bg-red-700 disabled:bg-zinc-400 text-white font-bold rounded-2xl transition-all shadow-lg shadow-red-500/20 flex items-center justify-center gap-2 active:scale-[0.98]"
        >
          {loading ? <Loader2 className="animate-spin" /> : <Sparkles size={20} />}
          {loading ? 'Generating...' : 'Generate SEO Tags'}
        </button>

        <AnimatePresence>
          {tags.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6 pt-8 border-t border-zinc-100 dark:border-zinc-800"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                  <Tag className="text-red-600" size={20} />
                  Generated Tags ({tags.length})
                </h3>
                <button
                  onClick={handleCopyAll}
                  className="flex items-center gap-2 px-4 py-2 bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm font-bold hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-all"
                >
                  {copied ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
                  {copied ? 'Copied All!' : 'Copy All'}
                </button>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg text-sm text-zinc-700 dark:text-zinc-300 hover:border-red-500/50 transition-colors cursor-default"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </ToolPageLayout>
  );
}
