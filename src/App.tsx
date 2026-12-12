import { useState } from 'react';
import { loadCompanies } from './data';
import type { Company } from './types';
import Landing from './components/Landing';
import Dashboard from './components/Dashboard';

export default function App() {
  const [view, setView] = useState<'landing' | 'dashboard'>('landing');
  const [companies, setCompanies] = useState<Company[]>(() => loadCompanies().companies);

  return view === 'landing' ? (
    <Landing companies={companies} onEnterDashboard={() => setView('dashboard')} />
  ) : (
    <div>
      <nav className="bg-navy-950 text-white px-6 py-3 flex items-center justify-between">
        <button
          onClick={() => setView('landing')}
          className="flex items-center gap-2 font-display font-bold text-sm hover:text-teal-300 transition-colors"
        >
          ← Back to overview
        </button>
        <span className="text-xs text-navy-300">DealFlow AI</span>
      </nav>
      <Dashboard companies={companies} onCompaniesChange={setCompanies} />
    </div>
  );
}
