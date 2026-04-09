import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { Image as ImageIcon, Download, Copy, Check, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';

export default function ThumbnailDownloader() {
  const [url, setUrl] = React.useState('');
  const [videoId, setVideoId] = React.useState<string | null>(null);
  const [copied, setCopied] = React.useState(false);

  const extractVideoId = (url: string) => {
    const regExp = /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[7].length === 11) ? match[7] : null;
  };

  const handleProcess = () => {
    const id = extractVideoId(url);
    if (id) {
      setVideoId(id);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FF0000', '#FFFFFF', '#000000']
      });
    } else {
      alert('Please enter a valid YouTube URL');
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const thumbnails = videoId ? [
    { label: 'Maximum Resolution (HD)', url: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`, size: '1280x720' },
    { label: 'High Quality (SD)', url: `https://img.youtube.com/vi/${videoId}/sddefault.jpg`, size: '640x480' },
    { label: 'Medium Quality', url: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`, size: '480x360' },
    { label: 'Standard Quality', url: `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`, size: '320x180' },
  ] : [];

  return (
    <ToolPageLayout
      title="YouTube Thumbnail Downloader"
      description="Download high-quality thumbnails from any YouTube video in multiple resolutions."
      icon={ImageIcon}
      category="youtube"
      howToUse={[
        "Copy the URL of the YouTube video you want the thumbnail from.",
        "Paste the URL into the input field above.",
        "Click 'Get Thumbnails' to generate download links.",
        "Choose your preferred resolution and click 'Download'."
      ]}
    >
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Paste YouTube video URL here..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full px-6 py-4 bg-zinc-50 dark:bg-zinc-800 border-2 border-zinc-200 dark:border-zinc-700 rounded-2xl focus:border-red-500 focus:ring-0 transition-all text-zinc-900 dark:text-white"
            />
          </div>
          <button
            onClick={handleProcess}
            className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-2xl transition-all shadow-lg shadow-red-500/20 active:scale-95"
          >
            Get Thumbnails
          </button>
        </div>

        <AnimatePresence>
          {videoId && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-8 pt-8 border-t border-zinc-100 dark:border-zinc-800"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Main Preview */}
                <div className="space-y-4">
                  <h3 className="font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                    Preview
                  </h3>
                  <div className="aspect-video rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-800 relative group">
                    <img
                      src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`}
                      alt="Thumbnail Preview"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
                      }}
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <a
                        href={`https://www.youtube.com/watch?v=${videoId}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-white text-black rounded-full hover:scale-110 transition-transform"
                      >
                        <ExternalLink size={24} />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Download Options */}
                <div className="space-y-4">
                  <h3 className="font-bold text-zinc-900 dark:text-white">Download Options</h3>
                  <div className="space-y-3">
                    {thumbnails.map((thumb, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl border border-zinc-200 dark:border-zinc-700 group hover:border-red-500/30 transition-all"
                      >
                        <div>
                          <p className="font-bold text-sm text-zinc-900 dark:text-white">{thumb.label}</p>
                          <p className="text-xs text-zinc-500 dark:text-zinc-400">{thumb.size}</p>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleCopy(thumb.url)}
                            className="p-2 text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
                          >
                            {copied ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
                          </button>
                          <a
                            href={thumb.url}
                            download={`thumbnail-${thumb.size}.jpg`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg text-sm font-bold hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all"
                          >
                            <Download size={16} />
                            Download
                          </a>
                        </div>
                      </div>
                    ))}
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
