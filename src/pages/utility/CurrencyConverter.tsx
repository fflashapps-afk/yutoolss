import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { Calculator, RefreshCw, ArrowRightLeft, TrendingUp } from 'lucide-react';

const commonCurrencies = [
  { code: 'USD', name: 'US Dollar', symbol: '$' },
  { code: 'EUR', name: 'Euro', symbol: '€' },
  { code: 'GBP', name: 'British Pound', symbol: '£' },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥' },
  { code: 'UZS', name: 'Uzbekistani Som', symbol: 'so\'m' },
  { code: 'RUB', name: 'Russian Ruble', symbol: '₽' },
  { code: 'CNY', name: 'Chinese Yuan', symbol: '¥' },
  { code: 'TRY', name: 'Turkish Lira', symbol: '₺' },
];

export default function CurrencyConverter() {
  const [amount, setAmount] = React.useState(1);
  const [from, setFrom] = React.useState('USD');
  const [to, setTo] = React.useState('UZS');
  const [rates, setRates] = React.useState<Record<string, number>>({});
  const [loading, setLoading] = React.useState(false);

  const fetchRates = async () => {
    setLoading(true);
    try {
      // Using a free public API for rates
      const res = await fetch(`https://open.er-api.com/v6/latest/${from}`);
      const data = await res.json();
      setRates(data.rates);
    } catch (error) {
      console.error('Failed to fetch rates');
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchRates();
  }, [from]);

  const convertedAmount = rates[to] ? amount * rates[to] : 0;

  const swapCurrencies = () => {
    setFrom(to);
    setTo(from);
  };

  return (
    <ToolPageLayout
      title="Currency Converter"
      description="Convert between different world currencies with real-time exchange rates."
      icon={Calculator}
      category="utility"
      howToUse={[
        "Enter the amount you want to convert.",
        "Select the 'From' and 'To' currencies.",
        "The converted amount will update automatically.",
        "Click the swap icon to reverse the conversion direction."
      ]}
    >
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="p-8 bg-zinc-900 text-white rounded-[3rem] shadow-2xl border border-zinc-800 text-center">
          <div className="text-xs font-black uppercase tracking-[0.3em] text-zinc-500 mb-4">Converted Amount</div>
          <div className="text-5xl md:text-7xl font-black text-blue-400 mb-2">
            {convertedAmount.toLocaleString(undefined, { maximumFractionDigits: 2 })} {to}
          </div>
          <div className="text-zinc-500 font-bold">
            1 {from} = {rates[to]?.toFixed(2)} {to}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-4">
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-zinc-400">Amount</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
              className="w-full px-6 py-4 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-2xl text-xl font-black focus:border-blue-500 focus:ring-0"
            />
          </div>
          
          <div className="hidden md:block pt-6">
            <button
              onClick={swapCurrencies}
              className="p-4 bg-zinc-100 dark:bg-zinc-800 text-zinc-400 hover:text-blue-600 rounded-full transition-all hover:rotate-180"
            >
              <ArrowRightLeft size={24} />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-1 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-zinc-400">From</label>
              <select
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                className="w-full px-6 py-4 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-2xl font-bold focus:border-blue-500 focus:ring-0"
              >
                {commonCurrencies.map(c => (
                  <option key={c.code} value={c.code}>{c.code} - {c.name}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-zinc-400">To</label>
              <select
                value={to}
                onChange={(e) => setTo(e.target.value)}
                className="w-full px-6 py-4 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-2xl font-bold focus:border-blue-500 focus:ring-0"
              >
                {commonCurrencies.map(c => (
                  <option key={c.code} value={c.code}>{c.code} - {c.name}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          <button
            onClick={fetchRates}
            disabled={loading}
            className="px-8 py-3 bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 font-bold rounded-xl hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-all flex items-center gap-2"
          >
            <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
            Refresh Rates
          </button>
        </div>

        <div className="p-6 bg-blue-50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/30 rounded-3xl flex gap-4">
          <TrendingUp className="text-blue-600 shrink-0" size={24} />
          <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Exchange rates are provided by open.er-api.com and are updated periodically. These rates are for informational purposes only.
          </p>
        </div>
      </div>
    </ToolPageLayout>
  );
}
