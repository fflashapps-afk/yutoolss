import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { Palette, Copy, Check, RefreshCw } from 'lucide-react';

export default function ColorConverter() {
  const [hex, setHex] = React.useState('#3b82f6');
  const [copied, setCopied] = React.useState<string | null>(null);

  const hexToRgb = (h: string) => {
    const r = parseInt(h.slice(1, 3), 16);
    const g = parseInt(h.slice(3, 5), 16);
    const b = parseInt(h.slice(5, 7), 16);
    return `rgb(${r}, ${g}, ${b})`;
  };

  const hexToHsl = (h: string) => {
    let r = parseInt(h.slice(1, 3), 16) / 255;
    let g = parseInt(h.slice(3, 5), 16) / 255;
    let b = parseInt(h.slice(5, 7), 16) / 255;

    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h_val = 0, s, l = (max + min) / 2;

    if (max === min) {
      h_val = s = 0;
    } else {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h_val = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h_val = (b - r) / d + 2; break;
        case b: h_val = (r - g) / d + 4; break;
      }
      h_val /= 6;
    }

    return `hsl(${Math.round(h_val * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
  };

  const rgb = hexToRgb(hex);
  const hsl = hexToHsl(hex);

  const handleCopy = (val: string) => {
    navigator.clipboard.writeText(val);
    setCopied(val);
    setTimeout(() => setCopied(null), 2000);
  };

  const randomColor = () => {
    const c = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
    setHex(c);
  };

  return (
    <ToolPageLayout
      title="Color Converter"
      description="Convert colors between HEX, RGB, and HSL formats instantly."
      icon={Palette}
      category="developer"
      howToUse={[
        "Select a color using the color picker or enter a HEX code.",
        "View the corresponding RGB and HSL values.",
        "Click the copy icon to copy any format to your clipboard.",
        "Use the 'Random' button to generate inspiration."
      ]}
    >
      <div className="space-y-12">
        <div className="flex flex-col md:flex-row items-center justify-center gap-12">
          <div className="relative group">
            <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full group-hover:bg-blue-500/30 transition-all" />
            <input
              type="color"
              value={hex}
              onChange={(e) => setHex(e.target.value)}
              className="relative w-48 h-48 rounded-[3rem] cursor-pointer border-8 border-white dark:border-zinc-800 shadow-2xl appearance-none bg-transparent [&::-webkit-color-swatch-wrapper]:p-0 [&::-webkit-color-swatch]:rounded-[2.5rem] [&::-webkit-color-swatch]:border-none"
            />
          </div>

          <div className="flex-1 w-full max-w-md space-y-4">
            {[
              { label: 'HEX', val: hex.toUpperCase() },
              { label: 'RGB', val: rgb },
              { label: 'HSL', val: hsl },
            ].map((item) => (
              <div key={item.label} className="p-6 bg-white dark:bg-zinc-900 border-2 border-zinc-100 dark:border-zinc-800 rounded-[2rem] flex items-center justify-between group hover:border-blue-500/50 transition-all">
                <div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-1">{item.label}</div>
                  <div className="text-xl font-mono font-black text-zinc-900 dark:text-white">{item.val}</div>
                </div>
                <button
                  onClick={() => handleCopy(item.val)}
                  className="p-3 bg-zinc-50 dark:bg-zinc-800 text-zinc-400 hover:text-blue-600 rounded-xl transition-colors"
                >
                  {copied === item.val ? <Check size={20} /> : <Copy size={20} />}
                </button>
              </div>
            ))}
            
            <button
              onClick={randomColor}
              className="w-full py-4 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-black rounded-2xl transition-all shadow-lg flex items-center justify-center gap-2"
            >
              <RefreshCw size={20} />
              Random Color
            </button>
          </div>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
          {['#ef4444', '#f97316', '#f59e0b', '#10b981', '#3b82f6', '#6366f1', '#8b5cf6', '#ec4899'].map(c => (
            <button
              key={c}
              onClick={() => setHex(c)}
              className="aspect-square rounded-xl border-2 border-white dark:border-zinc-800 shadow-sm hover:scale-110 transition-transform"
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
      </div>
    </ToolPageLayout>
  );
}
