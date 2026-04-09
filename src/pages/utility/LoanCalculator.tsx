import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { Calculator, DollarSign, Calendar, Percent, Info } from 'lucide-react';

export default function LoanCalculator() {
  const [amount, setAmount] = React.useState(10000);
  const [rate, setRate] = React.useState(5);
  const [term, setTerm] = React.useState(12); // in months

  const monthlyPayment = React.useMemo(() => {
    const r = rate / 100 / 12;
    if (r === 0) return amount / term;
    return (amount * r * Math.pow(1 + r, term)) / (Math.pow(1 + r, term) - 1);
  }, [amount, rate, term]);

  const totalPayment = monthlyPayment * term;
  const totalInterest = totalPayment - amount;

  return (
    <ToolPageLayout
      title="Loan Calculator"
      description="Calculate monthly payments, total interest, and total cost of a loan."
      icon={Calculator}
      category="utility"
      howToUse={[
        "Enter the total loan amount.",
        "Enter the annual interest rate (%).",
        "Enter the loan term in months.",
        "View the breakdown of your monthly payments and total costs."
      ]}
    >
      <div className="space-y-8">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-zinc-400 flex items-center gap-2">
              <DollarSign size={14} /> Loan Amount
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
              className="w-full px-6 py-4 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-2xl text-xl font-black focus:border-blue-500 focus:ring-0"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-zinc-400 flex items-center gap-2">
              <Percent size={14} /> Interest Rate (%)
            </label>
            <input
              type="number"
              step="0.1"
              value={rate}
              onChange={(e) => setRate(parseFloat(e.target.value) || 0)}
              className="w-full px-6 py-4 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-2xl text-xl font-black focus:border-blue-500 focus:ring-0"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-zinc-400 flex items-center gap-2">
              <Calendar size={14} /> Term (Months)
            </label>
            <input
              type="number"
              value={term}
              onChange={(e) => setTerm(parseInt(e.target.value) || 0)}
              className="w-full px-6 py-4 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-2xl text-xl font-black focus:border-blue-500 focus:ring-0"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-8 bg-blue-600 text-white rounded-[2.5rem] shadow-xl shadow-blue-500/20 text-center">
            <div className="text-[10px] font-black uppercase tracking-widest opacity-70 mb-2">Monthly Payment</div>
            <div className="text-4xl font-black">${monthlyPayment.toLocaleString(undefined, { maximumFractionDigits: 2 })}</div>
          </div>
          <div className="p-8 bg-white dark:bg-zinc-900 border-2 border-zinc-100 dark:border-zinc-800 rounded-[2.5rem] text-center">
            <div className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-2">Total Interest</div>
            <div className="text-4xl font-black text-zinc-900 dark:text-white">${totalInterest.toLocaleString(undefined, { maximumFractionDigits: 2 })}</div>
          </div>
          <div className="p-8 bg-white dark:bg-zinc-900 border-2 border-zinc-100 dark:border-zinc-800 rounded-[2.5rem] text-center">
            <div className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-2">Total Payment</div>
            <div className="text-4xl font-black text-zinc-900 dark:text-white">${totalPayment.toLocaleString(undefined, { maximumFractionDigits: 2 })}</div>
          </div>
        </div>

        <div className="p-6 bg-zinc-100 dark:bg-zinc-900 rounded-3xl flex gap-4">
          <Info className="text-zinc-400 shrink-0" size={24} />
          <p className="text-xs text-zinc-500 leading-relaxed">
            This calculator provides an estimate of your monthly loan payments. The actual payment amount may vary based on lender-specific fees, taxes, and insurance.
          </p>
        </div>
      </div>
    </ToolPageLayout>
  );
}
