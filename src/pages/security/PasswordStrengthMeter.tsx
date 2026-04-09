import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { Lock, Eye, EyeOff, Shield, ShieldAlert, ShieldCheck, Check, X } from 'lucide-react';

export default function PasswordStrengthMeter() {
  const [password, setPassword] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);

  const checkStrength = (pass: string) => {
    let score = 0;
    if (pass.length >= 8) score++;
    if (pass.length >= 12) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;
    return score;
  };

  const strength = checkStrength(password);

  const getStrengthLabel = (s: number) => {
    if (!password) return { label: 'Enter Password', color: 'bg-zinc-200 dark:bg-zinc-800', text: 'text-zinc-400', icon: Shield };
    if (s <= 2) return { label: 'Weak', color: 'bg-red-500', text: 'text-red-500', icon: ShieldAlert };
    if (s <= 4) return { label: 'Medium', color: 'bg-orange-500', text: 'text-orange-500', icon: Shield };
    return { label: 'Strong', color: 'bg-emerald-500', text: 'text-emerald-500', icon: ShieldCheck };
  };

  const label = getStrengthLabel(strength);

  const requirements = [
    { label: 'At least 8 characters', met: password.length >= 8 },
    { label: 'At least 12 characters', met: password.length >= 12 },
    { label: 'Contains uppercase letter', met: /[A-Z]/.test(password) },
    { label: 'Contains number', met: /[0-9]/.test(password) },
    { label: 'Contains special character', met: /[^A-Za-z0-9]/.test(password) },
  ];

  return (
    <ToolPageLayout
      title="Password Strength Meter"
      description="Analyze your password's strength and see how to make it more secure."
      icon={Lock}
      category="security"
      howToUse={[
        "Type your password into the input field.",
        "Toggle visibility to see what you're typing.",
        "Check the strength bar and the requirements list.",
        "Follow the suggestions to create a stronger password."
      ]}
    >
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="space-y-2">
          <label className="text-xs font-black uppercase tracking-widest text-zinc-400">Password</label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password..."
              className="w-full px-6 py-4 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-2xl text-xl font-bold focus:border-blue-500 focus:ring-0"
            />
            <button
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <label.icon className={label.text} size={20} />
              <span className={`font-black uppercase tracking-widest text-sm ${label.text}`}>
                {label.label}
              </span>
            </div>
            <span className="text-xs text-zinc-400 font-bold">{strength}/5 Score</span>
          </div>
          <div className="h-3 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${label.color}`}
              style={{ width: `${(strength / 5) * 100}%` }}
            />
          </div>
        </div>

        <div className="grid gap-3">
          {requirements.map((req, i) => (
            <div key={i} className="flex items-center gap-3 p-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl">
              {req.met ? (
                <div className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 flex items-center justify-center">
                  <Check size={14} />
                </div>
              ) : (
                <div className="w-6 h-6 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-400 flex items-center justify-center">
                  <X size={14} />
                </div>
              )}
              <span className={`text-sm font-bold ${req.met ? 'text-zinc-900 dark:text-white' : 'text-zinc-400'}`}>
                {req.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </ToolPageLayout>
  );
}
