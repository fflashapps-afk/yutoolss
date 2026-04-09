import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { Palette, Copy, Check, Hash, RefreshCw } from 'lucide-react';

export default function ColorPicker() {
  const [color, setColor] = React.useState('#ff0000');
  const [copied, setCopied] = React.useState<string | null>(null);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(text);
    setTimeout(() => setCopied(null), 2000);
  };

  const hexToRgb = (hex: string) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgb(${r}, ${g}, ${b})`;
  };

  const hexToHsl = (hex: string) => {
    let r = parseInt(hex.slice(1, 3), 16) / 255;
    let g = parseInt(hex.slice(3, 5), 16) / 255;
    let b = parseInt(hex.slice(5, 7), 16) / 255;

    let max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s, l = (max + min) / 2;

    if (max === min) {
      h = s = 0;
    } else {
      let d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h /= 6;
    }

    return `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
  };

  const generateRandom = () => {
    const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
    setColor(randomColor);
  };

  const formats = [
    { label: 'HEX', value: color.toUpperCase() },
    { label: 'RGB', value: hexToRgb(color) },
    { label: 'HSL', value: hexToHsl(color) }
  ];

  return (
    <ToolPageLayout
      title="Color Picker"
      description="Select colors and get their HEX, RGB, and HSL values instantly."
      icon={Palette}
      category="image"
      howToUse={[
        "Use the color picker to select a color.",
        "Or click 'Random Color' to get inspired.",
        "The HEX, RGB, and HSL values will update automatically.",
        "Click on any value to copy it to your clipboard."
      ]}
    >
      <div className="space-y-12">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="relative group">
            <div 
              className="w-64 h-64 rounded-[3rem] shadow-2xl transition-all duration-500 group-hover:scale-105"
              style={{ backgroundColor: color }}
            />
            <input
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 px-6 py-2 bg-white dark:bg-zinc-900 rounded-full border border-zinc-200 dark:border-zinc-800 shadow-xl font-mono font-bold text-zinc-900 dark:text-white">
              {color.toUpperCase()}
            </div>
          </div>

          <div className="flex-grow space-y-6 w-full">
            {formats.map((format) => (
              <div 
                key={format.label}
                className="flex items-center justify-between p-6 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-3xl group hover:border-red-500/30 transition-all"
              >
                <div className="space-y-1">
                  <span className="text-xs font-black text-zinc-400 uppercase tracking-widest">{format.label}</span>
                  <p className="text-xl font-mono font-bold text-zinc-900 dark:text-white">{format.value}</p>
                </div>
                <button
                  onClick={() => handleCopy(format.value)}
                  className="p-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-2xl text-zinc-500 hover:text-red-600 transition-all shadow-sm"
                >
                  {copied === format.value ? <Check size={20} className="text-green-500" /> : <Copy size={20} />}
                </button>
              </div>
            ))}
            
            <button
              onClick={generateRandom}
              className="w-full py-4 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-bold rounded-2xl transition-all flex items-center justify-center gap-2 shadow-xl active:scale-[0.98]"
            >
              <RefreshCw size={20} />
              Random Color
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {['#ef4444', '#f97316', '#f59e0b', '#10b981', '#06b6d4', '#3b82f6', '#6366f1', '#8b5cf6', '#d946ef', '#f43f5e', '#71717a', '#000000'].map((c) => (
            <button
              key={c}
              onClick={() => setColor(c)}
              className="aspect-square rounded-2xl shadow-sm hover:scale-110 transition-all border-2 border-white dark:border-zinc-900"
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
      </div>
    </ToolPageLayout>
  );
}
