import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { Maximize, Upload, Download, RefreshCw, Trash2, Link as LinkIcon } from 'lucide-react';

export default function ImageResizer() {
  const [image, setImage] = React.useState<string | null>(null);
  const [originalSize, setOriginalSize] = React.useState({ width: 0, height: 0 });
  const [newSize, setNewSize] = React.useState({ width: 0, height: 0 });
  const [maintainAspectRatio, setMaintainAspectRatio] = React.useState(true);
  const [resizing, setResizing] = React.useState(false);
  const [resizedImage, setResizedImage] = React.useState<string | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          setOriginalSize({ width: img.width, height: img.height });
          setNewSize({ width: img.width, height: img.height });
          setImage(event.target?.result as string);
        };
        img.src = event.target?.result as string;
      };
      reader.readAsDataURL(file);
    }
  };

  const handleWidthChange = (width: number) => {
    if (maintainAspectRatio) {
      const ratio = originalSize.height / originalSize.width;
      setNewSize({ width, height: Math.round(width * ratio) });
    } else {
      setNewSize(prev => ({ ...prev, width }));
    }
  };

  const handleHeightChange = (height: number) => {
    if (maintainAspectRatio) {
      const ratio = originalSize.width / originalSize.height;
      setNewSize({ height, width: Math.round(height * ratio) });
    } else {
      setNewSize(prev => ({ ...prev, height }));
    }
  };

  const resizeImage = () => {
    if (!image) return;
    setResizing(true);
    
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    
    img.onload = () => {
      canvas.width = newSize.width;
      canvas.height = newSize.height;
      ctx?.drawImage(img, 0, 0, newSize.width, newSize.height);
      setResizedImage(canvas.toDataURL('image/png'));
      setResizing(false);
    };
    img.src = image;
  };

  const downloadResized = () => {
    if (!resizedImage) return;
    const link = document.createElement('a');
    link.download = 'resized-image.png';
    link.href = resizedImage;
    link.click();
  };

  return (
    <ToolPageLayout
      title="Image Resizer"
      description="Resize your images to custom dimensions while maintaining quality."
      icon={Maximize}
      category="image"
      howToUse={[
        "Upload an image from your device.",
        "Enter the new width or height.",
        "Toggle 'Maintain Aspect Ratio' to prevent distortion.",
        "Click 'Resize Image' to process.",
        "Download the resized image."
      ]}
    >
      <div className="space-y-8">
        {!image ? (
          <div className="relative group">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            />
            <div className="flex flex-col items-center justify-center p-20 bg-white dark:bg-zinc-900 border-4 border-dashed border-zinc-200 dark:border-zinc-800 rounded-[3rem] group-hover:border-red-500/50 transition-all">
              <div className="w-20 h-20 rounded-3xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-400 group-hover:text-red-500 transition-colors mb-6">
                <Upload size={40} />
              </div>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">Upload Image</h3>
              <p className="text-zinc-500 dark:text-zinc-400">Drag and drop or click to browse</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="relative rounded-3xl overflow-hidden border-2 border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-800">
                <img src={image} alt="Original" className="w-full h-auto" />
                <button
                  onClick={() => { setImage(null); setResizedImage(null); }}
                  className="absolute top-4 right-4 p-2 bg-red-600 text-white rounded-xl shadow-lg hover:bg-red-700 transition-all"
                >
                  <Trash2 size={20} />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider">Width (px)</label>
                  <input
                    type="number"
                    value={newSize.width}
                    onChange={(e) => handleWidthChange(parseInt(e.target.value) || 0)}
                    className="w-full px-6 py-4 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-2xl focus:border-red-500 focus:ring-0 transition-all text-zinc-900 dark:text-white font-bold"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider">Height (px)</label>
                  <input
                    type="number"
                    value={newSize.height}
                    onChange={(e) => handleHeightChange(parseInt(e.target.value) || 0)}
                    className="w-full px-6 py-4 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-2xl focus:border-red-500 focus:ring-0 transition-all text-zinc-900 dark:text-white font-bold"
                  />
                </div>
              </div>

              <label className="flex items-center gap-3 p-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl cursor-pointer hover:border-red-500/50 transition-all group">
                <input
                  type="checkbox"
                  checked={maintainAspectRatio}
                  onChange={(e) => setMaintainAspectRatio(e.target.checked)}
                  className="w-5 h-5 rounded border-zinc-300 text-red-600 focus:ring-red-500"
                />
                <span className="text-sm font-bold text-zinc-700 dark:text-zinc-300 group-hover:text-red-600 transition-colors">
                  Maintain Aspect Ratio
                </span>
              </label>

              <button
                onClick={resizeImage}
                disabled={resizing}
                className="w-full py-4 bg-red-600 hover:bg-red-700 disabled:bg-zinc-400 text-white font-bold rounded-2xl transition-all shadow-lg shadow-red-500/20 flex items-center justify-center gap-2 active:scale-[0.98]"
              >
                {resizing ? <RefreshCw className="animate-spin" /> : <Maximize size={20} />}
                {resizing ? 'Resizing...' : 'Resize Image'}
              </button>
            </div>

            <div className="space-y-6">
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white">Preview</h3>
              {resizedImage ? (
                <div className="space-y-6">
                  <div className="rounded-3xl overflow-hidden border-2 border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-800">
                    <img src={resizedImage} alt="Resized" className="w-full h-auto" />
                  </div>
                  <button
                    onClick={downloadResized}
                    className="w-full py-4 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-bold rounded-2xl transition-all flex items-center justify-center gap-2 shadow-xl"
                  >
                    <Download size={20} />
                    Download Resized Image
                  </button>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full min-h-[300px] bg-zinc-100 dark:bg-zinc-800/50 rounded-[3rem] border-4 border-dashed border-zinc-200 dark:border-zinc-700 text-zinc-400">
                  <LinkIcon size={40} className="mb-4 opacity-20" />
                  <p className="font-medium">Resize to see preview</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
}
