import { CheckCircle2, XCircle, Gauge } from 'lucide-react';
import type { Match } from '../types';

interface Props {
  match: Match;
  rank: number;
  needLabel: string;
  onConnect: () => void;
}

function scoreColor(score: number): string {
  if (score >= 70) return 'text-teal-600 bg-teal-50 border-teal-200';
  if (score >= 40) return 'text-amber-600 bg-amber-50 border-amber-200';
  return 'text-red-600 bg-red-50 border-red-200';
}

function scoreLabel(score: number): string {
  if (score >= 70) return 'Strong match';
  if (score >= 40) return 'Partial match';
  return 'Weak match';
}

export default function MatchCard({ match, rank, needLabel, onConnect }: Props) {
  const { company, offer, score, explanation } = match;

  return (
    <div className="bg-white border border-navy-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3 flex-1">
          <div className="w-8 h-8 rounded-full bg-navy-900 text-white text-sm font-semibold flex items-center justify-center flex-shrink-0">
            {rank}
          </div>
          <div>
            <h3 className="font-display text-lg font-semibold text-navy-900">{company.name}</h3>
            <p className="text-sm text-navy-500">
              {company.city}, {company.state} - {company.industry}
            </p>
          </div>
        </div>
        <div className={`flex flex-col items-center px-3 py-2 rounded-lg border ${scoreColor(score)}`}>
          <span className="text-xl font-bold">{score}%</span>
          <span className="text-[10px] uppercase tracking-wide">{scoreLabel(score)}</span>
        </div>
      </div>

      {offer && (
        <div className="mt-4 bg-navy-50 rounded-lg p-3 text-sm">
          <p className="font-medium text-navy-900">{offer.title}</p>
          <p className="text-navy-600 mt-0.5">{offer.description}</p>
          <div className="flex flex-wrap gap-x-5 gap-y-1 mt-2 text-xs text-navy-500">
            {offer.min_order && <span>Min order: {offer.min_order}</span>}
            {offer.price_inr_per_unit && (
              <span>₹{offer.price_inr_per_unit[0]}–₹{offer.price_inr_per_unit[1]}/unit</span>
            )}
            {offer.price_inr_per_vehicle_per_month && (
              <span>
                ₹{offer.price_inr_per_vehicle_per_month[0]}–₹{offer.price_inr_per_vehicle_per_month[1]}/vehicle/mo
              </span>
            )}
            {offer.regions_served && <span>Serves: {offer.regions_served.join(', ')}</span>}
          </div>
        </div>
      )}

      <p className="mt-4 text-sm text-navy-700 leading-relaxed">{explanation.summary}</p>

      <div className="mt-4 space-y-2">
        {explanation.constraints.map((c, i) => (
          <div key={i} className="flex items-start gap-2 text-sm">
            {c.passed ? (
              <CheckCircle2 size={16} className="text-teal-600 flex-shrink-0 mt-0.5" />
            ) : (
              <XCircle size={16} className="text-red-500 flex-shrink-0 mt-0.5" />
            )}
            <div>
              <span className={c.passed ? 'text-navy-700' : 'text-navy-900 font-medium'}>{c.label}</span>
              <span className="text-navy-500"> - {c.detail}</span>
            </div>
          </div>
        ))}
        {explanation.constraints.length === 0 && (
          <p className="text-sm text-navy-400 italic flex items-center gap-2">
            <Gauge size={14} /> No hard constraints specified for this requirement.
          </p>
        )}
      </div>

      <div className="mt-4 pt-4 border-t border-navy-100 flex flex-wrap gap-2">
        {explanation.scoreBreakdown.map((b, i) => (
          <span key={i} className="text-xs bg-navy-50 text-navy-600 px-2 py-1 rounded">
            {b.label}: +{b.points}
          </span>
        ))}
      </div>

      <div className="mt-5 flex justify-end">
        <button
          onClick={onConnect}
          className="px-4 py-2 bg-teal-600 text-white text-sm font-medium rounded-lg hover:bg-teal-700 transition-colors"
        >
          Request connection
        </button>
      </div>

      <p className="mt-3 text-xs text-navy-400 italic">Matched against need: {needLabel}</p>
    </div>
  );
}
