import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { QrCode, Download, Settings, Palette } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

export default function QRCodeGenerator() {
  const [value, setValue] = React.useState('https://yutools.vercel.app');
  const [size, setSize] = React.useState(256);
  const [fgColor, setFgColor] = React.useState('#000000');
  const [bgColor, setBgColor] = React.useState('#ffffff');
  const [level, setLevel] = React.useState<'L' | 'M' | 'Q' | 'H'>('M');

  const downloadQR = () => {
    const svg = document.getElementById('qr-code-svg');
    if (!svg) return;
    
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    
    img.onload = () => {
      canvas.width = size;
      canvas.height = size;
      ctx?.drawImage(img, 0, 0);
      const pngFile = canvas.toDataURL('image/png');
      const downloadLink = document.createElement('a');
      downloadLink.download = 'qr-code.png';
      downloadLink.href = pngFile;
      downloadLink.click();
    };
    
    img.src = 'data:image/svg+xml;base64,' + btoa(svgData);
  };

  return (
    <ToolPageLayout
      title="QR Code Generator"
      description="Create custom QR codes for websites, text, and more. Customize colors and size."
      icon={QrCode}
      category="image"
      howToUse={[
        "Enter the URL or text you want to encode.",
        "Adjust the size and colors to your preference.",
        "Choose the error correction level (higher is more robust).",
        "Download your QR code as a PNG image."
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div className="space-y-2">
            <label className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider">Content</label>
            <textarea
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Enter URL or text..."
              className="w-full h-32 px-6 py-4 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-3xl focus:border-red-500 focus:ring-0 transition-all text-zinc-900 dark:text-white resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <Settings size={14} /> Size ({size}px)
              </label>
              <input
                type="range"
                min="128"
                max="512"
                step="32"
                value={size}
                onChange={(e) => setSize(parseInt(e.target.value))}
                className="w-full h-2 bg-zinc-200 dark:bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-red-600"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider">Error Correction</label>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value as any)}
                className="w-full px-4 py-2 bg-zinc-50 dark:bg-zinc-800 border-2 border-zinc-200 dark:border-zinc-700 rounded-xl focus:border-red-500 focus:ring-0 transition-all text-zinc-700 dark:text-zinc-300"
              >
                <option value="L">Low (7%)</option>
                <option value="M">Medium (15%)</option>
                <option value="Q">Quartile (25%)</option>
                <option value="H">High (30%)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <Palette size={14} /> Foreground
              </label>
              <div className="flex items-center gap-3 p-2 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-2xl">
                <input
                  type="color"
                  value={fgColor}
                  onChange={(e) => setFgColor(e.target.value)}
                  className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border-none"
                />
                <span className="text-sm font-mono text-zinc-500">{fgColor}</span>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <Palette size={14} /> Background
              </label>
              <div className="flex items-center gap-3 p-2 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-2xl">
                <input
                  type="color"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border-none"
                />
                <span className="text-sm font-mono text-zinc-500">{bgColor}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center p-12 bg-zinc-100 dark:bg-zinc-800/50 rounded-[3rem] border-4 border-dashed border-zinc-200 dark:border-zinc-700">
          <div className="p-8 bg-white rounded-3xl shadow-2xl">
            <QRCodeSVG
              id="qr-code-svg"
              value={value}
              size={size}
              fgColor={fgColor}
              bgColor={bgColor}
              level={level}
              includeMargin={true}
            />
          </div>
          
          <button
            onClick={downloadQR}
            className="mt-12 px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-2xl transition-all shadow-lg shadow-red-500/20 flex items-center gap-2 active:scale-[0.98]"
          >
            <Download size={20} />
            Download PNG
          </button>
        </div>
      </div>
    </ToolPageLayout>
  );
}
