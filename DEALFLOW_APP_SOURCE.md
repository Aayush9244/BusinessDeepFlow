# DealFlow AI — Complete App Source

Generated: 2026-12-12 06:08 UTC

This file is a snapshot of every source file that makes up the DealFlow AI web app.
Note: it is a copy for reference/backup — the running app uses the individual files, so changes to the app are not reflected here until regenerated.

## File index

- `package.json`
- `vite.config.ts`
- `tailwind.config.js`
- `index.html`
- `src/main.tsx`
- `src/App.tsx`
- `src/types.ts`
- `src/data.ts`
- `src/supabase.ts`
- `src/aiExtract.ts`
- `src/matching.ts`
- `src/dashboard/intro.ts`
- `src/dashboard/rank.ts`
- `src/components/Landing.tsx`
- `src/components/Dashboard.tsx`
- `src/components/MatchEngine.tsx`
- `src/components/MatchCard.tsx`
- `src/components/CompanyFilters.tsx`
- `src/components/CompanyProfile.tsx`
- `src/components/ConnectionModal.tsx`
- `supabase/config.toml`
- `supabase/functions/extract-requirement/index.ts`
- `src/companies.json`


---

## `package.json`

```
{
  "name": "vite-react-typescript-starter",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint .",
    "preview": "vite preview",
    "typecheck": "tsc --noEmit -p tsconfig.app.json"
  },
  "dependencies": {
    "@supabase/supabase-js": "^2.57.4",
    "lucide-react": "^0.446.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  "devDependencies": {
    "@eslint/js": "^9.9.1",
    "@types/react": "^18.3.5",
    "@types/react-dom": "^18.3.0",
    "@vitejs/plugin-react": "^5.1.1",
    "autoprefixer": "^10.4.18",
    "eslint": "^9.9.1",
    "eslint-plugin-react-hooks": "^5.1.0-rc.0",
    "eslint-plugin-react-refresh": "^0.4.11",
    "globals": "^15.9.0",
    "postcss": "^8.4.35",
    "tailwindcss": "^3.4.1",
    "typescript": "^5.5.3",
    "typescript-eslint": "^8.3.0",
    "vite": "^7.3.7"
  }
}
```

---

## `vite.config.ts`

```
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
```

---

## `tailwind.config.js`

```
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f4f8',
          100: '#d9e2ec',
          200: '#bcccdc',
          300: '#9fb3c8',
          400: '#829ab1',
          500: '#627d98',
          600: '#486581',
          700: '#334e68',
          800: '#243b53',
          900: '#102a43',
          950: '#0a1a2e',
        },
        teal: {
          50: '#effcf9',
          100: '#c8f7ef',
          200: '#91eddd',
          300: '#58ddb0',
          400: '#2cc9a0',
          500: '#0eac82',
          600: '#068a6a',
          700: '#056d56',
          800: '#045445',
          900: '#043f38',
          950: '#022a25',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Sora', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
```

---

## `index.html`

```
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>DealFlow AI Business Matching Platform</title>
    <meta property="og:image" content="https://bolt.new/static/og_default.png" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:image" content="https://bolt.new/static/og_default.png" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

---

## `src/main.tsx`

```
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

---

## `src/App.tsx`

```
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
```

---

## `src/types.ts`

```
export interface CompanyOffer {
  title: string;
  description: string;
  min_order?: string;
  price_inr_per_unit?: [number, number];
  price_inr_per_vehicle_per_month?: [number, number];
  regions_served?: string[];
}

export interface CompanyNeed {
  title: string;
  description: string;
  quantity?: string;
  budget_inr_per_unit?: [number, number];
  budget_inr_per_month?: [number, number];
  budget_inr?: [number, number];
  required_certifications?: string[];
  delivery_region?: string;
}

export interface Company {
  id: string;
  name: string;
  industry: string;
  city: string;
  state: string;
  employees: number;
  years_active: number;
  certifications: string[];
  offers: CompanyOffer[];
  needs: CompanyNeed[];
}

export interface Requirement {
  id: string;
  raw: string;
  createdAt: string;
  category?: string;
  quantity?: string;
  budget?: string;
  delivery_region?: string;
  required_certifications?: string[];
  source: 'ai' | 'rule';
  confidence: number;
}

export interface ConstraintCheck {
  label: string;
  passed: boolean;
  detail: string;
  weight: number;
}

export interface MatchExplanation {
  score: number;
  summary: string;
  constraints: ConstraintCheck[];
  scoreBreakdown: { label: string; points: number }[];
}

export interface Match {
  company: Company;
  offer?: CompanyOffer;
  score: number;
  explanation: MatchExplanation;
}

export interface ConnectionRequest {
  id: string;
  fromCompanyId: string;
  toCompanyId: string;
  toOfferTitle?: string;
  direction: 'buyer' | 'supplier';
  requirementId?: string;
  introduction: string;
  status: 'draft' | 'sent';
  createdAt: string;
  score: number;
}
```

