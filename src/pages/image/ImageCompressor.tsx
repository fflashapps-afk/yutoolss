import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { ImageIcon, Download, Upload, Trash2, RefreshCw, Sliders } from 'lucide-react';

export default function ImageCompressor() {
  const [image, setImage] = React.useState<string | null>(null);
  const [fileName, setFileName] = React.useState('');
  const [quality, setQuality] = React.useState(0.7);
  const [compressing, setCompressing] = React.useState(false);
  const [result, setResult] = React.useState<string | null>(null);
  const [originalSize, setOriginalSize] = React.useState(0);
  const [resultSize, setResultSize] = React.useState(0);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setOriginalSize(file.size);
      setFileName(file.name);
      const reader = new FileReader();
      reader.onload = (event) => {
        setImage(event.target?.result as string);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const compressImage = () => {
    if (!image) return;
    setCompressing(true);
    
    const img = new Image();
    img.src = image;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      ctx?.drawImage(img, 0, 0);
      
      const compressedData = canvas.toDataURL('image/jpeg', quality);
      setResult(compressedData);
      
      // Calculate result size
      const head = 'data:image/jpeg;base64,';
      setResultSize(Math.round((compressedData.length - head.length) * 3 / 4));
      setCompressing(false);
    };
  };

  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <ToolPageLayout
      title="Image Compressor"
      description="Reduce the file size of your images while maintaining visual quality."
      icon={ImageIcon}
      category="image"
      howToUse={[
        "Upload an image (JPG or PNG).",
        "Adjust the quality slider (lower quality = smaller file size).",
        "Click 'Compress Image' to process.",
        "Compare the original and compressed sizes, then download."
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
              <p className="text-xs text-zinc-400">JPG, PNG (MAX. 10MB)</p>
            </div>
            <input type="file" className="hidden" accept="image/jpeg,image/png" onChange={handleUpload} />
          </label>
        ) : (
          <div className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-black uppercase tracking-widest text-zinc-400">Original ({formatSize(originalSize)})</h3>
                  <button onClick={() => setImage(null)} className="text-zinc-400 hover:text-red-500 transition-colors">
                    <Trash2 size={18} />
                  </button>
                </div>
                <div className="relative aspect-video bg-zinc-100 dark:bg-zinc-900 rounded-[2rem] overflow-hidden border-2 border-zinc-200 dark:border-zinc-800">
                  <img src={image} alt="Original" className="w-full h-full object-contain" />
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xs font-black uppercase tracking-widest text-zinc-400">Compressed {result && `(${formatSize(resultSize)})`}</h3>
                <div className="relative aspect-video bg-zinc-100 dark:bg-zinc-900 rounded-[2rem] overflow-hidden border-2 border-zinc-200 dark:border-zinc-800 flex items-center justify-center">
                  {result ? (
                    <img src={result} alt="Compressed Result" className="w-full h-full object-contain" />
                  ) : (
                    <div className="text-zinc-400 text-sm font-bold">Adjust quality and compress</div>
                  )}
                </div>
              </div>
            </div>

            <div className="p-8 bg-white dark:bg-zinc-900 border-2 border-zinc-100 dark:border-zinc-800 rounded-[2.5rem] space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-black uppercase tracking-widest text-zinc-900 dark:text-white flex items-center gap-2">
                    <Sliders size={16} /> Compression Quality
                  </label>
                  <span className="text-blue-600 font-black">{Math.round(quality * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="1.0"
                  step="0.05"
                  value={quality}
                  onChange={(e) => setQuality(parseFloat(e.target.value))}
                  className="w-full h-2 bg-zinc-200 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>

              <div className="flex flex-wrap gap-4">
                <button
                  onClick={compressImage}
                  disabled={compressing}
                  className="flex-1 py-4 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-2xl transition-all shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {compressing ? <RefreshCw className="animate-spin" size={20} /> : <ImageIcon size={20} />}
                  Compress Image
                </button>
                <button
                  onClick={() => {
                    if (!result) return;
                    const link = document.createElement('a');
                    link.href = result;
                    link.download = `compressed_${fileName}`;
                    link.click();
                  }}
                  disabled={!result}
                  className="flex-1 py-4 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-black rounded-2xl transition-all shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Download size={20} />
                  Download Result
                </button>
              </div>
            </div>

            {result && (
              <div className="p-6 bg-emerald-50 dark:bg-emerald-950/30 border-2 border-emerald-100 dark:border-emerald-900/50 rounded-3xl text-center">
                <p className="text-emerald-600 dark:text-emerald-400 font-bold">
                  Success! Reduced file size by {Math.round((1 - resultSize / originalSize) * 100)}%
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
}
