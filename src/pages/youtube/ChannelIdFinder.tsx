import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { Search, Youtube, Copy, Check, Loader2, ExternalLink, AlertCircle } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { motion, AnimatePresence } from 'motion/react';

export default function ChannelIdFinder() {
  const [input, setInput] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [result, setResult] = React.useState<{ id: string; name: string; url: string } | null>(null);
  const [copied, setCopied] = React.useState(false);

  const findChannelId = async () => {
    if (!input.trim()) return;
    
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

      const prompt = `Find the YouTube Channel ID for the following input: "${input}". 
      The input could be a channel URL, a handle (e.g. @username), or a channel name.
      If you can't find the exact ID, explain how to find it.
      Return the result as a JSON object with keys: "id", "name", "url". 
      Example: {"id": "UC_x5XG1OV2P6uZZ5FSM9Ttw", "name": "Google", "url": "https://youtube.com/@google"}`;

      const res = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt
      });
      
      const text = res.text || '';
      
      // Clean up the response to get only JSON
      const jsonMatch = text.match(/\{.*\}/s);
      if (jsonMatch) {
        setResult(JSON.parse(jsonMatch[0]));
      } else {
        alert("Could not find channel info. Please try a direct URL or handle.");
      }
    } catch (error) {
      console.error("Error finding channel ID:", error);
      alert("Failed to find channel ID. Please check your API key.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (result) {
      navigator.clipboard.writeText(result.id);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <ToolPageLayout
      title="YouTube Channel ID Finder"
      description="Find the unique ID of any YouTube channel using its URL, handle, or name. Essential for developers and API users."
      icon={Search}
      category="youtube"
      howToUse={[
        "Enter the YouTube channel URL, handle (@username), or name.",
        "Click 'Find Channel ID' to search for the channel.",
        "The channel name and its unique ID will be displayed.",
        "Copy the ID to your clipboard for use in your projects."
      ]}
    >
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="e.g. @google or https://youtube.com/@google"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-full px-6 py-4 bg-zinc-50 dark:bg-zinc-800 border-2 border-zinc-200 dark:border-zinc-700 rounded-2xl focus:border-red-500 focus:ring-0 transition-all text-zinc-900 dark:text-white"
            />
          </div>
          <button
            onClick={findChannelId}
            disabled={loading || !input.trim()}
            className="px-8 py-4 bg-red-600 hover:bg-red-700 disabled:bg-zinc-400 text-white font-bold rounded-2xl transition-all shadow-lg shadow-red-500/20 flex items-center justify-center gap-2 active:scale-95"
          >
            {loading ? <Loader2 className="animate-spin" /> : <Search size={20} />}
            {loading ? 'Searching...' : 'Find Channel ID'}
          </button>
        </div>

        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-8 bg-zinc-50 dark:bg-zinc-800/50 rounded-3xl border border-zinc-200 dark:border-zinc-700"
            >
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-950/30 text-red-600 dark:text-red-400 flex items-center justify-center">
                    <Youtube size={32} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-zinc-900 dark:text-white">{result.name}</h3>
                    <a
                      href={result.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-red-600 hover:underline flex items-center gap-1"
                    >
                      Visit Channel <ExternalLink size={12} />
                    </a>
                  </div>
                </div>

                <div className="w-full md:w-auto flex flex-col gap-2">
                  <p className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest">Channel ID</p>
                  <div className="flex items-center gap-2 bg-white dark:bg-zinc-900 p-3 rounded-xl border border-zinc-200 dark:border-zinc-800">
                    <code className="text-sm font-mono text-zinc-900 dark:text-white">{result.id}</code>
                    <button
                      onClick={handleCopy}
                      className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors"
                    >
                      {copied ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </ToolPageLayout>
  );
}