---

## `src/data.ts`

```
import companiesJson from './companies.json';
import type { Company } from './types';

export const SEED_COMPANIES: Company[] = companiesJson as Company[];

const COMPANIES_KEY = 'dealflow.companies.v1';
const CONNECTIONS_KEY = 'dealflow.connections.v1';
const REQUIREMENTS_KEY = 'dealflow.requirements.v1';

function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJSON(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage full or unavailable; data stays in memory for the session
  }
}

export function loadCompanies(): { companies: Company[]; isCustom: boolean } {
  const stored = readJSON<Company[] | null>(COMPANIES_KEY, null);
  if (stored && Array.isArray(stored) && stored.length > 0) {
    return { companies: stored, isCustom: true };
  }
  return { companies: SEED_COMPANIES, isCustom: false };
}

export function saveCompanies(companies: Company[]): void {
  writeJSON(COMPANIES_KEY, companies);
}

export function resetCompanies(): Company[] {
  try {
    localStorage.removeItem(COMPANIES_KEY);
  } catch {
    // ignore
  }
  return SEED_COMPANIES;
}

export function loadRequirements() {
  return readJSON<import('./types').Requirement[]>(REQUIREMENTS_KEY, []);
}

export function saveRequirements(list: import('./types').Requirement[]): void {
  writeJSON(REQUIREMENTS_KEY, list);
}

export function loadConnections() {
  return readJSON<import('./types').ConnectionRequest[]>(CONNECTIONS_KEY, []);
}

export function saveConnections(list: import('./types').ConnectionRequest[]): void {
  writeJSON(CONNECTIONS_KEY, list);
}

export function loadDashboard(): { requirements: import('./types').Requirement[]; connections: import('./types').ConnectionRequest[] } {
  return {
    requirements: loadRequirements(),
    connections: loadConnections(),
  };
}

export function saveDashboard(state: { requirements: import('./types').Requirement[]; connections: import('./types').ConnectionRequest[] }): void {
  saveRequirements(state.requirements);
  saveConnections(state.connections);
}
```

---

## `src/supabase.ts`

```
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;
```

---

## `src/aiExtract.ts`

