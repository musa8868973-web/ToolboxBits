const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const url = `${API_BASE}${path}`;
  const res = await fetch(url, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers || {}),
    },
  });
  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const err = await res.json();
      if (err?.error) message = err.error;
    } catch {
      // ignore non-JSON error
    }
    throw new Error(message);
  }
  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

export interface Category {
  id: string;
  name: string;
}

export interface ToolSummary {
  slug: string;
  title: string;
  shortDescription: string;
  icon: string;
  category: string;
  keywords: string[];
}

export interface ToolFaq {
  q: string;
  a: string;
}

export interface ToolDetail extends ToolSummary {
  h1: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  howTo: string[];
  faqs: ToolFaq[];
  seoText: string[];
  related: string[];
}

export interface ToolSeoResponse {
  title: string;
  description: string;
  canonical: string;
  jsonLd: unknown[];
}

export interface ToolPageResponse {
  tool: ToolDetail;
  related: ToolSummary[];
  seo: ToolSeoResponse;
}

export interface CurrencyItem {
  code: string;
  name: string;
  pinned: boolean;
}

export interface CurrenciesResponse {
  pinned: CurrencyItem[];
  currencies: CurrencyItem[];
  updatedAt: string;
}

export interface ConvertResponse {
  from: string;
  to: string;
  amount: number;
  rate: number;
  result: number;
  updatedAt: string;
  stale?: boolean;
}

export interface RatesResponse {
  base: string;
  rates: Record<string, number>;
  updatedAt: string;
  stale?: boolean;
  source?: string;
}

export interface ContactPayload {
  name: string;
  email: string;
  message: string;
  website?: string;
}

export const api = {
  health: () => request<{ status: string; time: string }>('/api/health'),
  getCategories: () => request<{ categories: Category[] }>('/api/categories'),
  getTools: (q = '', category = '') => {
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (category) params.set('category', category);
    const qs = params.toString();
    return request<{ tools: ToolSummary[] }>(`/api/tools${qs ? `?${qs}` : ''}`);
  },
  getTool: (slug: string) => request<ToolPageResponse>(`/api/tools/${encodeURIComponent(slug)}`),
  getHomeSeo: () => request<ToolSeoResponse>('/api/seo/home'),
  getCurrencies: () => request<CurrenciesResponse>('/api/currency/currencies'),
  getRates: (base: string) => request<RatesResponse>(`/api/currency/rates?base=${encodeURIComponent(base)}`),
  convertCurrency: (from: string, to: string, amount: number) =>
    request<ConvertResponse>(
      `/api/currency/convert?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&amount=${encodeURIComponent(String(amount))}`
    ),
  sendContact: (payload: ContactPayload) =>
    request<{ ok: boolean; message?: string }>('/api/contact', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  hitStat: (slug: string) =>
    request<void>('/api/stats/hit', {
      method: 'POST',
      body: JSON.stringify({ slug }),
    }).catch(() => undefined),
  getPopular: () => request<{ popular: { slug: string; count: number }[] }>('/api/stats/popular'),
};
