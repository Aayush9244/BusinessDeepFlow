import { useState } from 'react';
import {
  Sparkles,
  Scale,
  LayoutList,
  ArrowRight,
  Database,
  ShieldCheck,
  FlaskConical,
  Package,
  Factory,
  TrendingUp,
} from 'lucide-react';
import type { Company } from '../types';

interface Props {
  companies: Company[];
  onEnterDashboard: () => void;
}

const DEMO_STEPS = [
  {
    icon: Sparkles,
    title: 'Describe the need',
    body: 'Sharma Foods needs 20,000 FSSAI-compliant food-grade pouches per month, delivered within Madhya Pradesh, at ₹2.5–₹4 per unit. Typed as a plain sentence.',
  },
  {
    icon: Scale,
    title: 'Hard constraints checked',
    body: 'Every candidate supplier is validated against certifications, delivery region, budget overlap and minimum order quantity before scoring.',
  },
  {
    icon: LayoutList,
    title: 'Ranked, explained matches',
    body: 'Narmada Flexipack (Indore, FSSAI + ISO 9001) passes every constraint; Coastal Pack Solutions is correctly filtered out for lacking food-contact certification and MP coverage.',
  },
  {
    icon: Factory,
    title: 'Reverse match',
    body: "Sharma Foods' spare 8 tonnes/month of snack capacity is matched back to Malwa Crunch, a D2C brand seeking an FSSAI-licensed contract manufacturer in MP.",
  },
];

export default function Landing({ companies, onEnterDashboard }: Props) {
  const [openStep, setOpenStep] = useState<number | null>(0);
  const sharma = companies.find((c) => c.name === 'Sharma Foods');

  return (
    <div className="min-h-screen bg-white">
      <header className="bg-navy-950 text-white">
        <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 font-display font-bold text-lg">
            <Sparkles size={20} className="text-teal-400" /> DealFlow AI
          </div>
          <button
            onClick={onEnterDashboard}
            className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500 hover:bg-teal-400 text-white text-sm font-medium rounded-lg transition-colors"
          >
            Open dashboard <ArrowRight size={14} />
          </button>
        </nav>

        <div className="max-w-7xl mx-auto px-6 pt-16 pb-24 text-center">
          <span className="inline-flex items-center gap-2 text-xs bg-navy-800 text-teal-300 px-3 py-1 rounded-full border border-navy-700">
            <FlaskConical size={12} /> Demonstration built on synthetic data
          </span>
          <h1 className="font-display text-4xl md:text-6xl font-bold mt-6 leading-tight max-w-3xl mx-auto">
            AI-powered B2B matching for
            <span className="text-teal-400"> Indian supply chains</span>
          </h1>
          <p className="text-navy-200 mt-6 max-w-2xl mx-auto leading-relaxed">
            DealFlow AI reads your sourcing needs in plain language, validates them against real supplier
            capacity, and returns ranked, fully-explained matches - not a black box.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button
              onClick={onEnterDashboard}
              className="inline-flex items-center gap-2 px-6 py-3 bg-teal-500 hover:bg-teal-400 text-white font-medium rounded-lg transition-colors"
            >
              Run the Sharma Foods demo <ArrowRight size={16} />
            </button>
            <a
              href="#how"
              className="px-6 py-3 border border-navy-600 text-navy-100 font-medium rounded-lg hover:bg-navy-800 transition-colors"
            >
              How it works
            </a>
          </div>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto text-left">
            {[
              { icon: Database, label: 'Companies indexed', value: `${companies.length} verified profiles` },
              { icon: ShieldCheck, label: 'Constraint-first', value: 'Hard filters before scoring' },
              { icon: TrendingUp, label: 'Transparent scoring', value: 'Every point itemised' },
            ].map((s) => (
              <div key={s.label} className="bg-navy-900 border border-navy-700 rounded-xl p-5">
                <s.icon size={20} className="text-teal-400" />
                <p className="mt-3 text-sm font-medium text-white">{s.label}</p>
                <p className="text-xs text-navy-300 mt-0.5">{s.value}</p>
              </div>
            ))}
          </div>
        </div>
      </header>

      <section id="how" className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="font-display text-3xl font-bold text-navy-900 text-center">
          The Sharma Foods walkthrough
        </h2>
        <p className="text-center text-navy-500 mt-3 max-w-xl mx-auto">
          One demo flow, four steps - all computed live in the dashboard from the underlying dataset.
        </p>

        <div className="mt-10 space-y-3 max-w-3xl mx-auto">
          {DEMO_STEPS.map((step, i) => (
            <div key={step.title} className="border border-navy-100 rounded-xl overflow-hidden bg-white">
              <button
                onClick={() => setOpenStep(openStep === i ? null : i)}
                className="w-full flex items-center gap-4 p-5 text-left hover:bg-navy-50 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-navy-900 text-teal-400 flex items-center justify-center flex-shrink-0">
                  <step.icon size={18} />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-navy-900">
                    <span className="text-teal-600 mr-2">{i + 1}.</span>
                    {step.title}
                  </p>
                  {openStep === i && <p className="text-sm text-navy-600 mt-2 leading-relaxed">{step.body}</p>}
                </div>
                <ArrowRight
                  size={16}
                  className={`text-navy-300 transition-transform ${openStep === i ? 'rotate-90' : ''}`}
                />
              </button>
            </div>
          ))}
        </div>

        {sharma && (
          <div className="mt-12 max-w-3xl mx-auto bg-navy-50 border border-navy-100 rounded-xl p-6">
            <div className="flex items-center gap-3">
              <Package size={20} className="text-teal-600" />
              <h3 className="font-semibold text-navy-900">{sharma.name} - live profile</h3>
            </div>
            <p className="text-sm text-navy-600 mt-3 leading-relaxed">
              {sharma.name} is a {sharma.industry.toLowerCase()} company in {sharma.city} with{' '}
              {sharma.employees} employees and {sharma.years_active} years in business. Certified:{' '}
              {sharma.certifications.join(', ') || 'none'}. They need {sharma.needs[0]?.quantity} of{' '}
              {sharma.needs[0]?.title.toLowerCase()} and offer {sharma.offers[0]?.description.toLowerCase()}
            </p>
          </div>
        )}
      </section>

      <footer className="bg-navy-950 text-navy-300 py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <span className="flex items-center gap-2">
            <Sparkles size={16} className="text-teal-400" /> DealFlow AI
          </span>
          <p className="text-xs text-navy-400">
            All companies, metrics and match scores in this demo are synthetic and for illustration only.
          </p>
        </div>
      </footer>
    </div>
  );
}