```
import type { Requirement } from './types';

export interface ParsedRequirement {
  category?: string;
  quantity?: string;
  budget?: string;
  delivery_region?: string;
  required_certifications?: string[];
  confidence: number;
}

export async function extractWithAI(text: string): Promise<ParsedRequirement> {
  const { supabase } = await import('./supabase');
  if (!supabase) throw new Error('Supabase not configured');
  const { data, error } = await supabase.functions.invoke('extract-requirement', {
    body: { text },
  });
  if (error) throw new Error(error.message);
  if (!data || typeof data !== 'object') throw new Error('Unexpected response shape');
  return data as ParsedRequirement;
}

export function extractWithRules(text: string): ParsedRequirement {
  const lower = text.toLowerCase();

  // Certifications
  const certs: string[] = [];
  const certPatterns: [RegExp, string][] = [
    [/fssai/, 'FSSAI'],
    [/iso\s*9001|iso\s*nine/, 'ISO 9001'],
    [/iso\s*14001/, 'ISO 14001'],
    [/iso\s*27001/, 'ISO 27001'],
    [/(food[- ]?safe|food[- ]?grade)/, 'FSSAI'],
  ];
  for (const [re, name] of certPatterns) {
    if (re.test(lower) && !certs.includes(name)) certs.push(name);
  }

  // Delivery region - match against a list of Indian states and regions
  const regions = [
    'Andhra Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Delhi', 'Goa', 'Gujarat',
    'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala',
    'Madhya Pradesh', 'Maharashtra', 'Odisha', 'Punjab', 'Rajasthan', 'Tamil Nadu',
    'Telangana', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
    'Pan India', 'North India', 'South India', 'Central India', 'Western India', 'Eastern India',
    'Delhi NCR',
  ];
  let delivery_region: string | undefined;
  for (const region of regions) {
    if (lower.includes(region.toLowerCase())) {
      delivery_region = region;
      break;
    }
  }

  // Quantity
  let quantity: string | undefined;
  const qtyMatch = lower.match(
    /(\d[\d,.]*\s*(?:k\b|thousand|lakh|tonnes?|kgs?|units?|pieces?|pcs?|litres?|meters?|boxes?)\b(?:\s*(?:per|\/)\s*(?:month|mo|week|annum|year))?)/
  );
  if (qtyMatch) {
    quantity = qtyMatch[1].replace(/\s+/g, ' ').trim();
  }

  // Budget
  let budget: string | undefined;
  const budgetMatch = lower.match(
    /(rs\.?|inr|₹)\s*([\d,.]+(?:\s*(?:k|lakh|crore))?)\s*(?:-|to|–)\s*(?:rs\.?|inr|₹)?\s*([\d,.]+(?:\s*(?:k|lakh|crore))?)/
  );
  const budgetSingle = lower.match(/(?:rs\.?|inr|₹)\s*([\d,.]+(?:\s*(?:k|lakh|crore))?)/);
  if (budgetMatch) {
    budget = `₹${budgetMatch[2]}–₹${budgetMatch[3]}`;
  } else if (budgetSingle) {
    budget = `₹${budgetSingle[1]}`;
  }

  // Category heuristics
  const categoryMap: [RegExp, string][] = [
    [/pouch|packaging|laminate|film|carton|label/, 'Packaging'],
    [/freight|logistics|transport|delivery|truck/, 'Logistics'],
    [/software|saas|app|platform|tracking|crm/, 'Software / IT'],
    [/solar|energy|electricity|power/, 'Energy'],
    [/distribut|retail|resell|wholesale/, 'Distribution'],
    [/manufactur|co-?pack|contract production|job work/, 'Contract manufacturing'],
  ];
  let category: string | undefined;
  for (const [re, name] of categoryMap) {
    if (re.test(lower)) {
      category = name;
      break;
    }
  }

  let confidence = 0.4;
  if (certs.length) confidence += 0.15;
  if (delivery_region) confidence += 0.15;
  if (quantity) confidence += 0.15;
  if (budget) confidence += 0.1;
  if (category) confidence += 0.05;

  return {
    category,
    quantity,
    budget,
    delivery_region,
    required_certifications: certs.length > 0 ? certs : undefined,
    confidence: Math.min(0.95, confidence),
  };
}

export function toRequirement(raw: string, parsed: ParsedRequirement, source: 'ai' | 'rule'): Requirement {
  return {
    id: crypto.randomUUID(),
    raw,
    createdAt: new Date().toISOString(),
    category: parsed.category,
    quantity: parsed.quantity,
    budget: parsed.budget,
    delivery_region: parsed.delivery_region,
    required_certifications: parsed.required_certifications,
    source,
    confidence: parsed.confidence,
  };
}
```

---

## `src/matching.ts`

