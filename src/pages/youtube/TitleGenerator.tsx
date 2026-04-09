import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { Type, Sparkles, Copy, Check, Loader2, Wand2, AlertCircle } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { motion, AnimatePresence } from 'motion/react';

export default function TitleGenerator() {
  const [topic, setTopic] = React.useState('');
  const [keywords, setKeywords] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [titles, setTitles] = React.useState<string[]>([]);
  const [copiedIndex, setCopiedIndex] = React.useState<number | null>(null);

  const generateTitles = async () => {
    if (!topic.trim()) return;
    
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

      const prompt = `Generate 10 viral, high-CTR YouTube video titles for the following topic: "${topic}". 
      Keywords to include: ${keywords}. 
      The titles should be catchy, use power words, and be optimized for search. 
      Return ONLY the titles as a numbered list.`;

      const res = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt
      });
      
      const text = res.text || '';
      
      const parsedTitles = text.split('\n')
        .map(t => t.replace(/^\d+\.\s*/, '').trim())
        .filter(t => t.length > 0)
        .slice(0, 10);
        
      setTitles(parsedTitles);
    } catch (error) {
      console.error("Error generating titles:", error);
      alert("Failed to generate titles. Please check your API key.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <ToolPageLayout
      title="YouTube Title Generator"
      description="Generate viral, high-CTR YouTube video titles using AI. Boost your views with catchy titles."
      icon={Type}
      category="youtube"
      howToUse={[
        "Enter your video topic or main idea.",
        "Add any specific keywords you want to include (optional).",
        "Click 'Generate Titles' to get AI-powered suggestions.",
        "Copy your favorite title and use it for your video!"
      ]}
    >
      <div className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider">Video Topic</label>
            <input
              type="text"
              placeholder="e.g. How to bake a chocolate cake"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full px-6 py-4 bg-zinc-50 dark:bg-zinc-800 border-2 border-zinc-200 dark:border-zinc-700 rounded-2xl focus:border-red-500 focus:ring-0 transition-all text-zinc-900 dark:text-white"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider">Keywords (Optional)</label>
            <input
              type="text"
              placeholder="e.g. easy, fast, professional"
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              className="w-full px-6 py-4 bg-zinc-50 dark:bg-zinc-800 border-2 border-zinc-200 dark:border-zinc-700 rounded-2xl focus:border-red-500 focus:ring-0 transition-all text-zinc-900 dark:text-white"
            />
          </div>
        </div>

        <button
          onClick={generateTitles}
          disabled={loading || !topic.trim()}
          className="w-full py-4 bg-red-600 hover:bg-red-700 disabled:bg-zinc-400 text-white font-bold rounded-2xl transition-all shadow-lg shadow-red-500/20 flex items-center justify-center gap-2 active:scale-[0.98]"
        >
          {loading ? <Loader2 className="animate-spin" /> : <Wand2 size={20} />}
          {loading ? 'Generating...' : 'Generate Titles'}
        </button>

        <AnimatePresence>
          {titles.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4 pt-8 border-t border-zinc-100 dark:border-zinc-800"
            >
              <h3 className="font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                <Sparkles className="text-amber-500" size={20} />
                AI Generated Titles
              </h3>
              <div className="grid grid-cols-1 gap-3">
                {titles.map((title, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl border border-zinc-200 dark:border-zinc-700 group hover:border-red-500/30 transition-all"
                  >
                    <p className="text-zinc-900 dark:text-white font-medium pr-4">{title}</p>
                    <button
                      onClick={() => handleCopy(title, i)}
                      className="flex-shrink-0 p-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg text-zinc-500 hover:text-red-600 transition-all shadow-sm"
                    >
                      {copiedIndex === i ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </ToolPageLayout>
  );
}
