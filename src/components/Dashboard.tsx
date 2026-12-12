import { useEffect, useMemo, useState } from 'react';
import {
  Database,
  TrendingUp,
  Handshake,
  FileText,
  Inbox,
  Trash2,
  RotateCcw,
} from 'lucide-react';
import type { Company, ConnectionRequest, Match, Requirement } from '../types';
import { loadDashboard, saveDashboard, resetCompanies } from '../data';
import MatchEngine from './MatchEngine';
import CompanyFilters from './CompanyFilters';
import CompanyProfile from './CompanyProfile';
import ConnectionModal from './ConnectionModal';

interface Props {
  companies: Company[];
  onCompaniesChange: (companies: Company[]) => void;
}

export default function Dashboard({ companies, onCompaniesChange }: Props) {
  const [requirements, setRequirements] = useState<Requirement[]>([]);
  const [connections, setConnections] = useState<ConnectionRequest[]>([]);
  const [pendingMatch, setPendingMatch] = useState<{ match: Match; needLabel: string } | null>(null);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(null);
  const [tab, setTab] = useState<'matching' | 'directory' | 'profile'>('matching');

  useEffect(() => {
    const state = loadDashboard();
    setRequirements(state.requirements);
    setConnections(state.connections);
  }, []);

  useEffect(() => {
    saveDashboard({ requirements, connections });
  }, [requirements, connections]);

  const selectedCompany = companies.find((c) => c.id === selectedCompanyId) ?? null;

  const stats = useMemo(
    () => [
      { label: 'Companies indexed', value: companies.length, icon: Database },
      { label: 'Requirements parsed', value: requirements.length, icon: FileText },
      { label: 'Connections sent', value: connections.filter((c) => c.status === 'sent').length, icon: Handshake },
    ],
    [companies, requirements, connections]
  );

  function handleSend(introduction: string) {
    if (!pendingMatch) return;
    const buyer = companies[0];
    const req: ConnectionRequest = {
      id: crypto.randomUUID(),
      fromCompanyId: buyer.id,
      toCompanyId: pendingMatch.match.company.id,
      toOfferTitle: pendingMatch.match.offer?.title,
      direction: 'buyer',
      introduction,
      status: 'sent',
      createdAt: new Date().toISOString(),
      score: pendingMatch.match.score,
    };
    setConnections((prev) => [...prev, req]);
    setPendingMatch(null);
  }

  function handleReset() {
    const seed = resetCompanies();
    onCompaniesChange(seed);
    setRequirements([]);
    setConnections([]);
  }

  return (
    <div className="min-h-screen bg-navy-50">
      <header className="bg-navy-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <p className="text-xs uppercase tracking-widest text-teal-400 font-semibold">
            B2B matching workspace
          </p>
          <h1 className="font-display text-3xl font-bold mt-1">DealFlow AI Dashboard</h1>
          <p className="text-sm text-navy-200 mt-2 max-w-2xl">
            Describe a sourcing need in plain language. DealFlow extracts the requirements, validates hard
            constraints, and ranks suppliers with a transparent score.
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 -mt-16 mb-8">
          {stats.map((s) => (
            <div key={s.label} className="bg-white rounded-xl border border-navy-100 p-5 shadow-sm flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center">
                <s.icon size={20} />
              </div>
              <div>
                <p className="text-2xl font-bold text-navy-900">{s.value}</p>
                <p className="text-xs text-navy-500">{s.label}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="inline-flex rounded-lg border border-navy-200 bg-white p-1">
            {(
              [
                ['matching', 'Matching engine'],
                ['directory', 'Company directory'],
                ['profile', selectedCompany ? `Profile: ${selectedCompany.name}` : 'Company profile'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                onClick={() => setTab(key)}
                className={`px-4 py-1.5 text-sm rounded-md transition-colors ${
                  tab === key ? 'bg-navy-900 text-white' : 'text-navy-600 hover:text-navy-900'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <button
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 text-xs text-navy-500 hover:text-red-600 transition-colors"
          >
            <RotateCcw size={12} /> Reset demo data
          </button>
        </div>

        {tab === 'matching' && (
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="xl:col-span-2">
              <MatchEngine companies={companies} onOpenConnection={(m, n) => setPendingMatch({ match: m, needLabel: n })} />
            </div>
            <aside className="space-y-4">
              <div className="bg-white rounded-xl border border-navy-100 p-5">
                <h3 className="font-display font-semibold text-navy-900 flex items-center gap-2">
                  <Inbox size={16} className="text-teal-600" /> Connection tracker
                </h3>
                {connections.length === 0 ? (
                  <p className="text-sm text-navy-400 italic mt-3">
                    No requests yet. Matches you connect with appear here.
                  </p>
                ) : (
                  <ul className="mt-3 space-y-2">
                    {connections.slice().reverse().map((c) => {
                      const to = companies.find((x) => x.id === c.toCompanyId);
                      return (
                        <li key={c.id} className="text-sm border border-navy-100 rounded-lg p-3 flex items-start justify-between gap-2">
                          <div>
                            <p className="font-medium text-navy-900">{to?.name ?? 'Unknown'}</p>
                            <p className="text-xs text-navy-500">
                              {c.status === 'sent' ? 'Sent' : 'Draft'} - match {c.score}%
                            </p>
                          </div>
                          <button
                            onClick={() => setConnections((prev) => prev.filter((x) => x.id !== c.id))}
                            className="text-navy-300 hover:text-red-500 transition-colors"
                            aria-label="Delete connection"
                          >
                            <Trash2 size={14} />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              <div className="bg-white rounded-xl border border-navy-100 p-5">
                <h3 className="font-display font-semibold text-navy-900 flex items-center gap-2">
                  <FileText size={16} className="text-teal-600" /> Saved requirements
                </h3>
                {requirements.length === 0 ? (
                  <p className="text-sm text-navy-400 italic mt-3">Nothing parsed yet.</p>
                ) : (
                  <ul className="mt-3 space-y-2">
                    {requirements.slice().reverse().slice(0, 5).map((r) => (
                      <li key={r.id} className="text-xs border border-navy-100 rounded-lg p-3">
                        <p className="text-navy-800 line-clamp-2">{r.raw}</p>
                        <p className="text-navy-400 mt-1">
                          {r.source === 'ai' ? 'AI' : 'Rules'} - {(r.confidence * 100).toFixed(0)}% confidence
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </aside>
          </div>
        )}

        {tab === 'directory' && <CompanyFilters companies={companies} />}

        {tab === 'profile' && (
          <div>
            <select
              value={selectedCompanyId ?? ''}
              onChange={(e) => setSelectedCompanyId(e.target.value)}
              className="mb-6 px-3 py-2 rounded-lg border border-navy-200 text-sm bg-white focus:outline-none focus:border-teal-500"
            >
              <option value="">Select a company...</option>
              {companies.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
            {selectedCompany ? (
              <div className="bg-white rounded-xl border border-navy-100 p-6 max-w-3xl">
                <CompanyProfile company={selectedCompany} />
              </div>
            ) : (
              <p className="text-sm text-navy-400 italic">Choose a company to view its full profile.</p>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