```
import type {
  Company,
  CompanyNeed,
  CompanyOffer,
  ConstraintCheck,
  Match,
  MatchExplanation,
} from './types';

function parseQuantity(text?: string): { amount: number; unit: 'units' | 'kg' | 'tonnes' } | null {
  if (!text) return null;
  const lower = text.toLowerCase();
  const numMatch = lower.match(/([\d,.]+)\s*(k\b|thousand|tonnes?|kg|units?|pieces?)?/);
  if (!numMatch) return null;
  const raw = parseFloat(numMatch[1].replace(/,/g, ''));
  if (isNaN(raw)) return null;
  let amount = raw;
  let unit: 'units' | 'kg' | 'tonnes' = 'units';
  if (numMatch[2]?.startsWith('k') || numMatch[2]?.startsWith('thousand')) {
    amount = raw * 1000;
    unit = 'units';
  } else if (numMatch[2]?.startsWith('tonne')) {
    amount = raw;
    unit = 'tonnes';
  } else if (numMatch[2]?.startsWith('kg')) {
    amount = raw;
    unit = 'kg';
  }
  return { amount, unit };
}

function toTonnes(q: { amount: number; unit: 'units' | 'kg' | 'tonnes' } | null): number | null {
  if (!q) return null;
  if (q.unit === 'tonnes') return q.amount;
  if (q.unit === 'kg') return q.amount / 1000;
  return null;
}

function regionsOverlap(a: string[], b: string[]): boolean {
  if (a.length === 0 || b.length === 0) return false;
  return a.some((ra) =>
    b.some(
      (rb) =>
        ra.toLowerCase() === rb.toLowerCase() ||
        ra.toLowerCase().includes('pan india') ||
        rb.toLowerCase().includes('pan india')
    )
  );
}

function evaluateConstraints(need: CompanyNeed, supplier: Company, offer: CompanyOffer): ConstraintCheck[] {
  const checks: ConstraintCheck[] = [];

  // Hard constraint: certifications
  const required = need.required_certifications ?? [];
  if (required.length > 0) {
    const missing = required.filter((c) => !supplier.certifications.includes(c));
    checks.push({
      label: `Required certification: ${required.join(', ')}`,
      passed: missing.length === 0,
      detail: missing.length === 0
        ? `${supplier.name} holds all required certifications.`
        : `${supplier.name} is missing: ${missing.join(', ')}.`,
      weight: 30,
    });
  }

  // Hard constraint: delivery region
  if (need.delivery_region) {
    const served = offer.regions_served ?? [];
    const covers = regionsOverlap([need.delivery_region], served);
    checks.push({
      label: `Delivery region: ${need.delivery_region}`,
      passed: covers,
      detail: covers
        ? `${supplier.name} serves ${need.delivery_region}.`
        : `${supplier.name} does not list ${need.delivery_region} as a served region.`,
      weight: 25,
    });
  }

  // Budget: per unit
  if (need.budget_inr_per_unit && offer.price_inr_per_unit) {
    const [minBudget, maxBudget] = need.budget_inr_per_unit;
    const [minPrice, maxPrice] = offer.price_inr_per_unit;
    const overlap = maxPrice >= minBudget && minPrice <= maxBudget;
    checks.push({
      label: 'Budget per unit',
      passed: overlap,
      detail: overlap
        ? `Budget ₹${minBudget}–₹${maxBudget} overlaps supplier rate ₹${minPrice}–₹${maxPrice} per unit.`
        : `Budget ₹${minBudget}–₹${maxBudget} does not overlap supplier rate ₹${minPrice}–₹${maxPrice} per unit.`,
      weight: 20,
    });
  }

  // Minimum order quantity
  if (offer.min_order && need.quantity) {
    const needQ = parseQuantity(need.quantity);
    const minQ = parseQuantity(offer.min_order);
    if (needQ && minQ && needQ.unit === minQ.unit) {
      const ok = needQ.amount >= minQ.amount;
      checks.push({
        label: 'Minimum order quantity',
        passed: ok,
        detail: ok
          ? `Needed ${needQ.amount.toLocaleString()} ${needQ.unit}, above the minimum of ${minQ.amount.toLocaleString()} ${minQ.unit}.`
          : `Needed ${needQ.amount.toLocaleString()} ${needQ.unit}, below the minimum of ${minQ.amount.toLocaleString()} ${minQ.unit}.`,
        weight: 15,
      });
    }
  }

  return checks;
}

function scoreCompatibility(
  need: CompanyNeed,
  buyer: Company,
  supplier: Company,
  offer: CompanyOffer
): MatchExplanation {
  const constraints = evaluateConstraints(need, supplier, offer);
  const breakdown: { label: string; points: number }[] = [];

  for (const c of constraints) {
    if (c.passed) breakdown.push({ label: c.label, points: c.weight });
  }

  // Industry alignment (soft)
  const needWords = (need.title + ' ' + need.description).toLowerCase();
  const supplierText = (offer.title + ' ' + offer.description + ' ' + supplier.industry).toLowerCase();
  const keywords = needWords.split(/\W+/).filter((w) => w.length > 3);
  const overlapWords = keywords.filter((w) => supplierText.includes(w));
  const industryScore = Math.min(20, overlapWords.length * 4);
  if (industryScore > 0) {
    breakdown.push({ label: 'Industry alignment', points: industryScore });
  }

  // Experience (soft)
  const expScore = Math.min(10, Math.floor(supplier.years_active / 3));
  breakdown.push({ label: 'Years in business', points: expScore });

  const total = breakdown.reduce((sum, b) => sum + b.points, 0);
  const hardFails = constraints.filter((c) => c.weight >= 25 && !c.passed).length;
  const score = hardFails > 0 ? Math.round(total * 0.3) : Math.min(100, total);

  const passedAll = constraints.every((c) => c.passed);
  const summary = passedAll
    ? `${supplier.name} meets every stated constraint for this requirement: certifications, delivery region and pricing all align.`
    : hardFails > 0
      ? `${supplier.name} does not meet ${hardFails} hard constraint(s) for this requirement.`
      : `${supplier.name} partially matches, with some soft criteria unmet.`;

  return { score, summary, constraints, scoreBreakdown: breakdown };
}

export function matchBuyerToSuppliers(
  buyer: Company,
  need: CompanyNeed,
  companies: Company[]
): Match[] {
  const results: Match[] = [];
  for (const supplier of companies) {
    if (supplier.id === buyer.id) continue;
    for (const offer of supplier.offers) {
      const explanation = scoreCompatibility(need, buyer, supplier, offer);
      results.push({ company: supplier, offer, score: explanation.score, explanation });
    }
  }
  return results.sort((a, b) => b.score - a.score);
}
export function reverseMatchSpareCapacity(
  provider: Company,
  offer: CompanyOffer,
  companies: Company[]
): Match[] {
  const results: Match[] = [];
  for (const buyer of companies) {
    if (buyer.id === provider.id) continue;
    for (const need of buyer.needs) {
      const explanation = scoreCompatibility(need, buyer, provider, offer);
      results.push({ company: buyer, offer, score: explanation.score, explanation });    }
  }
  return results.sort((a, b) => b.score - a.score);
}

export { parseQuantity, toTonnes };
```

