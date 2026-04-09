import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { Search, Globe, Info, RefreshCw, User, Calendar, Shield } from 'lucide-react';

interface WhoisData {
  domain: string;
  registrar: string;
  created: string;
  expires: string;
  updated: string;
  status: string[];
  nameservers: string[];
}

export default function WhoisLookup() {
  const [domain, setDomain] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [data, setData] = React.useState<WhoisData | null>(null);
  const [error, setError] = React.useState('');

  const lookupWhois = async () => {
    if (!domain) return;
    setLoading(true);
    setError('');
    setData(null);

    try {
      const cleanDomain = domain.replace(/^(https?:\/\/)?(www\.)?/, '').split('/')[0];
      if (!cleanDomain.includes('.')) throw new Error('Invalid domain format');

      // Using RDAP API (modern WHOIS)
      const response = await fetch(`https://rdap.org/domain/${cleanDomain}`);
      if (!response.ok) throw new Error('Domain not found or API error');
      
      const result = await response.json();
      
      // Map RDAP response to our UI structure
      const events = result.events || [];
      const created = events.find((e: any) => e.eventAction === 'registration')?.eventDate;
      const updated = events.find((e: any) => e.eventAction === 'last changed')?.eventDate;
      const expires = events.find((e: any) => e.eventAction === 'expiration')?.eventDate;

      setData({
        domain: result.ldhName,
        registrar: result.entities?.[0]?.vcard?.[1]?.find((v: any) => v[0] === 'fn')?.[3] || 'Unknown',
        created: created ? new Date(created).toLocaleDateString() : 'N/A',
        expires: expires ? new Date(expires).toLocaleDateString() : 'N/A',
        updated: updated ? new Date(updated).toLocaleDateString() : 'N/A',
        status: result.status || [],
        nameservers: result.nameservers?.map((ns: any) => ns.ldhName) || [],
      });
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ToolPageLayout
      title="WHOIS Domain Lookup"
      description="Retrieve registration details, expiration dates, and nameservers for any domain name."
      icon={Globe}
      category="security"
      howToUse={[
        "Enter the domain name you want to research.",
        "Click 'Lookup' to fetch registration data via RDAP.",
        "View the registrar, creation date, and expiration status.",
        "Check nameservers to see where the domain is hosted."
      ]}
    >
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex gap-2">
          <input
            type="text"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && lookupWhois()}
            placeholder="e.g. google.com"
            className="flex-1 px-6 py-4 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-2xl font-bold focus:border-blue-500 focus:ring-0"
          />
          <button
            onClick={lookupWhois}
            disabled={loading}
            className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-2xl transition-all shadow-lg shadow-blue-500/20 flex items-center gap-2 disabled:opacity-50"
          >
            {loading ? <RefreshCw className="animate-spin" size={20} /> : <Search size={20} />}
            Lookup
          </button>
        </div>

        {error && (
          <div className="p-4 bg-red-50 dark:bg-red-950/30 border border-red-100 dark:border-red-900/50 rounded-2xl text-red-600 dark:text-red-400 text-sm font-bold">
            {error}
          </div>
        )}

        {data && (
          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-6">
              <div className="p-8 bg-zinc-900 text-white rounded-[2.5rem] shadow-2xl border border-zinc-800">
                <div className="text-xs font-black uppercase tracking-[0.3em] text-zinc-500 mb-2">Domain Name</div>
                <div className="text-4xl font-black text-blue-400 mb-8">{data.domain}</div>
                
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-1">Registrar</div>
                    <div className="font-bold flex items-center gap-2">
                      <Shield size={14} className="text-blue-500" />
                      {data.registrar}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-1">Status</div>
                    <div className="flex flex-wrap gap-1">
                      {data.status.map((s, i) => (
                        <span key={i} className="px-2 py-0.5 bg-white/10 rounded text-[10px] font-bold uppercase">{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: 'Created', val: data.created, icon: Calendar },
                  { label: 'Expires', val: data.expires, icon: Calendar },
                  { label: 'Updated', val: data.updated, icon: RefreshCw },
                ].map((item, i) => (
                  <div key={i} className="p-6 bg-white dark:bg-zinc-900 border-2 border-zinc-100 dark:border-zinc-800 rounded-3xl text-center">
                    <div className="flex justify-center mb-2 text-blue-500">
                      <item.icon size={20} />
                    </div>
                    <div className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-1">{item.label}</div>
                    <div className="font-black text-zinc-900 dark:text-white text-sm">{item.val}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div className="p-6 bg-white dark:bg-zinc-900 border-2 border-zinc-100 dark:border-zinc-800 rounded-[2rem]">
                <h4 className="text-xs font-black uppercase tracking-widest text-zinc-400 mb-4">Nameservers</h4>
                <div className="space-y-3">
                  {data.nameservers.map((ns, i) => (
                    <div key={i} className="p-3 bg-zinc-50 dark:bg-zinc-800 rounded-xl text-xs font-mono font-bold text-zinc-600 dark:text-zinc-400">
                      {ns}
                    </div>
                  ))}
                  {data.nameservers.length === 0 && <div className="text-zinc-400 text-xs italic">No nameservers found</div>}
                </div>
              </div>

              <div className="p-6 bg-blue-50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/30 rounded-3xl flex gap-3">
                <Info className="text-blue-600 shrink-0" size={20} />
                <p className="text-[10px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  Data is fetched via RDAP (Registration Data Access Protocol), the modern replacement for WHOIS.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </ToolPageLayout>
  );
}
