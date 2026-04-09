import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { Type, Copy, Check, Trash2, RefreshCw } from 'lucide-react';

const fonts = {
  standard: {
    A: '  AAA  \n A   A \n AAAAA \n A   A \n A   A ',
    B: ' BBBB  \n B   B \n BBBB  \n B   B \n BBBB  ',
    C: '  CCCC \n C     \n C     \n C     \n  CCCC ',
    D: ' DDDD  \n D   D \n D   D \n D   D \n DDDD  ',
    E: ' EEEEE \n E     \n EEEE  \n E     \n EEEEE ',
    F: ' FEEEE \n F     \n FEEE  \n F     \n F     ',
    G: '  GGGG \n G     \n G  GG \n G   G \n  GGGG ',
    H: ' H   H \n H   H \n HHHHH \n H   H \n H   H ',
    I: ' IIIII \n   I   \n   I   \n   I   \n IIIII ',
    J: ' JJJJJ \n    J  \n    J  \n J  J  \n  JJ   ',
    K: ' K   K \n K  K  \n KKK   \n K  K  \n K   K ',
    L: ' L     \n L     \n L     \n L     \n LLLLL ',
    M: ' M   M \n MM MM \n M M M \n M   M \n M   M ',
    N: ' N   N \n NN  N \n N N N \n N  NN \n N   N ',
    O: '  OOO  \n O   O \n O   O \n O   O \n  OOO  ',
    P: ' PPPP  \n P   P \n PPPP  \n P     \n P     ',
    Q: '  QQQ  \n Q   Q \n Q   Q \n Q  QQ \n  QQ Q ',
    R: ' RRRR  \n R   R \n RRRR  \n R  R  \n R   R ',
    S: '  SSSS \n S     \n  SSS  \n     S \n SSSS  ',
    T: ' TTTTT \n   T   \n   T   \n   T   \n   T   ',
    U: ' U   U \n U   U \n U   U \n U   U \n  UUU  ',
    V: ' V   V \n V   V \n V   V \n  V V  \n   V   ',
    W: ' W   W \n W   W \n W W W \n WW WW \n W   W ',
    X: ' X   X \n  X X  \n   X   \n  X X  \n X   X ',
    Y: ' Y   Y \n  Y Y  \n   Y   \n   Y   \n   Y   ',
    Z: ' ZZZZZ \n    Z  \n   Z   \n  Z    \n ZZZZZ ',
    ' ': '       \n       \n       \n       \n       ',
  }
};

export default function AsciiArtGenerator() {
  const [text, setText] = React.useState('YUTOOLSS');
  const [output, setOutput] = React.useState('');
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    const lines = ['', '', '', '', ''];
    const upperText = text.toUpperCase();
    
    for (let char of upperText) {
      const art = fonts.standard[char as keyof typeof fonts.standard] || fonts.standard[' '];
      const artLines = art.split('\n');
      for (let i = 0; i < 5; i++) {
        lines[i] += artLines[i] + '  ';
      }
    }
    setOutput(lines.join('\n'));
  }, [text]);

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolPageLayout
      title="ASCII Art Generator"
      description="Convert your text into stylized ASCII art banners for your terminal or code comments."
      icon={Type}
      category="developer"
      howToUse={[
        "Type your text in the input field.",
        "The ASCII art will be generated in real-time.",
        "Only letters A-Z and spaces are supported in this version.",
        "Copy the result and paste it into your code or terminal."
      ]}
    >
      <div className="space-y-8">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-black uppercase tracking-widest text-zinc-400">Your Text</label>
            <button onClick={() => setText('')} className="text-zinc-400 hover:text-red-500 transition-colors">
              <Trash2 size={16} />
            </button>
          </div>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value.slice(0, 20))}
            placeholder="Enter text (A-Z only)..."
            className="w-full px-6 py-4 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-2xl font-black text-2xl focus:border-blue-500 focus:ring-0"
          />
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-xs font-black uppercase tracking-widest text-zinc-400">ASCII Output</label>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? 'Copied' : 'Copy Art'}
            </button>
          </div>
          <pre className="w-full p-8 bg-zinc-900 text-blue-400 rounded-[2.5rem] font-mono text-[10px] sm:text-xs overflow-x-auto border border-zinc-800 shadow-2xl leading-none">
            {output}
          </pre>
        </div>
      </div>
    </ToolPageLayout>
  );
}
