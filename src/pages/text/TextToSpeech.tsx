import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { Languages, Play, Square, Volume2, Settings } from 'lucide-react';

export default function TextToSpeech() {
  const [text, setText] = React.useState('');
  const [isSpeaking, setIsSpeaking] = React.useState(false);
  const [voices, setVoices] = React.useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoice, setSelectedVoice] = React.useState('');
  const [pitch, setPitch] = React.useState(1);
  const [rate, setRate] = React.useState(1);

  React.useEffect(() => {
    const loadVoices = () => {
      const availableVoices = window.speechSynthesis.getVoices();
      setVoices(availableVoices);
      if (availableVoices.length > 0 && !selectedVoice) {
        setSelectedVoice(availableVoices[0].name);
      }
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
    
    return () => {
      window.speechSynthesis.cancel();
    };
  }, [selectedVoice]);

  const speak = () => {
    if (!text.trim()) return;
    
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const voice = voices.find(v => v.name === selectedVoice);
    if (voice) utterance.voice = voice;
    utterance.pitch = pitch;
    utterance.rate = rate;
    
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    
    window.speechSynthesis.speak(utterance);
  };

  const stop = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  return (
    <ToolPageLayout
      title="Text to Speech"
      description="Convert your text into spoken words using high-quality browser voices. Customize pitch and speed."
      icon={Languages}
      category="text"
      howToUse={[
        "Enter the text you want to convert to speech.",
        "Select a voice from the available options.",
        "Adjust the pitch and rate (speed) of the speech.",
        "Click 'Play' to start speaking.",
        "Click 'Stop' to end the speech at any time."
      ]}
    >
      <div className="space-y-8">
        <div className="space-y-2">
          <label className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider">Input Text</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type something to hear it spoken..."
            className="w-full h-48 px-6 py-4 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-3xl focus:border-red-500 focus:ring-0 transition-all text-zinc-900 dark:text-white resize-none"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <label className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <Volume2 size={16} /> Select Voice
            </label>
            <select
              value={selectedVoice}
              onChange={(e) => setSelectedVoice(e.target.value)}
              className="w-full px-6 py-4 bg-zinc-50 dark:bg-zinc-800 border-2 border-zinc-200 dark:border-zinc-700 rounded-2xl focus:border-red-500 focus:ring-0 transition-all text-zinc-700 dark:text-zinc-300"
            >
              {voices.map(voice => (
                <option key={voice.name} value={voice.name}>
                  {voice.name} ({voice.lang})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <label className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider flex items-center justify-between">
                <span>Pitch</span>
                <span className="text-red-600">{pitch}</span>
              </label>
              <input
                type="range"
                min="0.5"
                max="2"
                step="0.1"
                value={pitch}
                onChange={(e) => setPitch(parseFloat(e.target.value))}
                className="w-full h-2 bg-zinc-200 dark:bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-red-600"
              />
            </div>
            <div className="space-y-4">
              <label className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider flex items-center justify-between">
                <span>Rate</span>
                <span className="text-red-600">{rate}</span>
              </label>
              <input
                type="range"
                min="0.5"
                max="2"
                step="0.1"
                value={rate}
                onChange={(e) => setRate(parseFloat(e.target.value))}
                className="w-full h-2 bg-zinc-200 dark:bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-red-600"
              />
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <button
            onClick={speak}
            disabled={!text.trim() || isSpeaking}
            className="flex-grow py-4 bg-red-600 hover:bg-red-700 disabled:bg-zinc-400 text-white font-bold rounded-2xl transition-all shadow-lg shadow-red-500/20 flex items-center justify-center gap-2 active:scale-[0.98]"
          >
            <Play size={20} />
            Play
          </button>
          <button
            onClick={stop}
            disabled={!isSpeaking}
            className="px-8 py-4 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-bold rounded-2xl transition-all shadow-xl flex items-center justify-center gap-2 active:scale-[0.98]"
          >
            <Square size={20} />
            Stop
          </button>
        </div>
      </div>
    </ToolPageLayout>
  );
}
