import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { Youtube, Download, Link as LinkIcon, Loader2, Play, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function YouTubeVideoDownloader() {
  const [url, setUrl] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [videoInfo, setVideoInfo] = React.useState<{ id: string; title: string } | null>(null);

  const extractVideoId = (url: string) => {
    const regExp = /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[7].length === 11) ? match[7] : null;
  };

  const handleSearch = () => {
    const id = extractVideoId(url);
    if (!id) {
      alert('Please enter a valid YouTube URL');
      return;
    }
    setLoading(true);
    // In a real app, we would fetch video info from an API
    // For this clone, we'll simulate it and provide download links
    setTimeout(() => {
      setVideoInfo({
        id,
        title: 'YouTube Video' // We can't easily get the title without an API key or backend
      });
      setLoading(false);
    }, 1000);
  };

  const downloadMethods = [
    { name: 'SaveFrom.net', url: `https://en.savefrom.net/?url=${url}`, color: 'bg-green-600' },
    { name: 'Y2Mate', url: `https://www.y2mate.com/youtube/${videoInfo?.id}`, color: 'bg-red-600' },
    { name: 'SSYouTube', url: url.replace('youtube.com', 'ssyoutube.com'), color: 'bg-blue-600' }
  ];

  return (
    <ToolPageLayout
      title="YouTube Video Downloader"
      description="Download YouTube videos in high quality (MP4, WEBM, MP3) for free."
      icon={Youtube}
      category="youtube"
      howToUse={[
        "Copy the YouTube video URL from your browser or app.",
        "Paste the URL into the input field above.",
        "Click 'Analyze' to fetch video details.",
        "Choose your preferred download method/service.",
        "Follow the instructions on the download page to save your video."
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
              placeholder="Paste YouTube URL here (e.g. https://www.youtube.com/watch?v=...)"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full pl-14 pr-6 py-4 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-2xl focus:border-red-500 focus:ring-0 transition-all text-zinc-900 dark:text-white font-medium"
            />
          </div>
          <button
            onClick={handleSearch}
            disabled={loading || !url.trim()}
            className="px-8 py-4 bg-red-600 hover:bg-red-700 disabled:bg-zinc-400 text-white font-bold rounded-2xl transition-all shadow-lg shadow-red-500/20 flex items-center justify-center gap-2 active:scale-[0.98]"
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
                <div className="aspect-video rounded-3xl overflow-hidden bg-zinc-100 dark:bg-zinc-800 border-2 border-zinc-200 dark:border-zinc-700 shadow-xl">
                  <img 
                    src={`https://img.youtube.com/vi/${videoInfo.id}/maxresdefault.jpg`} 
                    alt="Preview" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800">
                  <h3 className="font-bold text-zinc-900 dark:text-white mb-2">Video Detected</h3>
                  <p className="text-sm text-zinc-500 break-all">{url}</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="p-6 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-900/30 rounded-3xl flex gap-4">
                  <AlertCircle className="text-amber-600 shrink-0" size={24} />
                  <p className="text-sm text-amber-800 dark:text-amber-200">
                    Due to YouTube's terms of service, we provide links to trusted third-party services to complete your download safely.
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
                      className={`flex items-center justify-between p-4 ${method.color} text-white rounded-2xl hover:scale-[1.02] transition-all shadow-lg font-bold`}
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
