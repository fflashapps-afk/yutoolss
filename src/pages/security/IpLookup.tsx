import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { Search, MapPin, Globe, Shield, Info, RefreshCw } from 'lucide-react';

interface IpData {
  ip: string;
  city: string;
  region: string;
  country_name: string;
  asn: string;
  org: string;
  latitude: number;
  longitude: number;
  postal: string;
  timezone: string;
}

export default function IpLookup() {
  const [ip, setIp] = React.useState('');
  const [data, setData] = React.useState<IpData | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');

  const fetchIpData = async (targetIp?: string) => {
    setLoading(true);
    setError('');
    try {
      const url = targetIp ? `https://ipapi.co/${targetIp}/json/` : 'https://ipapi.co/json/';
      const response = await fetch(url);
      const result = await response.json();
      if (result.error) throw new Error(result.reason || 'Invalid IP address');
      setData(result);
    } catch (e: any) {
      setError(e.message);
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchIpData();
  }, []);

  return (
    <ToolPageLayout
      title="IP Address Lookup"
      description="Find detailed information about any IP address, including location, ISP, and ASN."
      icon={Globe}
      category="security"
      howToUse={[
        "Enter an IP address to look up (or leave blank for your own).",
        "Click 'Lookup' to fetch the information.",
        "View details like city, country, ISP, and coordinates.",
        "Note: Location data is based on IP registration and may not be 100% accurate."
      ]}
    >
      <div className="space-y-8">
        <div className="flex gap-2">
          <input
            type="text"
            value={ip}
            onChange={(e) => setIp(e.target.value)}
            placeholder="e.g. 8.8.8.8"
            className="flex-1 px-6 py-4 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-2xl font-bold focus:border-blue-500 focus:ring-0"
          />
          <button
            onClick={() => fetchIpData(ip)}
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
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-8 bg-zinc-900 text-white rounded-[2.5rem] shadow-2xl border border-zinc-800">
              <div className="text-xs font-black uppercase tracking-[0.3em] text-zinc-500 mb-2">IP Address</div>
              <div className="text-4xl font-black text-blue-400 mb-8">{data.ip}</div>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-blue-400">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Location</div>
                    <div className="font-bold">{data.city}, {data.region}, {data.country_name}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-blue-400">
                    <Shield size={20} />
                  </div>
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-widest text-zinc-500">ISP / Organization</div>
                    <div className="font-bold">{data.org} ({data.asn})</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Postal Code', val: data.postal },
                { label: 'Timezone', val: data.timezone },
                { label: 'Latitude', val: data.latitude },
                { label: 'Longitude', val: data.longitude },
              ].map((item, i) => (
                <div key={i} className="p-6 bg-white dark:bg-zinc-900 border-2 border-zinc-100 dark:border-zinc-800 rounded-[2rem] text-center">
                  <div className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-1">{item.label}</div>
                  <div className="font-black text-zinc-900 dark:text-white">{item.val}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="p-6 bg-blue-50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/30 rounded-3xl flex gap-4">
          <Info className="text-blue-600 shrink-0" size={24} />
          <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
            IP lookup data is provided by ipapi.co. This tool helps you identify the geographical location and network provider of an IP address.
          </p>
        </div>
      </div>
    </ToolPageLayout>
  );
}
