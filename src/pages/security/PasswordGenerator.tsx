import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { Lock, Copy, Check, RefreshCw, ShieldCheck, ShieldAlert } from 'lucide-react';

export default function PasswordGenerator() {
  const [length, setLength] = React.useState(16);
  const [options, setOptions] = React.useState({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true
  });
  const [password, setPassword] = React.useState('');
  const [copied, setCopied] = React.useState(false);

  const generatePassword = React.useCallback(() => {
    const charSets = {
      uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
      lowercase: 'abcdefghijklmnopqrstuvwxyz',
      numbers: '0123456789',
      symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?'
    };

    let allowedChars = '';
    if (options.uppercase) allowedChars += charSets.uppercase;
    if (options.lowercase) allowedChars += charSets.lowercase;
    if (options.numbers) allowedChars += charSets.numbers;
    if (options.symbols) allowedChars += charSets.symbols;

    if (!allowedChars) {
      setPassword('Select at least one option');
      return;
    }

    let result = '';
    for (let i = 0; i < length; i++) {
      result += allowedChars.charAt(Math.floor(Math.random() * allowedChars.length));
    }
    setPassword(result);
  }, [length, options]);

  React.useEffect(() => {
    generatePassword();
  }, [generatePassword]);

  const handleCopy = () => {
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const strength = React.useMemo(() => {
    if (password.length < 8) return { label: 'Weak', color: 'text-red-500', icon: ShieldAlert };
    if (password.length < 12) return { label: 'Medium', color: 'text-amber-500', icon: ShieldCheck };
    return { label: 'Strong', color: 'text-green-500', icon: ShieldCheck };
  }, [password]);

  return (
    <ToolPageLayout
      title="Password Generator"
      description="Create strong, secure, and random passwords to protect your online accounts."
      icon={Lock}
      category="security"
      howToUse={[
        "Choose the desired password length.",
        "Select the character types to include (Uppercase, Numbers, etc.).",
        "The password will update automatically as you change settings.",
        "Click 'Generate New' for a different password.",
        "Copy the password and use it securely."
      ]}
    >
      <div className="space-y-8">
        <div className="relative group">
          <div className="w-full p-8 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-3xl font-mono text-2xl md:text-3xl break-all text-center shadow-2xl shadow-zinc-500/20">
            {password}
          </div>
          <div className="absolute top-4 right-4 flex gap-2">
            <button
              onClick={generatePassword}
              className="p-2 bg-white/10 dark:bg-black/5 hover:bg-white/20 dark:hover:bg-black/10 rounded-xl transition-all"
              title="Regenerate"
            >
              <RefreshCw size={20} />
            </button>
            <button
              onClick={handleCopy}
              className="p-2 bg-white/10 dark:bg-black/5 hover:bg-white/20 dark:hover:bg-black/10 rounded-xl transition-all"
              title="Copy"
            >
              {copied ? <Check size={20} className="text-green-400" /> : <Copy size={20} />}
            </button>
          </div>
          <div className={`absolute -bottom-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-white dark:bg-zinc-900 rounded-full border border-zinc-200 dark:border-zinc-800 flex items-center gap-2 shadow-sm ${strength.color}`}>
            <strength.icon size={14} />
            <span className="text-xs font-black uppercase tracking-widest">{strength.label}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-8">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider">Password Length</label>
              <span className="text-red-600 font-black text-xl">{length}</span>
            </div>
            <input
              type="range"
              min="4"
              max="64"
              value={length}
              onChange={(e) => setLength(parseInt(e.target.value))}
              className="w-full h-2 bg-zinc-200 dark:bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-red-600"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            {Object.entries(options).map(([key, value]) => (
              <label key={key} className="flex items-center gap-3 p-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl cursor-pointer hover:border-red-500/50 transition-all group">
                <input
                  type="checkbox"
                  checked={value}
                  onChange={() => setOptions(prev => ({ ...prev, [key]: !prev[key as keyof typeof options] }))}
                  className="w-5 h-5 rounded border-zinc-300 text-red-600 focus:ring-red-500"
                />
                <span className="text-sm font-bold text-zinc-700 dark:text-zinc-300 capitalize group-hover:text-red-600 transition-colors">
                  {key}
                </span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
}
