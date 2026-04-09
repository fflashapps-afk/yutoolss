import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { Youtube, Download, Link as LinkIcon, Loader2, Play, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function YouTubeShortsDownloader() {
  const [url, setUrl] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [videoInfo, setVideoInfo] = React.useState<{ id: string; title: string } | null>(null);

  const extractShortsId = (url: string) => {
    const regExp = /^.*(youtube\.com\/shorts\/|youtu\.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  const handleSearch = () => {
    const id = extractShortsId(url);
    if (!id) {
      alert('Please enter a valid YouTube Shorts URL');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setVideoInfo({
        id,
        title: 'YouTube Shorts Video'
      });
      setLoading(false);
    }, 1000);
  };

  const downloadMethods = [
    { name: 'SaveFrom.net', url: `https://en.savefrom.net/?url=${url}`, color: 'bg-green-600' },
    { name: 'Y2Mate', url: `https://www.y2mate.com/youtube/${videoInfo?.id}`, color: 'bg-red-600' },
    { name: 'ShortsNoob', url: `https://shortsnoob.com/download?url=${url}`, color: 'bg-zinc-900' }
  ];

  return (
    <ToolPageLayout
      title="YouTube Shorts Downloader"
      description="Download YouTube Shorts videos in high quality MP4 format for free."
      icon={Youtube}
      category="youtube"
      howToUse={[
        "Copy the YouTube Shorts link from the YouTube app or website.",
        "Paste the link into the input field above.",
        "Click 'Analyze' to process the video.",
        "Choose a download service to save the Shorts video to your device."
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
              placeholder="Paste YouTube Shorts URL here..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full pl-14 pr-6 py-4 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-2xl focus:border-red-500 focus:ring-0 transition-all text-zinc-900 dark:text-white font-medium shadow-inner"
            />
          </div>
          <button
            onClick={handleSearch}
            disabled={loading || !url.trim()}
            className="btn-3d btn-3d-red px-8 py-4 font-bold rounded-2xl flex items-center justify-center gap-2 disabled:opacity-50 disabled:translate-y-0 disabled:shadow-none"
          >
            {loading ? <Loader2 className="animate-spin" /> : <Play size={20} />}
            {loading ? 'Analyzing...' : 'Analyze'}
          </button>
        </div>

        <AnimatePresence>
          {videoInfo && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-8 border-t border-zinc-100 dark:border-zinc-800"
            >
              <div className="space-y-4">
                <div className="aspect-[9/16] max-w-[300px] mx-auto rounded-3xl overflow-hidden bg-zinc-100 dark:bg-zinc-800 border-2 border-zinc-200 dark:border-zinc-700 shadow-2xl">
                  <img 
                    src={`https://img.youtube.com/vi/${videoInfo.id}/maxresdefault.jpg`} 
                    alt="Shorts Preview" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="space-y-6">
                <div className="p-6 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-3xl flex gap-4">
                  <AlertCircle className="text-zinc-400 shrink-0" size={24} />
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    YouTube Shorts are optimized for mobile. Use the links below to download the video in its original vertical format.
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-sm font-bold text-zinc-400 uppercase tracking-widest">Download Options</h4>
                  {downloadMethods.map((method) => (
                    <a
                      key={method.name}
                      href={method.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`btn-3d flex items-center justify-between p-5 ${method.color} text-white rounded-2xl hover:scale-[1.02] transition-all shadow-lg font-bold`}
                    >
                      <span className="flex items-center gap-3">
                        <Download size={20} />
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
