import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { FileText, Sparkles, Copy, Check, Loader2, Wand2, AlertCircle } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { motion, AnimatePresence } from 'motion/react';

export default function YouTubeDescriptionGenerator() {
  const [title, setTitle] = React.useState('');
  const [keywords, setKeywords] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [description, setDescription] = React.useState('');
  const [copied, setCopied] = React.useState(false);

  const generateDescription = async () => {
    if (!title.trim()) return;
    
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

      const prompt = `Generate a professional, SEO-optimized YouTube video description for a video titled: "${title}". 
      Keywords to include: ${keywords}. 
      The description should include:
      1. A catchy intro (first 2 lines are crucial for SEO).
      2. A detailed summary of the video.
      3. Timestamps placeholder [00:00] Intro, etc.
      4. Call to action (Subscribe, Like).
      5. Social media links placeholder.
      6. Relevant hashtags.
      Return ONLY the description text.`;

      const res = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt
      });
      
      setDescription(res.text || '');
    } catch (error) {
      console.error("Error generating description:", error);
      alert("Failed to generate description. Please check your API key.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(description);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolPageLayout
      title="YouTube Description Generator"
      description="Create professional, SEO-optimized video descriptions with AI. Boost your video ranking."
      icon={FileText}
      category="youtube"
      howToUse={[
        "Enter your video title.",
        "Add any specific keywords or topics covered in the video.",
        "Click 'Generate Description' to get an AI-powered draft.",
        "Copy and customize the description for your video!"
      ]}
    >
      <div className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider">Video Title</label>
            <input
              type="text"
              placeholder="e.g. 10 Tips for Better Photography"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-6 py-4 bg-zinc-50 dark:bg-zinc-800 border-2 border-zinc-200 dark:border-zinc-700 rounded-2xl focus:border-red-500 focus:ring-0 transition-all text-zinc-900 dark:text-white"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider">Keywords / Topics</label>
            <input
              type="text"
              placeholder="e.g. lighting, composition, gear"
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              className="w-full px-6 py-4 bg-zinc-50 dark:bg-zinc-800 border-2 border-zinc-200 dark:border-zinc-700 rounded-2xl focus:border-red-500 focus:ring-0 transition-all text-zinc-900 dark:text-white"
            />
          </div>
        </div>

        <button
          onClick={generateDescription}
          disabled={loading || !title.trim()}
          className="w-full py-4 bg-red-600 hover:bg-red-700 disabled:bg-zinc-400 text-white font-bold rounded-2xl transition-all shadow-lg shadow-red-500/20 flex items-center justify-center gap-2 active:scale-[0.98]"
        >
          {loading ? <Loader2 className="animate-spin" /> : <Wand2 size={20} />}
          {loading ? 'Generating...' : 'Generate Description'}
        </button>

        <AnimatePresence>
          {description && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4 pt-8 border-t border-zinc-100 dark:border-zinc-800"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                  <Sparkles className="text-amber-500" size={20} />
                  Generated Description
                </h3>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl text-zinc-600 dark:text-zinc-400 hover:text-red-600 transition-all shadow-sm font-bold text-sm"
                >
                  {copied ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
                  {copied ? 'Copied!' : 'Copy All'}
                </button>
              </div>
              <textarea
                readOnly
                value={description}
                className="w-full h-96 px-6 py-4 bg-zinc-50 dark:bg-zinc-800/50 border-2 border-zinc-200 dark:border-zinc-700 rounded-2xl text-zinc-900 dark:text-white font-mono text-sm resize-none focus:outline-none"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </ToolPageLayout>
  );
}
