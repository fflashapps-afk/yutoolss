import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { Instagram, Download, Link as LinkIcon, Loader2, Play, AlertCircle, Camera } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function InstagramVideoDownloader() {
  const [url, setUrl] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [showOptions, setShowOptions] = React.useState(false);

  const handleSearch = () => {
    if (!url.includes('instagram.com')) {
      alert('Please enter a valid Instagram URL');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setShowOptions(true);
      setLoading(false);
    }, 1000);
  };

  const downloadMethods = [
    { name: 'SnapInsta', url: `https://snapinsta.app/?url=${url}`, color: 'bg-pink-600' },
    { name: 'SaveInsta', url: `https://saveinsta.app/en?url=${url}`, color: 'bg-purple-600' },
    { name: 'iGram', url: `https://igram.io/?url=${url}`, color: 'bg-orange-600' }
  ];

  return (
    <ToolPageLayout
      title="Instagram Video Downloader"
      description="Download Instagram Videos, Reels, Photos, and IGTV online for free."
      icon={Instagram}
      category="image"
      howToUse={[
        "Open Instagram and copy the link of the video or photo.",
        "Paste the link into the input box above.",
        "Click 'Download' to analyze the link.",
        "Choose a download service to save the media to your device."
      ]}
    >
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-grow relative">
            <div className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-400">
              <LinkIcon size={20} />
            </div>
            <input
              type="text"
              placeholder="Paste Instagram link here..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full pl-14 pr-6 py-4 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-2xl focus:border-red-500 focus:ring-0 transition-all text-zinc-900 dark:text-white font-medium"
            />
          </div>
          <button
            onClick={handleSearch}
            disabled={loading || !url.trim()}
            className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-zinc-400 disabled:to-zinc-400 text-white font-bold rounded-2xl transition-all shadow-lg shadow-pink-500/20 flex items-center justify-center gap-2 active:scale-[0.98]"
          >
            {loading ? <Loader2 className="animate-spin" /> : <Download size={20} />}
            {loading ? 'Processing...' : 'Download'}
          </button>
        </div>

        <AnimatePresence>
          {showOptions && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-8 border-t border-zinc-100 dark:border-zinc-800"
            >
              <div className="space-y-6">
                <div className="aspect-square max-w-sm mx-auto rounded-[3rem] overflow-hidden bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/20 dark:to-pink-900/20 border-4 border-white dark:border-zinc-800 shadow-2xl flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="w-20 h-20 mx-auto bg-white dark:bg-zinc-800 rounded-3xl flex items-center justify-center text-pink-600 shadow-lg">
                      <Camera size={40} />
                    </div>
                    <p className="font-bold text-zinc-900 dark:text-white">Media Ready</p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="p-6 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-3xl flex gap-4">
                  <AlertCircle className="text-zinc-400 shrink-0" size={24} />
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    We've detected your Instagram link. Use one of the specialized services below to complete the download.
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-sm font-bold text-zinc-400 uppercase tracking-widest">Download Services</h4>
                  {downloadMethods.map((method) => (
                    <a
                      key={method.name}
                      href={method.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center justify-between p-5 ${method.color} text-white rounded-2xl hover:scale-[1.02] transition-all shadow-lg font-bold group`}
                    >
                      <span className="flex items-center gap-3">
                        <Download size={20} className="group-hover:bounce" />
                        Download via {method.name}
                      </span>
                      <Play size={16} className="opacity-50" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </ToolPageLayout>
  );
}
