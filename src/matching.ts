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