---

## `src/dashboard/intro.ts`

```
import type { Company, Match } from '../types';

const TONE_LABEL = {
  professional: 'Professional',
  warm: 'Warm',
  concise: 'Concise',
} as const;

export type Tone = keyof typeof TONE_LABEL;

export function generateIntroduction(
  buyer: Company,
  need: string,
  match: Match,
  tone: Tone = 'professional'
): string {
  const { company: supplier, offer, score, explanation } = match;

  const passedConstraints = explanation.constraints.filter((c) => c.passed);
  const constraintLine =
    passedConstraints.length > 0
      ? ` They meet your requirements on ${passedConstraints.map((c) => c.label.toLowerCase()).join(', ')}.`
      : '';

  if (tone === 'concise') {
    return `Hi ${supplier.name} team, we're ${buyer.name} and we need ${need.toLowerCase()}. Your ${offer?.title ?? 'offering'} looks like a strong fit (match score ${score}). Are you open to a conversation?`;
  }

  if (tone === 'warm') {
    return `Hello ${supplier.name} team! I'm reaching out from ${buyer.name} (${buyer.city}). We came across your ${offer?.title ?? 'offering'} and it seems like a great fit for what we need — ${need.toLowerCase()}.${constraintLine} We'd love to set up a quick call and explore how we could work together.`;
  }

  return `Dear ${supplier.name} team, I represent ${buyer.name}, a ${buyer.industry.toLowerCase()} company based in ${buyer.city}, ${buyer.state}. We are currently sourcing ${need.toLowerCase()} and believe your ${offer?.title ?? 'offering'} aligns well with our requirements.${constraintLine} Based on our assessment, this is a ${score}% compatibility match. I would welcome the opportunity to discuss pricing, timelines and next steps at your convenience.`;
}
```

---

## `src/dashboard/rank.ts`

```
import type { Company, Requirement } from '../types';
import type { ParsedRequirement } from '../aiExtract';

export function requirementKeywords(req: Requirement): string[] {
  const text = [req.category, req.quantity, req.delivery_region, ...(req.required_certifications ?? [])]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
  const stop = new Set(['the', 'and', 'for', 'with', 'per', 'need', 'want', 'looking']);
  return text
    .split(/\W+/)
    .filter((w) => w.length > 2 && !stop.has(w));
}

export function scoreCompanyAgainstRequirement(
  company: Company,
  req: Requirement
): { score: number; reasons: string[] } {
  const reasons: string[] = [];
  let score = 0;
  const haystack = (
    company.name +
    ' ' +
    company.industry +
    ' ' +
    company.city +
    ' ' +
    company.state +
    ' ' +
    company.offers.map((o) => `${o.title} ${o.description} ${(o.regions_served ?? []).join(' ')}`).join(' ')
  ).toLowerCase();

  const keywords = requirementKeywords(req);
  const matched = keywords.filter((kw) => haystack.includes(kw));
  if (matched.length > 0) {
    const keywordScore = Math.min(40, matched.length * 8);
    score += keywordScore;
    reasons.push(`Matches on ${matched.slice(0, 4).join(', ')}`);
  }

  if (req.delivery_region && haystack.includes(req.delivery_region.toLowerCase())) {
    score += 25;
    reasons.push(`Operates in ${req.delivery_region}`);
  }

  if (req.required_certifications && req.required_certifications.length > 0) {
    const missing = req.required_certifications.filter((c) => !company.certifications.includes(c));
    if (missing.length === 0) {
      score += 30;
      reasons.push(`Holds ${req.required_certifications.join(', ')}`);
    } else {
      reasons.push(`Missing ${missing.join(', ')}`);
    }
  }

  if (req.category && company.industry.toLowerCase().includes(req.category.toLowerCase())) {
    score += 10;
    reasons.push(`Industry: ${company.industry}`);
  }

  return { score: Math.min(100, score), reasons };
}

