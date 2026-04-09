import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { Box, Copy, Check, Trash2, RefreshCw, Info } from 'lucide-react';

export default function DockerConverter() {
  const [input, setInput] = React.useState('');
  const [output, setOutput] = React.useState('');
  const [copied, setCopied] = React.useState(false);

  const convertToCompose = () => {
    if (!input.trim()) return;
    
    // Very basic parser for docker run commands
    // In a real app, this would be much more robust
    const parts = input.split(' ');
    let imageName = '';
    const envs: string[] = [];
    const ports: string[] = [];
    const volumes: string[] = [];
    let containerName = 'my-container';

    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      if (part === '-e' || part === '--env') envs.push(parts[++i]);
      else if (part === '-p' || part === '--publish') ports.push(parts[++i]);
      else if (part === '-v' || part === '--volume') volumes.push(parts[++i]);
      else if (part === '--name') containerName = parts[++i];
      else if (!part.startsWith('-') && i > 0 && parts[i-1] !== '--name' && parts[i-1] !== '-e' && parts[i-1] !== '--env' && parts[i-1] !== '-p' && parts[i-1] !== '--publish' && parts[i-1] !== '-v' && parts[i-1] !== '--volume') {
        imageName = part;
      }
    }

    if (!imageName) imageName = parts[parts.length - 1];

    const compose = `version: '3.8'
services:
  ${containerName}:
    image: ${imageName}
    container_name: ${containerName}
    ${ports.length > 0 ? `ports:\n      - ${ports.join('\n      - ')}` : ''}
    ${envs.length > 0 ? `environment:\n      - ${envs.join('\n      - ')}` : ''}
    ${volumes.length > 0 ? `volumes:\n      - ${volumes.join('\n      - ')}` : ''}
    restart: always`;

    setOutput(compose.replace(/^\s*[\r\n]/gm, ''));
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolPageLayout
      title="Docker Run to Compose"
      description="Convert your 'docker run' commands into a clean 'docker-compose.yaml' file."
      icon={Box}
      category="developer"
      howToUse={[
        "Paste your 'docker run' command into the input field.",
        "Click 'Convert to Compose' to generate the YAML file.",
        "The generator handles basic flags like -p, -v, -e, and --name.",
        "Copy the generated YAML and save it as 'docker-compose.yaml'."
      ]}
    >
      <div className="space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-black uppercase tracking-widest text-zinc-400">Docker Run Command</label>
            <button onClick={() => setInput('')} className="text-zinc-400 hover:text-red-500 transition-colors">
              <Trash2 size={16} />
            </button>
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="docker run -d --name my-app -p 8080:80 -v /data:/app/data nginx"
            className="w-full h-32 px-4 py-3 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-2xl focus:border-blue-500 focus:ring-0 transition-all font-mono text-sm"
          />
        </div>

        <button
          onClick={convertToCompose}
          className="w-full px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl transition-all shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2"
        >
          <RefreshCw size={20} />
          Convert to Compose
        </button>

        {output && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-black uppercase tracking-widest text-zinc-400">docker-compose.yaml</label>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? 'Copied' : 'Copy YAML'}
              </button>
            </div>
            <pre className="w-full p-6 bg-zinc-900 text-emerald-400 rounded-2xl font-mono text-sm overflow-x-auto border border-zinc-800">
              {output}
            </pre>
          </div>
        )}

        <div className="p-6 bg-zinc-100 dark:bg-zinc-900 rounded-3xl flex gap-4">
          <Info className="text-zinc-400 shrink-0" size={24} />
          <p className="text-xs text-zinc-500 leading-relaxed">
            This tool performs a basic conversion of Docker run flags. For complex configurations, you may need to manually adjust the generated YAML file.
          </p>
        </div>
      </div>
    </ToolPageLayout>
  );
}
