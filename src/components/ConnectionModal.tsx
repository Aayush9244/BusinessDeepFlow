import { useEffect, useState } from 'react';
import { Save, Send, RefreshCw, X } from 'lucide-react';
import type { Company, Match } from '../types';
import { generateIntroduction, type Tone } from '../dashboard/intro';

interface Props {
  buyer: Company;
  match: Match;
  needLabel: string;
  onClose: () => void;
  onSend: (introduction: string) => void;
}

const TONES: { value: Tone; label: string }[] = [
  { value: 'professional', label: 'Professional' },
  { value: 'warm', label: 'Warm' },
  { value: 'concise', label: 'Concise' },
];

export default function ConnectionModal({ buyer, match, needLabel, onClose, onSend }: Props) {
  const [tone, setTone] = useState<Tone>('professional');
  const [text, setText] = useState('');
  const [regenerating, setRegenerating] = useState(false);

  useEffect(() => {
    setText(generateIntroduction(buyer, needLabel, match, tone));
  }, [buyer, needLabel, match, tone]);

  function regenerate() {
    setRegenerating(true);
    setTimeout(() => {
      setText(generateIntroduction(buyer, needLabel, match, tone));
      setRegenerating(false);
    }, 400);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/60 backdrop-blur-sm">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="p-6 border-b border-navy-100 flex items-start justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-navy-900">
              Connect with {match.company.name}
            </h2>
            <p className="text-sm text-navy-500 mt-1">
              AI-generated introduction, editable before sending.
            </p>
          </div>
          <button onClick={onClose} className="text-navy-400 hover:text-navy-700 transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="text-xs font-semibold text-navy-600 uppercase tracking-wide">Tone</label>
            <div className="mt-2 flex flex-wrap gap-2">
              {TONES.map((t) => (
                <button
                  key={t.value}
                  onClick={() => setTone(t.value)}
                  className={`px-4 py-1.5 text-sm rounded-full border transition-colors ${
                    tone === t.value
                      ? 'bg-navy-900 text-white border-navy-900'
                      : 'bg-white text-navy-600 border-navy-200 hover:border-navy-400'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-navy-600 uppercase tracking-wide">
                Introduction
              </label>
              <button
                onClick={regenerate}
                disabled={regenerating}
                className="inline-flex items-center gap-1 text-xs text-teal-700 hover:text-teal-800 disabled:opacity-50"
              >
                <RefreshCw size={12} className={regenerating ? 'animate-spin' : ''} /> Regenerate
              </button>
            </div>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={7}
              className="mt-2 w-full rounded-lg border border-navy-200 px-4 py-3 text-sm text-navy-900 focus:outline-none focus:border-teal-500 resize-none"
            />
            <p className="mt-1 text-xs text-navy-400">Editing will be kept if you switch tones later — regenerate to start over.</p>
          </div>

          <div className="bg-navy-50 rounded-lg p-3 text-xs text-navy-500 flex items-center gap-2">
            <Save size={14} className="text-teal-600 flex-shrink-0" />
            Saved as a draft automatically. Connections you send appear in the sidebar tracker.
          </div>
        </div>

        <div className="p-6 pt-2 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-navy-600 hover:text-navy-900 transition-colors"
          >
            Close
          </button>
          <button
            onClick={() => onSend(text)}
            disabled={!text.trim()}
            className="inline-flex items-center gap-2 px-5 py-2 bg-teal-600 text-white text-sm font-medium rounded-lg hover:bg-teal-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send size={14} /> Send request
          </button>
        </div>
      </div>
    </div>
  );
}
