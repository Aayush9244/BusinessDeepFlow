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
