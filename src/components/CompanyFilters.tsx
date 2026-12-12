import { useMemo, useState } from 'react';
import { Search, MapPin, Tag, Users, BadgeCheck, IndianRupee, X } from 'lucide-react';
import type { Company } from '../types';

interface Props {
  companies: Company[];
}

export default function CompanyFilters({ companies }: Props) {
  const [search, setSearch] = useState('');
  const [industry, setIndustry] = useState('');
  const [state, setState] = useState('');
  const [size, setSize] = useState('');
  const [cert, setCert] = useState('');

  const industries = useMemo(
    () => Array.from(new Set(companies.map((c) => c.industry))).sort(),
    [companies]
  );
  const states = useMemo(
    () => Array.from(new Set(companies.map((c) => c.state))).sort(),
    [companies]
  );
  const certs = useMemo(
    () => Array.from(new Set(companies.flatMap((c) => c.certifications))).sort(),
    [companies]
  );

  const sizeBuckets = [
    { label: 'Micro (1-9)', test: (n: number) => n <= 9 },
    { label: 'Small (10-99)', test: (n: number) => n >= 10 && n <= 99 },
    { label: 'Medium (100-299)', test: (n: number) => n >= 100 && n <= 299 },
    { label: 'Large (300+)', test: (n: number) => n >= 300 },
  ];

  const filtered = companies.filter((c) => {
    const text = (c.name + ' ' + c.industry + ' ' + c.city).toLowerCase();
    if (search && !text.includes(search.toLowerCase())) return false;
    if (industry && c.industry !== industry) return false;
    if (state && c.state !== state) return false;
    if (cert && !c.certifications.includes(cert)) return false;
    if (size) {
      const bucket = sizeBuckets.find((b) => b.label === size);
      if (bucket && !bucket.test(c.employees)) return false;
    }
    return true;
  });

  const hasFilters = search || industry || state || size || cert;

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="relative sm:col-span-2 lg:col-span-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search companies..."
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-navy-200 text-sm focus:outline-none focus:border-teal-500"
          />
        </div>

        <select
          value={industry}
          onChange={(e) => setIndustry(e.target.value)}
          className="px-3 py-2 rounded-lg border border-navy-200 text-sm bg-white focus:outline-none focus:border-teal-500"
        >
          <option value="">All industries</option>
          {industries.map((i) => (
            <option key={i} value={i}>{i}</option>
          ))}
        </select>

        <select
          value={state}
          onChange={(e) => setState(e.target.value)}
          className="px-3 py-2 rounded-lg border border-navy-200 text-sm bg-white focus:outline-none focus:border-teal-500"
        >
          <option value="">All states</option>
          {states.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>

        <select
          value={size}
          onChange={(e) => setSize(e.target.value)}
          className="px-3 py-2 rounded-lg border border-navy-200 text-sm bg-white focus:outline-none focus:border-teal-500"
        >
          <option value="">Any size</option>
          {sizeBuckets.map((b) => (
            <option key={b.label} value={b.label}>{b.label}</option>
          ))}
        </select>

        <select
          value={cert}
          onChange={(e) => setCert(e.target.value)}
          className="px-3 py-2 rounded-lg border border-navy-200 text-sm bg-white focus:outline-none focus:border-teal-500"
        >
          <option value="">Any certification</option>
          {certs.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {hasFilters && (
        <button
          onClick={() => {
            setSearch('');
            setIndustry('');
            setState('');
            setSize('');
            setCert('');
          }}
          className="mt-3 inline-flex items-center gap-1 text-xs text-teal-700 hover:text-teal-800"
        >
          <X size={12} /> Clear all filters
        </button>
      )}

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((c) => (
          <div
            key={c.id}
            className="bg-white border border-navy-100 rounded-xl p-5 hover:shadow-md transition-shadow flex flex-col"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-display font-semibold text-navy-900">{c.name}</h3>
                <p className="text-xs text-navy-500 flex items-center gap-1 mt-0.5">
                  <MapPin size={12} /> {c.city}, {c.state}
                </p>
              </div>
              <span className="text-xs bg-navy-50 text-navy-600 px-2 py-1 rounded-full whitespace-nowrap">
                {c.industry}
              </span>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {c.certifications.length === 0 ? (
                <span className="text-xs text-navy-400 italic">No certifications</span>
              ) : (
                c.certifications.map((cert) => (
                  <span
                    key={cert}
                    className="inline-flex items-center gap-1 text-xs bg-teal-50 text-teal-700 px-2 py-0.5 rounded-full border border-teal-100"
                  >
                    <BadgeCheck size={11} /> {cert}
                  </span>
                ))
              )}
            </div>

            <div className="mt-3 text-xs text-navy-500 flex items-center gap-1">
              <Users size={12} /> {c.employees} employees
            </div>

            <div className="mt-3 space-y-1.5 flex-1">
              {c.offers.slice(0, 1).map((o, i) => (
                <p key={i} className="text-xs text-navy-600 flex items-start gap-1.5">
                  <Tag size={12} className="text-teal-600 mt-0.5 flex-shrink-0" />
                  <span><span className="font-medium text-navy-800">Offers:</span> {o.title}</span>
                </p>
              ))}
              {c.needs.slice(0, 1).map((n, i) => (
                <p key={i} className="text-xs text-navy-600 flex items-start gap-1.5">
                  <IndianRupee size={12} className="text-amber-600 mt-0.5 flex-shrink-0" />
                  <span><span className="font-medium text-navy-800">Needs:</span> {n.title}</span>
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-8 text-center text-sm text-navy-400 italic">
          No companies match the current filters.
        </p>
      )}
    </div>
  );
}
