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
