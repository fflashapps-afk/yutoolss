import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { Code, Search, Info, ExternalLink } from 'lucide-react';

const statusCodes = [
  { code: 200, name: 'OK', desc: 'The request has succeeded.', cat: 'Success' },
  { code: 201, name: 'Created', desc: 'The request has succeeded and a new resource has been created.', cat: 'Success' },
  { code: 204, name: 'No Content', desc: 'The request has succeeded but there is no content to send back.', cat: 'Success' },
  { code: 301, name: 'Moved Permanently', desc: 'The URL of the requested resource has been changed permanently.', cat: 'Redirection' },
  { code: 302, name: 'Found', desc: 'The URL of the requested resource has been changed temporarily.', cat: 'Redirection' },
  { code: 400, name: 'Bad Request', desc: 'The server could not understand the request due to invalid syntax.', cat: 'Client Error' },
  { code: 401, name: 'Unauthorized', desc: 'The client must authenticate itself to get the requested response.', cat: 'Client Error' },
  { code: 403, name: 'Forbidden', desc: 'The client does not have access rights to the content.', cat: 'Client Error' },
  { code: 404, name: 'Not Found', desc: 'The server can not find the requested resource.', cat: 'Client Error' },
  { code: 405, name: 'Method Not Allowed', desc: 'The request method is known by the server but has been disabled.', cat: 'Client Error' },
  { code: 429, name: 'Too Many Requests', desc: 'The user has sent too many requests in a given amount of time.', cat: 'Client Error' },
  { code: 500, name: 'Internal Server Error', desc: 'The server has encountered a situation it does not know how to handle.', cat: 'Server Error' },
  { code: 502, name: 'Bad Gateway', desc: 'The server got an invalid response while working as a gateway.', cat: 'Server Error' },
  { code: 503, name: 'Service Unavailable', desc: 'The server is not ready to handle the request.', cat: 'Server Error' },
  { code: 504, name: 'Gateway Timeout', desc: 'The server is acting as a gateway and cannot get a response in time.', cat: 'Server Error' },
];

export default function HttpStatusCodes() {
  const [search, setSearch] = React.useState('');

  const filtered = statusCodes.filter(s => 
    s.code.toString().includes(search) || 
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.cat.toLowerCase().includes(search.toLowerCase())
  );

  const getCatColor = (cat: string) => {
    switch (cat) {
      case 'Success': return 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400';
      case 'Redirection': return 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400';
      case 'Client Error': return 'bg-orange-100 dark:bg-orange-950/30 text-orange-600 dark:text-orange-400';
      case 'Server Error': return 'bg-red-100 dark:bg-red-950/30 text-red-600 dark:text-red-400';
      default: return 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500';
    }
  };

  return (
    <ToolPageLayout
      title="HTTP Status Codes"
      description="A comprehensive list of HTTP response status codes and their meanings."
      icon={Code}
      category="developer"
      howToUse={[
        "Browse the list of common HTTP status codes.",
        "Use the search bar to find a specific code or category.",
        "Click on a code to see its full description and common use cases.",
        "Reference these codes when debugging API responses or server issues."
      ]}
    >
      <div className="space-y-8">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by code, name, or category (e.g. 404, Success)..."
            className="w-full pl-12 pr-6 py-4 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-2xl font-bold focus:border-blue-500 focus:ring-0 transition-all"
          />
        </div>

        <div className="grid gap-4">
          {filtered.map((s) => (
            <div key={s.code} className="group p-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[2rem] hover:border-blue-500/50 transition-all shadow-sm hover:shadow-xl">
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <div className="text-4xl font-black text-zinc-900 dark:text-white min-w-[100px]">
                  {s.code}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-xl font-black text-zinc-900 dark:text-white">{s.name}</h3>
                    <span className={`px-3 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest ${getCatColor(s.cat)}`}>
                      {s.cat}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">{s.desc}</p>
                </div>
                <a 
                  href={`https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/${s.code}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-zinc-50 dark:bg-zinc-800 text-zinc-400 hover:text-blue-600 rounded-xl transition-colors"
                >
                  <ExternalLink size={20} />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="p-6 bg-blue-50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/30 rounded-3xl flex gap-4">
          <Info className="text-blue-600 shrink-0" size={24} />
          <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
            HTTP response status codes indicate whether a specific HTTP request has been successfully completed. Responses are grouped in five classes: informational, successful, redirections, client errors, and server errors.
          </p>
        </div>
      </div>
    </ToolPageLayout>
  );
}
