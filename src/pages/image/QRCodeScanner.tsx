import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { Search, Camera, Upload, Loader2, Check, Copy, AlertCircle, RefreshCw } from 'lucide-react';
import { Html5QrcodeScanner, Html5Qrcode } from 'html5-qrcode';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '@/src/lib/LanguageContext';

export default function QRCodeScanner() {
  const [scanResult, setScanResult] = React.useState<string | null>(null);
  const [isScanning, setIsScanning] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [copied, setCopied] = React.useState(false);
  const scannerRef = React.useRef<Html5QrcodeScanner | null>(null);
  const { t } = useLanguage();

  React.useEffect(() => {
    return () => {
      if (scannerRef.current) {
        scannerRef.current.clear().catch(err => console.error("Failed to clear scanner", err));
      }
    };
  }, []);

  const startScanner = () => {
    setIsScanning(true);
    setError(null);
    setScanResult(null);

    // Wait for the element to be in DOM
    setTimeout(() => {
      const scanner = new Html5QrcodeScanner(
        "reader",
        { fps: 10, qrbox: { width: 250, height: 250 } },
        /* verbose= */ false
      );

      scanner.render((result) => {
        setScanResult(result);
        scanner.clear().catch(err => console.error("Failed to clear scanner", err));
        setIsScanning(false);
      }, (err) => {
        // This callback is called for every frame where no QR code is found
        // We don't want to show an error for every frame
      });

      scannerRef.current = scanner;
    }, 100);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    setScanResult(null);
    
    const html5QrCode = new Html5Qrcode("reader-hidden");
    try {
      const result = await html5QrCode.scanFile(file, true);
      setScanResult(result);
    } catch (err) {
      setError(t.qrScanner.error);
    } finally {
      html5QrCode.clear();
    }
  };

  const copyToClipboard = () => {
    if (scanResult) {
      navigator.clipboard.writeText(scanResult);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const resetScanner = () => {
    setScanResult(null);
    setError(null);
    if (scannerRef.current) {
      scannerRef.current.clear().catch(err => console.error("Failed to clear scanner", err));
    }
    setIsScanning(false);
  };

  return (
    <ToolPageLayout
      title={t.qrScanner.title}
      description={t.qrScanner.desc}
      icon={Search}
      category="image"
      howToUse={[
        "Click 'Start Camera' to scan using your device camera.",
        "Grant camera permissions when prompted by your browser.",
        "Position the QR code within the scanning box.",
        "Alternatively, click 'Upload Image' to scan a QR code from a saved file.",
        "Once detected, the content of the QR code will be displayed below."
      ]}
    >
      <div className="space-y-8">
        <div className="flex flex-col items-center justify-center gap-6">
          {!isScanning && !scanResult && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl">
              <button
                onClick={startScanner}
                className="btn-3d btn-3d-red p-8 rounded-[2rem] flex flex-col items-center gap-4 group"
              >
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110">
                  <Camera size={32} />
                </div>
                <div className="text-center">
                  <span className="block text-lg font-bold">{t.qrScanner.startCamera}</span>
                  <span className="text-sm opacity-70">{t.qrScanner.scanRealTime}</span>
                </div>
              </button>

              <label className="btn-3d btn-3d-zinc p-8 rounded-[2rem] flex flex-col items-center gap-4 group cursor-pointer">
                <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                <div className="w-16 h-16 bg-zinc-500/20 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110">
                  <Upload size={32} />
                </div>
                <div className="text-center">
                  <span className="block text-lg font-bold">{t.qrScanner.uploadImage}</span>
                  <span className="text-sm opacity-70">{t.qrScanner.scanFromFile}</span>
                </div>
              </label>
            </div>
          )}

          <div id="reader-hidden" className="hidden"></div>

          <AnimatePresence>
            {isScanning && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="w-full max-w-md aspect-square bg-black rounded-[2rem] overflow-hidden relative border-4 border-red-600 shadow-2xl"
              >
                <div id="reader" className="w-full h-full"></div>
                <button
                  onClick={resetScanner}
                  className="absolute bottom-4 left-1/2 -translate-x-1/2 px-6 py-2 bg-white/20 backdrop-blur-md text-white rounded-full text-sm font-bold hover:bg-white/30 transition-all"
                >
                  {t.qrScanner.cancel}
                </button>
              </motion.div>
            )}

            {error && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-6 bg-red-50 dark:bg-red-900/20 border-2 border-red-200 dark:border-red-900/30 rounded-3xl flex gap-4 items-center max-w-2xl w-full"
              >
                <AlertCircle className="text-red-600 shrink-0" size={24} />
                <p className="text-sm text-red-800 dark:text-red-200 font-medium">{error}</p>
                <button onClick={resetScanner} className="ml-auto p-2 hover:bg-red-100 dark:hover:bg-red-900/40 rounded-full transition-all">
                  <RefreshCw size={18} />
                </button>
              </motion.div>
            )}

            {scanResult && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-2xl glass-card p-8 rounded-[3rem] space-y-6"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-2xl flex items-center justify-center text-green-600">
                    <Check size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-zinc-900 dark:text-white">{t.qrScanner.detected}</h3>
                    <p className="text-sm text-zinc-500">{t.qrScanner.success}</p>
                  </div>
                </div>

                <div className="p-6 bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl border border-zinc-200 dark:border-zinc-700 break-all font-mono text-lg">
                  {scanResult}
                </div>

                <div className="flex flex-wrap gap-4">
                  <button
                    onClick={copyToClipboard}
                    className="btn-3d btn-3d-red flex-1 py-4 rounded-2xl flex items-center justify-center gap-2 font-bold"
                  >
                    {copied ? <Check size={20} /> : <Copy size={20} />}
                    {copied ? t.qrScanner.copied : t.qrScanner.copy}
                  </button>
                  <button
                    onClick={resetScanner}
                    className="btn-3d btn-3d-zinc flex-1 py-4 rounded-2xl flex items-center justify-center gap-2 font-bold"
                  >
                    <RefreshCw size={20} />
                    {t.qrScanner.scanAnother}
                  </button>
                </div>

                {scanResult.startsWith('http') && (
                  <a
                    href={scanResult}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold transition-all shadow-lg shadow-blue-500/20"
                  >
                    {t.qrScanner.openLink}
                  </a>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </ToolPageLayout>
  );
}
