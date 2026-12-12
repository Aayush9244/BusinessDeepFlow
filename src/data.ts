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