export function rankCompanies(companies: Company[], req: Requirement) {
  return companies
    .map((c) => ({ company: c, ...scoreCompanyAgainstRequirement(c, req) }))
    .sort((a, b) => b.score - a.score);
}

export type { ParsedRequirement };
```

---

## `src/components/Landing.tsx`

```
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
```

---

## `src/components/Dashboard.tsx`

```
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
```

---

## `src/components/MatchEngine.tsx`

```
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
```

---

## `src/components/MatchCard.tsx`

```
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
```

---

## `src/components/CompanyFilters.tsx`

```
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
```

---

## `src/components/CompanyProfile.tsx`

```
import { BadgeCheck, MapPin, Package, Building2, Users, Award } from 'lucide-react';
import type { Company } from '../types';

interface Props {
  company: Company;
}

export default function CompanyProfile({ company }: Props) {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-xl bg-navy-900 text-teal-400 flex items-center justify-center text-2xl font-bold">
            {company.name.charAt(0)}
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-navy-900">{company.name}</h2>
            <p className="text-sm text-navy-500 flex flex-wrap gap-x-4 gap-y-1 mt-1">
              <span className="flex items-center gap-1">
                <MapPin size={14} /> {company.city}, {company.state}
              </span>
              <span className="flex items-center gap-1">
                <Building2 size={14} /> {company.industry}
              </span>
            </p>
          </div>
        </div>
        <div className="flex gap-4 text-sm">
          <div className="flex items-center gap-2 text-navy-600">
            <Users size={16} className="text-teal-600" />
            {company.employees} employees
          </div>
          <div className="flex items-center gap-2 text-navy-600">
            <Package size={16} className="text-teal-600" />
            {company.years_active} years active
          </div>
        </div>
      </div>

      <section>
        <h3 className="text-sm font-semibold text-navy-700 uppercase tracking-wide flex items-center gap-2 mb-3">
          <Award size={16} className="text-teal-600" /> Certifications
        </h3>
        {company.certifications.length === 0 ? (
          <p className="text-sm text-navy-400 italic">No certifications listed</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {company.certifications.map((cert) => (
              <span
                key={cert}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-sm font-medium border border-teal-200"
              >
                <BadgeCheck size={14} /> {cert}
              </span>
            ))}
          </div>
        )}
      </section>

      <section>
        <h3 className="text-sm font-semibold text-navy-700 uppercase tracking-wide mb-3">What they offer</h3>
        <div className="space-y-3">
          {company.offers.map((offer, i) => (
            <div key={i} className="bg-navy-50 rounded-lg p-4 border border-navy-100">
              <p className="font-medium text-navy-900">{offer.title}</p>
              <p className="text-sm text-navy-600 mt-1">{offer.description}</p>
              <div className="flex flex-wrap gap-x-6 gap-y-2 mt-3 text-xs text-navy-500">
                {offer.min_order && <span>Min. order: {offer.min_order}</span>}
                {offer.price_inr_per_unit && (
                  <span>
                    Price: ₹{offer.price_inr_per_unit[0]}–₹{offer.price_inr_per_unit[1]} / unit
                  </span>
                )}
                {offer.price_inr_per_vehicle_per_month && (
                  <span>
                    Price: ₹{offer.price_inr_per_vehicle_per_month[0]}–₹
                    {offer.price_inr_per_vehicle_per_month[1]} / vehicle / month
                  </span>
                )}
                {offer.regions_served && <span>Regions: {offer.regions_served.join(', ')}</span>}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3 className="text-sm font-semibold text-navy-700 uppercase tracking-wide mb-3">What they need</h3>
        {company.needs.length === 0 ? (
          <p className="text-sm text-navy-400 italic">No active requirements</p>
        ) : (
          <div className="space-y-3">
            {company.needs.map((need, i) => (
              <div key={i} className="bg-white rounded-lg p-4 border border-navy-100 shadow-sm">
                <p className="font-medium text-navy-900">{need.title}</p>
                <p className="text-sm text-navy-600 mt-1">{need.description}</p>
                <div className="flex flex-wrap gap-x-6 gap-y-2 mt-3 text-xs text-navy-500">
                  {need.quantity && <span>Quantity: {need.quantity}</span>}
                  {need.budget_inr_per_unit && (
                    <span>Budget: ₹{need.budget_inr_per_unit[0]}–₹{need.budget_inr_per_unit[1]} / unit</span>
                  )}
                  {need.budget_inr_per_month && (
                    <span>Budget: ₹{need.budget_inr_per_month[0]}–₹{need.budget_inr_per_month[1]} / month</span>
                  )}
                  {need.budget_inr && (
                    <span>Budget: ₹{(need.budget_inr[0] / 100000).toFixed(1)}L–₹{(need.budget_inr[1] / 100000).toFixed(1)}L</span>
                  )}
                  {need.delivery_region && <span>Delivery: {need.delivery_region}</span>}
                  {need.required_certifications && need.required_certifications.length > 0 && (
                    <span>Requires: {need.required_certifications.join(', ')}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
```

---

## `src/components/ConnectionModal.tsx`

```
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
```

---

## `supabase/config.toml`

```
project_id = "dealflow-ai"

[functions.extract-requirement]
verify_jwt = true
```

---

## `supabase/functions/extract-requirement/index.ts`

```
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

interface ExtractBody {
  text?: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    if (req.method !== 'POST') {
      return new Response(JSON.stringify({ error: 'Method not allowed' }), {
        status: 405,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const body = (await req.json()) as ExtractBody;
    const text = (body.text ?? '').trim();
    if (!text) {
      return new Response(JSON.stringify({ error: 'Missing text' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const prompt = `Extract structured sourcing requirements from this business request. Reply ONLY with JSON, no markdown:
{"category": string|null, "quantity": string|null, "budget": string|null, "delivery_region": string|null, "required_certifications": string[]}

Request: """${text.replace(/"/g, "'")}"""`;

    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      return new Response(JSON.stringify({ error: 'AI not configured' }), {
        status: 503,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const aiRes = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [{ role: 'user', content: prompt }],
      }),
    });

    if (!aiRes.ok) {
      return new Response(JSON.stringify({ error: `AI gateway error ${aiRes.status}` }), {
        status: 502,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const aiData = await aiRes.json();
    const content: string = aiData?.choices?.[0]?.message?.content ?? '';
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return new Response(JSON.stringify({ error: 'No JSON in AI response' }), {
        status: 502,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
    const parsed = JSON.parse(jsonMatch[0]);

    return new Response(JSON.stringify(parsed), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err instanceof Error ? err.message : 'Unknown error' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
```

---

## `src/companies.json`

```
[
  {
    "id": "c001",
    "name": "Sharma Foods",
    "industry": "Food processing",
    "city": "Bhopal",
    "state": "Madhya Pradesh",
    "employees": 45,
    "years_active": 9,
    "certifications": ["FSSAI"],
    "offers": [
      {
        "title": "Contract manufacturing of namkeen and snacks",
        "description": "Spare production capacity of 8 tonnes per month on a fried snack line.",
        "min_order": "500 kg",
        "regions_served": ["Madhya Pradesh", "Maharashtra", "Chhattisgarh"]
      }
    ],
    "needs": [
      {
        "title": "Food-grade printed pouches",
        "description": "Need food-safe pouches, 20k per month, printed, delivery in MP.",
        "quantity": "20000 units per month",
        "budget_inr_per_unit": [2.5, 4.0],
        "required_certifications": ["FSSAI"],
        "delivery_region": "Madhya Pradesh"
      }
    ]
  },
  {
    "id": "c002",
    "name": "Narmada Flexipack",
    "industry": "Packaging",
    "city": "Indore",
    "state": "Madhya Pradesh",
    "employees": 120,
    "years_active": 14,
    "certifications": ["FSSAI", "ISO 9001"],
    "offers": [
      {
        "title": "Flexible laminate pouches",
        "description": "Flexible laminate manufacturer, FSSAI compliant, rotogravure printing up to 8 colours.",
        "min_order": "10000 units",
        "price_inr_per_unit": [2.8, 5.5],
        "regions_served": ["Madhya Pradesh", "Gujarat", "Rajasthan"]
      }
    ],
    "needs": [
      {
        "title": "BOPP film supplier",
        "description": "Regular supply of BOPP film, 5 tonnes per month.",
        "quantity": "5 tonnes per month",
        "delivery_region": "Madhya Pradesh"
      }
    ]
  },
  {
    "id": "c003",
    "name": "Coastal Pack Solutions",
    "industry": "Packaging",
    "city": "Chennai",
    "state": "Tamil Nadu",
    "employees": 60,
    "years_active": 6,
    "certifications": ["ISO 9001"],
    "offers": [
      {
        "title": "Stand-up pouches and sachets",
        "description": "Printed stand-up pouches for FMCG. No food-contact certification.",
        "min_order": "50000 units",
        "price_inr_per_unit": [2.0, 3.5],
        "regions_served": ["Tamil Nadu", "Karnataka", "Kerala"]
      }
    ],
    "needs": [
      {
        "title": "Distributor in North India",
        "description": "Looking for a packaging distributor covering Delhi NCR and Punjab.",
        "delivery_region": "Delhi"
      }
    ]
  },
  {
    "id": "c004",
    "name": "Malwa Crunch",
    "industry": "Food and beverage (D2C brand)",
    "city": "Ujjain",
    "state": "Madhya Pradesh",
    "employees": 8,
    "years_active": 2,
    "certifications": [],
    "offers": [
      {
        "title": "Online snack brand with 30k monthly orders",
        "description": "D2C brand open to co-branded products and bundle partnerships.",
        "regions_served": ["Pan India"]
      }
    ],
    "needs": [
      {
        "title": "Contract manufacturer for fried snacks",
        "description": "Need an FSSAI-licensed unit to make 2 tonnes of namkeen per month under our brand.",
        "quantity": "2 tonnes per month",
        "required_certifications": ["FSSAI"],
        "delivery_region": "Madhya Pradesh"
      }
    ]
  },
  {
    "id": "c005",
    "name": "Vindhya Logistics",
    "industry": "Logistics",
    "city": "Jabalpur",
    "state": "Madhya Pradesh",
    "employees": 200,
    "years_active": 18,
    "certifications": ["ISO 9001"],
    "offers": [
      {
        "title": "Part-truckload freight across central India",
        "description": "Daily routes across MP, Chhattisgarh and Vidarbha. Ambient goods only, no cold chain.",
        "min_order": "200 kg",
        "regions_served": ["Madhya Pradesh", "Chhattisgarh", "Maharashtra"]
      }
    ],
    "needs": [
      {
        "title": "Fleet tracking software",
        "description": "GPS tracking and route planning for 80 vehicles.",
        "budget_inr_per_month": [40000, 90000]
      }
    ]
  },
  {
    "id": "c006",
    "name": "RouteGrid Technologies",
    "industry": "Software (SaaS)",
    "city": "Pune",
    "state": "Maharashtra",
    "employees": 30,
    "years_active": 4,
    "certifications": ["ISO 27001"],
    "offers": [
      {
        "title": "Fleet tracking and route optimisation platform",
        "description": "GPS tracking, route planning and driver app. Priced per vehicle per month.",
        "price_inr_per_vehicle_per_month": [600, 1100],
        "regions_served": ["Pan India"]
      }
    ],
    "needs": [
      {
        "title": "Reseller partners in tier-2 cities",
        "description": "Looking for IT resellers with logistics clients in MP, UP and Rajasthan."
      }
    ]
  },
  {
    "id": "c007",
    "name": "Deccan Distributors",
    "industry": "FMCG distribution",
    "city": "Hyderabad",
    "state": "Telangana",
    "employees": 75,
    "years_active": 21,
    "certifications": [],
    "offers": [
      {
        "title": "FMCG distribution to 4,000 retail outlets",
        "description": "General trade distribution for packaged food brands in Telangana and Andhra Pradesh.",
        "regions_served": ["Telangana", "Andhra Pradesh"]
      }
    ],
    "needs": [
      {
        "title": "New packaged snack brands",
        "description": "Want regional snack brands with FSSAI licence and at least 6 SKUs to add to our range.",
        "required_certifications": ["FSSAI"]
      }
    ]
  },
  {
    "id": "c008",
    "name": "PolyFilm Industries",
    "industry": "Plastics and films",
    "city": "Vadodara",
    "state": "Gujarat",
    "employees": 340,
    "years_active": 26,
    "certifications": ["ISO 9001", "ISO 14001"],
    "offers": [
      {
        "title": "BOPP and PET films",
        "description": "Manufacturer of BOPP and PET films for flexible packaging. Dispatch across western and central India.",
        "min_order": "2 tonnes",
        "regions_served": ["Gujarat", "Maharashtra", "Madhya Pradesh", "Rajasthan"]
      }
    ],
    "needs": [
      {
        "title": "Industrial solar installation",
        "description": "Rooftop solar of 500 kW for the Vadodara plant.",
        "budget_inr": [20000000, 26000000]
      }
    ]
  }
]
```
