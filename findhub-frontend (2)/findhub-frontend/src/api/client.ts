import {
  Category,
  FeatureFlagKey,
  FeatureFlagsMap,
  FlashDeal,
  Lead,
  LeadResponseStatus,
  Listing,
  Review,
  UserRole,
} from '../types';

const TOKEN_STORAGE_KEY = 'findhub_auth_token';
const ROLE_STORAGE_KEY = 'findhub_user_role';
const PHONE_STORAGE_KEY = 'findhub_user_phone';

export function getStoredToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function setStoredSession(token: string | null, role?: string | null, phone?: string | null) {
  try {
    if (token) localStorage.setItem(TOKEN_STORAGE_KEY, token);
    else localStorage.removeItem(TOKEN_STORAGE_KEY);

    if (role) localStorage.setItem(ROLE_STORAGE_KEY, role);
    else if (token === null) localStorage.removeItem(ROLE_STORAGE_KEY);

    if (phone) localStorage.setItem(PHONE_STORAGE_KEY, phone);
    else if (token === null) localStorage.removeItem(PHONE_STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
}

export function getStoredSessionMeta(): { role: string | null; phone: string | null } {
  try {
    return {
      role: localStorage.getItem(ROLE_STORAGE_KEY),
      phone: localStorage.getItem(PHONE_STORAGE_KEY),
    };
  } catch {
    return { role: null, phone: null };
  }
}

export async function apiFetch<T = unknown>(
  path: string,
  options: RequestInit = {},
  tokenOverride?: string | null
): Promise<T> {
  const token = tokenOverride !== undefined ? tokenOverride : getStoredToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(path, {
    ...options,
    headers,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message =
      (data && typeof data.message === 'string' && data.message) ||
      `Request failed (${res.status})`;
    throw new Error(message);
  }
  return data as T;
}

export interface AuthResponse {
  token: string;
  user: {
    UserID: string;
    Name: string;
    Phone: string;
    Email?: string;
    Role: UserRole;
  };
}

export const findhubApi = {
  health: () => apiFetch<{ status: string; activeListings: number }>('/api/health'),

  register: (payload: {
    name: string;
    phone: string;
    email?: string;
    password: string;
    role?: UserRole;
  }) =>
    apiFetch<AuthResponse>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  login: (payload: { phoneOrEmail: string; password: string }) =>
    apiFetch<AuthResponse>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  logout: () => apiFetch<{ message: string }>('/api/auth/logout', { method: 'POST' }),

  me: (tokenOverride?: string | null) =>
    apiFetch<{ user: AuthResponse['user'] }>('/api/auth/me', {}, tokenOverride),

  sendOtp: (phone: string, purpose: 'LOGIN' | 'LEAD' = 'LOGIN') =>
    apiFetch<{ demoOtp?: string; message?: string }>('/api/auth/otp/send', {
      method: 'POST',
      body: JSON.stringify({ phone, purpose }),
    }),

  verifyOtp: (
    payload: { phone: string; otp: string; purpose?: 'LOGIN' | 'LEAD'; role?: UserRole },
    tokenOverride?: string | null
  ) =>
    apiFetch<Partial<AuthResponse> & { phone?: string }>(
      '/api/auth/otp/verify',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      },
      tokenOverride
    ),

  getListings: (query = 'status=ALL', tokenOverride?: string | null) =>
    apiFetch<{ listings: Listing[]; total?: number }>(`/api/listings?${query}`, {}, tokenOverride),

  getListing: (slugOrId: string) =>
    apiFetch<{ listing: Listing }>(`/api/listings/${encodeURIComponent(slugOrId)}`),

  createListing: (payload: unknown, tokenOverride?: string | null) =>
    apiFetch<{ listing: Listing }>(
      '/api/listings',
      { method: 'POST', body: JSON.stringify(payload) },
      tokenOverride
    ),

  updateListing: (id: string, payload: unknown, tokenOverride?: string | null) =>
    apiFetch<{ listing: Listing }>(
      `/api/listings/${id}`,
      { method: 'PATCH', body: JSON.stringify(payload) },
      tokenOverride
    ),

  deleteListing: (id: string, tokenOverride?: string | null) =>
    apiFetch<{ message: string; listingId: string }>(
      `/api/listings/${id}`,
      { method: 'DELETE' },
      tokenOverride
    ),

  trackEvent: (
    listingId: string,
    event: 'views' | 'callClicks' | 'whatsappClicks' | 'mapClicks'
  ) =>
    apiFetch(`/api/listings/${listingId}/events`, {
      method: 'POST',
      body: JSON.stringify({ event }),
    }),

  getCategories: (tokenOverride?: string | null) =>
    apiFetch<{ categories: Category[] }>('/api/categories', {}, tokenOverride),

  getLeads: (tokenOverride?: string | null) =>
    apiFetch<{ leads: Lead[] }>('/api/leads', {}, tokenOverride),

  createLead: (payload: unknown) =>
    apiFetch<{ lead: Lead }>('/api/leads', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  updateLeadStatus: (
    leadId: string,
    ResponseStatus: LeadResponseStatus,
    tokenOverride?: string | null
  ) =>
    apiFetch<{ lead: Lead }>(
      `/api/leads/${leadId}/status`,
      { method: 'PATCH', body: JSON.stringify({ ResponseStatus }) },
      tokenOverride
    ),

  addReview: (
    listingId: string,
    review: Omit<Review, 'ReviewID' | 'CreatedAt' | 'ListingID'>
  ) =>
    apiFetch<{ listing: Listing }>(`/api/listings/${listingId}/reviews`, {
      method: 'POST',
      body: JSON.stringify(review),
    }),

  replyToReview: (
    listingId: string,
    reviewId: string,
    OwnerReplyText: string,
    tokenOverride?: string | null
  ) =>
    apiFetch<{ listing: Listing }>(
      `/api/listings/${listingId}/reviews/${reviewId}/reply`,
      { method: 'POST', body: JSON.stringify({ OwnerReplyText }) },
      tokenOverride
    ),

  getDeals: (tokenOverride?: string | null) =>
    apiFetch<{ deals: FlashDeal[] }>('/api/deals', {}, tokenOverride),

  getFlags: (tokenOverride?: string | null) =>
    apiFetch<{ flags: Partial<FeatureFlagsMap> }>('/api/flags', {}, tokenOverride),

  uploadImage: (
    dataUrl: string,
    folder: 'listings' | 'catalog' | 'reviews' | 'kyc' = 'listings'
  ) =>
    apiFetch<{ url: string }>('/api/uploads', {
      method: 'POST',
      body: JSON.stringify({ dataUrl, folder }),
    }),

  createPromotion: (payload: {
    planId: 'spotlight' | 'search-top' | 'lead-pack';
    shopName: string;
    phone: string;
    locality: string;
    listingId?: string;
  }) =>
    apiFetch('/api/promotions', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  approveListing: (
    listingId: string,
    grantTrustBadge: boolean,
    tokenOverride?: string | null
  ) =>
    apiFetch<{ listing: Listing }>(
      `/api/admin/listings/${listingId}/approve`,
      { method: 'POST', body: JSON.stringify({ grantTrustBadge }) },
      tokenOverride
    ),

  suspendListing: (listingId: string, tokenOverride?: string | null) =>
    apiFetch<{ listing: Listing }>(
      `/api/admin/listings/${listingId}/suspend`,
      { method: 'POST', body: '{}' },
      tokenOverride
    ),

  toggleFlagReview: (reviewId: string, tokenOverride?: string | null) =>
    apiFetch<{ isFlagged: boolean }>(
      `/api/admin/reviews/${reviewId}/flag`,
      { method: 'PATCH', body: '{}' },
      tokenOverride
    ),

  toggleFeatureFlag: (
    key: FeatureFlagKey,
    enabled: boolean,
    tokenOverride?: string | null
  ) =>
    apiFetch(
      `/api/admin/flags/${key}`,
      { method: 'PATCH', body: JSON.stringify({ enabled }) },
      tokenOverride
    ),
};
