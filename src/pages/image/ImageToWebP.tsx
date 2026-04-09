import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { ImageIcon, Download, Upload, Trash2, RefreshCw, Check } from 'lucide-react';

export default function ImageToWebP() {
  const [image, setImage] = React.useState<string | null>(null);
  const [fileName, setFileName] = React.useState('');
  const [converting, setConverting] = React.useState(false);
  const [result, setResult] = React.useState<string | null>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name.split('.')[0]);
      const reader = new FileReader();
      reader.onload = (event) => {
        setImage(event.target?.result as string);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const convertToWebP = () => {
    if (!image) return;
    setConverting(true);
    
    const img = new Image();
    img.src = image;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      ctx?.drawImage(img, 0, 0);
      
      const webpData = canvas.toDataURL('image/webp', 0.8);
      setResult(webpData);
      setConverting(false);
    };
  };

  const downloadResult = () => {
    if (!result) return;
    const link = document.createElement('a');
    link.href = result;
    link.download = `${fileName || 'image'}.webp`;
    link.click();
  };

  return (
    <ToolPageLayout
      title="Image to WebP Converter"
      description="Convert your JPG, PNG, or other images to WebP format for better web performance."
      icon={ImageIcon}
      category="image"
      howToUse={[
        "Upload an image from your device.",
        "Click 'Convert to WebP' to process the image.",
        "Preview the converted image.",
        "Download the WebP file to your computer."
      ]}
    >
      <div className="space-y-8">
        {!image ? (
          <label className="flex flex-col items-center justify-center w-full h-64 border-4 border-dashed border-zinc-200 dark:border-zinc-800 rounded-[3rem] cursor-pointer hover:border-blue-500/50 hover:bg-blue-50/50 dark:hover:bg-blue-900/10 transition-all group">
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <Upload className="w-12 h-12 text-zinc-400 group-hover:text-blue-500 mb-4 transition-colors" />
              <p className="mb-2 text-sm text-zinc-500 dark:text-zinc-400 font-bold">
                Click to upload or drag and drop
              </p>
              <p className="text-xs text-zinc-400">PNG, JPG, GIF (MAX. 5MB)</p>
            </div>
            <input type="file" className="hidden" accept="image/*" onChange={handleUpload} />
          </label>
        ) : (
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-black uppercase tracking-widest text-zinc-400">Original Image</h3>
                <button onClick={() => setImage(null)} className="text-zinc-400 hover:text-red-500 transition-colors">
                  <Trash2 size={18} />
                </button>
              </div>
              <div className="relative aspect-video bg-zinc-100 dark:bg-zinc-900 rounded-[2rem] overflow-hidden border-2 border-zinc-200 dark:border-zinc-800">
                <img src={image} alt="Original" className="w-full h-full object-contain" />
              </div>
              <button
                onClick={convertToWebP}
                disabled={converting}
                className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-2xl transition-all shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {converting ? <RefreshCw className="animate-spin" size={20} /> : <Check size={20} />}
                Convert to WebP
              </button>
            </div>

            <div className="space-y-4">
              <h3 className="text-xs font-black uppercase tracking-widest text-zinc-400">WebP Result</h3>
              <div className="relative aspect-video bg-zinc-100 dark:bg-zinc-900 rounded-[2rem] overflow-hidden border-2 border-zinc-200 dark:border-zinc-800 flex items-center justify-center">
                {result ? (
                  <img src={result} alt="WebP Result" className="w-full h-full object-contain" />
                ) : (
                  <div className="text-zinc-400 text-sm font-bold">Convert to see result</div>
                )}
              </div>
              <button
                onClick={downloadResult}
                disabled={!result}
                className="w-full py-4 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-black rounded-2xl transition-all shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Download size={20} />
                Download WebP
              </button>
            </div>
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
}
