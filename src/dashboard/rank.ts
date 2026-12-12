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
