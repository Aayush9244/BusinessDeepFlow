import { useState } from 'react';
import { Sparkles, Loader2, Search, RotateCcw } from 'lucide-react';
import type { Company, Match } from '../types';
import { matchBuyerToSuppliers, reverseMatchSpareCapacity } from '../matching';
import { extractWithAI, extractWithRules, toRequirement } from '../aiExtract';
import type { Requirement } from '../types';
import MatchCard from './MatchCard';

const SHARMA_ID = 'c001';

interface Props {
  companies: Company[];
  onOpenConnection: (match: Match, needLabel: string) => void;
}

export default function MatchEngine({ companies, onOpenConnection }: Props) {
  const [requirementText, setRequirementText] = useState(
    'Need food-grade printed pouches, 20,000 per month, delivered in Madhya Pradesh. Supplier must be FSSAI certified, budget ₹2.5–₹4 per unit.'
  );
  const [requirement, setRequirement] = useState<Requirement | null>(null);
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reverseMatches, setReverseMatches] = useState<Match[]>([]);
  const [showReverse, setShowReverse] = useState(false);

  const buyer = companies.find((c) => c.id === SHARMA_ID) ?? companies[0];

  async function runMatch() {
    setLoading(true);
    setError(null);
    setReverseMatches([]);
    setShowReverse(false);
    try {
      let parsed;
      let source: 'ai' | 'rule' = 'rule';
      try {
        parsed = await extractWithAI(requirementText);
        source = 'ai';
      } catch {
        parsed = extractWithRules(requirementText);
        source = 'rule';
      }
      const req = toRequirement(requirementText, parsed, source);
      setRequirement(req);

      const need = {
        title: parsed.category ?? 'Sourcing requirement',
        description: requirementText,
        quantity: parsed.quantity,
        budget_inr_per_unit: parsed.budget?.match(/₹([\d.]+)–₹([\d.]+)/)
          ? ([
              parseFloat(parsed.budget.match(/₹([\d.]+)–₹([\d.]+)/)![1]),
              parseFloat(parsed.budget.match(/₹([\d.]+)–₹([\d.]+)/)![2]),
            ] as [number, number])
          : undefined,
        required_certifications: parsed.required_certifications,
        delivery_region: parsed.delivery_region,
      };
      const results = matchBuyerToSuppliers(buyer, need, companies);
      setMatches(results);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong during matching.');
    } finally {
      setLoading(false);
    }
  }

  function runReverseMatch() {
    const offer = buyer.offers[0];
    if (!offer) return;
    const results = reverseMatchSpareCapacity(buyer, offer, companies);
    setReverseMatches(results);
    setShowReverse(true);
  }

  return (
    <div className="space-y-8">
      <section className="bg-navy-900 rounded-xl p-6 text-white">
        <h2 className="font-display text-xl font-semibold flex items-center gap-2">
          <Sparkles size={20} className="text-teal-400" /> Describe what you need
        </h2>
        <p className="text-sm text-navy-200 mt-1">
          Write it in plain language. DealFlow extracts structured requirements, then matches suppliers against
          them.
        </p>
        <textarea
          value={requirementText}
          onChange={(e) => setRequirementText(e.target.value)}
          rows={4}
          className="mt-4 w-full rounded-lg bg-navy-800 border border-navy-700 px-4 py-3 text-sm text-white placeholder-navy-400 focus:outline-none focus:border-teal-500 resize-none"
          placeholder="e.g. Need 5 tonnes of BOPP film per month, delivered to Indore, ISO 9001 certified..."
        />
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            onClick={runMatch}
            disabled={loading || !requirementText.trim()}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-teal-500 text-white text-sm font-medium rounded-lg hover:bg-teal-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Search size={16} />}
            {loading ? 'Matching...' : 'Find matches'}
          </button>
          <button
            onClick={runReverseMatch}
            className="inline-flex items-center gap-2 px-5 py-2.5 border border-navy-600 text-navy-100 text-sm font-medium rounded-lg hover:bg-navy-800 transition-colors"
          >
            <RotateCcw size={16} /> Reverse-match {buyer.name}'s spare capacity
          </button>
        </div>
        {error && <p className="mt-3 text-sm text-red-400">{error}</p>}
      </section>

      {requirement && (
        <section className="bg-teal-50 border border-teal-200 rounded-xl p-5">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h3 className="text-sm font-semibold text-teal-800 uppercase tracking-wide">
              Extracted requirement ({requirement.source === 'ai' ? 'AI' : 'Rule-based'} extraction)
            </h3>
            <span className="text-xs text-teal-700 bg-teal-100 px-2 py-1 rounded-full">
              Confidence: {(requirement.confidence * 100).toFixed(0)}%
            </span>
          </div>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
            {[
              ['Category', requirement.category],
              ['Quantity', requirement.quantity],
              ['Budget', requirement.budget],
              ['Delivery region', requirement.delivery_region],
              ['Certifications', requirement.required_certifications?.join(', ')],
            ]
              .filter(([, v]) => v)
              .map(([k, v]) => (
                <div key={k as string} className="bg-white rounded-lg p-3 border border-teal-100">
                  <p className="text-xs text-navy-400 uppercase tracking-wide">{k}</p>
                  <p className="text-navy-900 font-medium mt-0.5">{v as string}</p>
                </div>
              ))}
          </div>
        </section>
      )}

      {matches.length > 0 && (
        <section className="space-y-4">
          <h3 className="font-display text-lg font-semibold text-navy-900">
            Ranked matches for {buyer.name}
          </h3>
          {matches.map((m, i) => (
            <MatchCard
              key={`${m.company.id}-${i}`}
              match={m}
              rank={i + 1}
              needLabel={requirement?.raw ?? 'requirement'}
              onConnect={() => onOpenConnection(m, requirement?.raw ?? 'requirement')}
            />
          ))}
        </section>
      )}

      {showReverse && reverseMatches.length > 0 && (
        <section className="space-y-4">
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
            <h3 className="font-display text-lg font-semibold text-amber-800">
              Reverse match: who needs {buyer.name}'s spare capacity?
            </h3>
            <p className="text-sm text-amber-700 mt-1">
              {buyer.name} has {buyer.offers[0]?.description ?? 'spare capacity'}. These companies have stated
              needs that align.
            </p>
          </div>
          {reverseMatches.map((m, i) => (
            <MatchCard
              key={`${m.company.id}-rev-${i}`}
              match={m}
              rank={i + 1}
              needLabel={m.company.needs[0]?.title ?? 'stated need'}
              onConnect={() => onOpenConnection(m, m.company.needs[0]?.title ?? 'stated need')}
            />
          ))}
        </section>
      )}
    </div>
  );
}
