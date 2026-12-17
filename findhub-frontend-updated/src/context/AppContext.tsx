import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  findhubApi,
  getStoredSessionMeta,
  getStoredToken,
  setStoredSession,
} from '../api/client';
import { CATEGORIES, FLASH_DEALS, INITIAL_LEADS, INITIAL_LISTINGS } from '../data/mockData';
import { Language, TRANSLATIONS } from '../i18n/translations';
import {
  Category,
  FeatureFlagKey,
  FeatureFlagsMap,
  FlashDeal,
  Lead,
  LeadResponseStatus,
  Listing,
  RankedListing,
  Review,
  UserRole,
} from '../types';
import { rankListingsBestToLast } from '../utils/ranking';

export interface CreateListingPayload {
  Title: string;
  CategoryID: number;
  CategoryType: 'SHOP' | 'RENTAL' | 'SERVICE';
  City: string;
  Locality: string;
  AddressText: string;
  SearchTags?: string[];
  Pincode: string;
  Lat?: number;
  Long?: number;
  DistanceKM?: number;
  Photos?: string[];
  ShopDetails?: {
    BusinessHours: string;
    IsOpenNow: boolean;
    DeliveryAvailable: boolean;
    PaymentOptions: ('UPI' | 'Cash' | 'Card')[];
    ContactPhone: string;
    ContactWhatsApp?: string;
  };
  CatalogItems?: {
    ItemName: string;
    ItemDescription: string;
    Price: number;
    Unit?: string;
    ImageUrl?: string;
    IsAvailable?: boolean;
  }[];
}

interface AppContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (typeof TRANSLATIONS)[Language];
  role: UserRole;
  setRole: (role: UserRole) => void;
  selectedCity: string;
  setSelectedCity: (city: string) => void;
  selectedLocality: string;
  setSelectedLocality: (locality: string) => void;
  categories: Category[];
  flashDeals: FlashDeal[];
  featureFlags: FeatureFlagsMap;
  toggleFeatureFlag: (key: FeatureFlagKey, enabled: boolean) => Promise<void>;
  listings: Listing[];
  rankedActiveListings: RankedListing[];
  leads: Lead[];
  isLoadingData: boolean;
  apiError: string | null;
  refreshData: () => Promise<void>;
  loggedInPhone: string | null;
  setLoggedInPhone: (phone: string | null) => void;
  registerWithPassword: (payload: {
    name: string;
    phone: string;
    email?: string;
    password: string;
    role?: UserRole;
  }) => Promise<{ phone: string; role: UserRole }>;
  loginWithPassword: (
    phoneOrEmail: string,
    password: string
  ) => Promise<{ phone: string; role: UserRole }>;
  logout: () => Promise<void>;
  isOtpModalOpen: boolean;
  setIsOtpModalOpen: (open: boolean) => void;
  isBestDealModalOpen: boolean;
  setIsBestDealModalOpen: (open: boolean) => void;
  isPromoteModalOpen: boolean;
  setIsPromoteModalOpen: (open: boolean) => void;
  bestDealDefaultCategory: number;
  openBestDealForCategory: (categoryId?: number) => void;
  sendOtp: (phone: string, purpose?: 'LOGIN' | 'LEAD') => Promise<{ demoOtp?: string }>;
  verifyOtp: (
    phone: string,
    otp: string,
    roleOverride?: UserRole
  ) => Promise<{ phone: string; role: UserRole }>;
  addLead: (
    lead: Omit<Lead, 'LeadID' | 'CreatedAt' | 'LeadStatus' | 'ResponseStatus'> & {
      City?: string;
      Otp?: string;
    }
  ) => Promise<void>;
  updateLeadStatus: (leadId: string, status: LeadResponseStatus) => Promise<void>;
  addListing: (listing: CreateListingPayload | Listing) => Promise<Listing | null>;
  updateListing: (listingId: string, payload: Partial<CreateListingPayload>) => Promise<Listing | null>;
  deleteListing: (listingId: string) => Promise<boolean>;
  approveListing: (listingId: string, grantTrustBadge: boolean) => Promise<void>;
  suspendListing: (listingId: string) => Promise<void>;
  addReview: (
    listingId: string,
    review: Omit<Review, 'ReviewID' | 'CreatedAt' | 'ListingID'>
  ) => Promise<boolean>;
  replyToReview: (listingId: string, reviewId: string, replyText: string) => Promise<void>;
  toggleFlagReview: (reviewId: string) => Promise<void>;
  trackEvent: (listingId: string, event: 'views' | 'callClicks' | 'whatsappClicks' | 'mapClicks') => void;
  uploadImage: (dataUrl: string, folder?: 'listings' | 'catalog' | 'reviews' | 'kyc') => Promise<string | null>;
  submitPromotion: (payload: {
    planId: 'spotlight' | 'search-top' | 'lead-pack';
    shopName: string;
    phone: string;
    locality: string;
    listingId?: string;
  }) => Promise<boolean>;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const DEFAULT_FLAGS: FeatureFlagsMap = {
  rentals_module: true,
  b2b_rfq: false,
  voice_search: true,
  sponsored_banner: true,
};

const DEMO_PHONE_FOR_ROLE: Record<UserRole, string> = {
  Consumer: '9842211111',
  Shopkeeper: '9842211022',
  Owner: '9842055100',
  Admin: '9000000001',
};

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const storedMeta = getStoredSessionMeta();
  const [language, setLanguage] = useState<Language>('en');
  const [role, setRoleState] = useState<UserRole>(
    (storedMeta.role as UserRole) || 'Consumer'
  );
  const [selectedCity, setSelectedCity] = useState('Coimbatore');
  const [selectedLocality, setSelectedLocality] = useState('Coimbatore South');
  const [categories, setCategories] = useState<Category[]>(CATEGORIES);
  const [flashDeals, setFlashDeals] = useState<FlashDeal[]>(FLASH_DEALS);
  const [featureFlags, setFeatureFlags] = useState<FeatureFlagsMap>(DEFAULT_FLAGS);
  const [listings, setListings] = useState<Listing[]>(INITIAL_LISTINGS);
  const [leads, setLeads] = useState<Lead[]>(INITIAL_LEADS);
  const [isLoadingData, setIsLoadingData] = useState(true);
  const [apiError, setApiError] = useState<string | null>(null);
  const [loggedInPhone, setLoggedInPhone] = useState<string | null>(storedMeta.phone);
  const [isOtpModalOpen, setIsOtpModalOpen] = useState(false);
  const [isBestDealModalOpen, setIsBestDealModalOpen] = useState(false);
  const [isPromoteModalOpen, setIsPromoteModalOpen] = useState(false);
  const [bestDealDefaultCategory, setBestDealDefaultCategory] = useState<number>(1);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  }, []);

  const refreshBackendData = useCallback(async (tokenOverride?: string | null) => {
    setIsLoadingData(true);
    try {
      const [listingsRes, categoriesRes, leadsRes, dealsRes, flagsRes] = await Promise.all([
        findhubApi.getListings('status=ALL', tokenOverride),
        findhubApi.getCategories(tokenOverride),
        findhubApi.getLeads(tokenOverride),
        findhubApi.getDeals(tokenOverride),
        findhubApi.getFlags(tokenOverride),
      ]);

      if (Array.isArray(listingsRes.listings)) setListings(listingsRes.listings);
      if (Array.isArray(categoriesRes.categories)) setCategories(categoriesRes.categories);
      if (Array.isArray(leadsRes.leads)) setLeads(leadsRes.leads);
      if (Array.isArray(dealsRes.deals)) setFlashDeals(dealsRes.deals);
      if (flagsRes.flags) {
        setFeatureFlags((prev) => ({ ...prev, ...flagsRes.flags }));
      }
      setApiError(null);
    } catch (err) {
      setApiError(err instanceof Error ? err.message : 'Backend unavailable');
      // Keep fallback data if backend is offline
    } finally {
      setIsLoadingData(false);
    }
  }, []);

  useEffect(() => {
    refreshBackendData();
  }, [refreshBackendData]);

  // Real-time SSE lead stream
  useEffect(() => {
    if (typeof EventSource === 'undefined') return;
    const es = new EventSource('/api/leads/stream');
    es.addEventListener('lead:new', (evt) => {
      try {
        const data = JSON.parse((evt as MessageEvent).data);
        if (data?.lead) {
          setLeads((prev) => {
            if (prev.some((l) => l.LeadID === data.lead.LeadID)) return prev;
            return [data.lead, ...prev];
          });
        }
      } catch {
        // ignore malformed SSE event
      }
    });
    es.addEventListener('lead:status', (evt) => {
      try {
        const data = JSON.parse((evt as MessageEvent).data);
        if (data?.lead) {
          setLeads((prev) =>
            prev.map((l) => (l.LeadID === data.lead.LeadID ? data.lead : l))
          );
        }
      } catch {
        // ignore malformed SSE event
      }
    });
    return () => es.close();
  }, []);

  const ensureRoleSession = useCallback(
    async (targetRole: UserRole): Promise<string | null> => {
      const currentMeta = getStoredSessionMeta();
      const currentToken = getStoredToken();
      if (currentToken && currentMeta.role === targetRole) {
        return currentToken;
      }

      const phone = loggedInPhone || DEMO_PHONE_FOR_ROLE[targetRole];
      try {
        const res = await findhubApi.verifyOtp(
          { phone, otp: '1234', role: targetRole },
          null
        );
        if (res.token && res.user) {
          setStoredSession(res.token, res.user.Role, res.user.Phone);
          setLoggedInPhone(res.user.Phone);
          return res.token;
        }
        return currentToken;
      } catch {
        return currentToken;
      }
    },
    [loggedInPhone]
  );

  const setRole = useCallback(
    (nextRole: UserRole) => {
      setRoleState(nextRole);
      ensureRoleSession(nextRole).then((tok) => {
        refreshBackendData(tok);
      });
    },
    [ensureRoleSession, refreshBackendData]
  );

  const sendOtp = async (phone: string, purpose: 'LOGIN' | 'LEAD' = 'LOGIN') => {
    const res = await findhubApi.sendOtp(phone, purpose);
    return { demoOtp: res.demoOtp };
  };

  const verifyOtp = async (phone: string, otp: string, roleOverride?: UserRole) => {
    const requestedRole = roleOverride || role;
    const res = await findhubApi.verifyOtp({
      phone,
      otp,
      purpose: 'LOGIN',
      role: requestedRole,
    });

    if (res.token && res.user) {
      setStoredSession(res.token, res.user.Role, res.user.Phone);
      setLoggedInPhone(res.user.Phone);
      setRoleState(res.user.Role);
      await refreshBackendData(res.token);
      return { phone: res.user.Phone, role: res.user.Role };
    }
    return { phone, role: requestedRole };
  };

  const registerWithPassword = async (payload: {
    name: string;
    phone: string;
    email?: string;
    password: string;
    role?: UserRole;
  }) => {
    const res = await findhubApi.register(payload);
    setStoredSession(res.token, res.user.Role, res.user.Phone);
    setLoggedInPhone(res.user.Phone);
    setRoleState(res.user.Role);
    await refreshBackendData(res.token);
    showToast('Account registered successfully!');
    return { phone: res.user.Phone, role: res.user.Role };
  };

  const loginWithPassword = async (phoneOrEmail: string, password: string) => {
    const res = await findhubApi.login({ phoneOrEmail, password });
    setStoredSession(res.token, res.user.Role, res.user.Phone);
    setLoggedInPhone(res.user.Phone);
    setRoleState(res.user.Role);
    await refreshBackendData(res.token);
    showToast('Signed in successfully!');
    return { phone: res.user.Phone, role: res.user.Role };
  };

  const logout = async () => {
    try {
      await findhubApi.logout();
    } catch {
      // ignore offline logout errors
    }
    setStoredSession(null, null, null);
    setLoggedInPhone(null);
    setRoleState('Consumer');
    await refreshBackendData(null);
    showToast('Logged out');
  };

  const rankedActiveListings = useMemo(() => {
    const active = listings.filter((l) => l.ListingStatus === 'ACTIVE');
    return rankListingsBestToLast(active);
  }, [listings]);

  const openBestDealForCategory = (categoryId?: number) => {
    if (categoryId) setBestDealDefaultCategory(categoryId);
    setIsBestDealModalOpen(true);
  };

  const addLead = async (
    leadInput: Omit<Lead, 'LeadID' | 'CreatedAt' | 'LeadStatus' | 'ResponseStatus'> & {
      City?: string;
      Otp?: string;
    }
  ) => {
    const res = await findhubApi.createLead({
      CustomerName: leadInput.CustomerName,
      CategoryID: leadInput.CategoryID,
      RequirementText: leadInput.RequirementText,
      City: leadInput.City || selectedCity,
      Locality: leadInput.Locality || selectedLocality,
      ContactPhone: leadInput.ContactPhone,
      Otp: leadInput.Otp || '1234',
    });
    setLeads((prev) => {
      if (prev.some((l) => l.LeadID === res.lead.LeadID)) return prev;
      return [res.lead, ...prev];
    });
  };

  const updateLeadStatus = async (leadId: string, status: LeadResponseStatus) => {
    try {
      const token = await ensureRoleSession(
        role === 'Admin' || role === 'Owner' ? role : 'Shopkeeper'
      );
      const res = await findhubApi.updateLeadStatus(leadId, status, token);
      setLeads((prev) => prev.map((l) => (l.LeadID === leadId ? res.lead : l)));
      showToast(`Lead marked as ${status}`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to update lead status');
    }
  };

  const addListing = async (listingInput: CreateListingPayload | Listing) => {
    try {
      const res = await findhubApi.createListing(listingInput);
      setListings((prev) => [res.listing, ...prev]);
      showToast('Listing submitted for Admin verification!');
      return res.listing;
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to submit listing');
      return null;
    }
  };

  const updateListing = async (
    listingId: string,
    payload: Partial<CreateListingPayload>
  ) => {
    try {
      const token = await ensureRoleSession(
        role === 'Admin' || role === 'Owner' ? role : 'Shopkeeper'
      );
      const res = await findhubApi.updateListing(listingId, payload, token);
      setListings((prev) => prev.map((l) => (l.ListingID === listingId ? res.listing : l)));
      showToast('Listing updated!');
      return res.listing;
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to update listing');
      return null;
    }
  };

  const deleteListing = async (listingId: string) => {
    try {
      const token = await ensureRoleSession(
        role === 'Admin' || role === 'Owner' ? role : 'Shopkeeper'
      );
      await findhubApi.deleteListing(listingId, token);
      setListings((prev) => prev.filter((l) => l.ListingID !== listingId));
      showToast('Listing deleted');
      return true;
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to delete listing');
      return false;
    }
  };

  const approveListing = async (listingId: string, grantTrustBadge: boolean) => {
    try {
      const token = await ensureRoleSession('Admin');
      const res = await findhubApi.approveListing(listingId, grantTrustBadge, token);
      setListings((prev) => prev.map((l) => (l.ListingID === listingId ? res.listing : l)));
      showToast('Listing approved & Verified badge granted!');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Admin authorization failed');
    }
  };

  const suspendListing = async (listingId: string) => {
    try {
      const token = await ensureRoleSession('Admin');
      const res = await findhubApi.suspendListing(listingId, token);
      setListings((prev) => prev.map((l) => (l.ListingID === listingId ? res.listing : l)));
      showToast('Listing suspended');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to suspend listing');
    }
  };

  const addReview = async (
    listingId: string,
    reviewInput: Omit<Review, 'ReviewID' | 'CreatedAt' | 'ListingID'>
  ) => {
    try {
      const res = await findhubApi.addReview(listingId, reviewInput);
      setListings((prev) => prev.map((l) => (l.ListingID === listingId ? res.listing : l)));
      showToast('Review published! Bayesian rank score updated.');
      return true;
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Could not submit review');
      return false;
    }
  };

  const replyToReview = async (listingId: string, reviewId: string, replyText: string) => {
    try {
      const token = await ensureRoleSession(
        role === 'Admin' || role === 'Owner' ? role : 'Shopkeeper'
      );
      const res = await findhubApi.replyToReview(listingId, reviewId, replyText, token);
      setListings((prev) => prev.map((l) => (l.ListingID === listingId ? res.listing : l)));
      showToast('Owner reply posted!');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Could not post reply');
    }
  };

  const toggleFlagReview = async (reviewId: string) => {
    try {
      const token = await ensureRoleSession('Admin');
      const res = await findhubApi.toggleFlagReview(reviewId, token);
      setListings((prev) =>
        prev.map((l) => ({
          ...l,
          Reviews: l.Reviews.map((r) =>
            r.ReviewID === reviewId ? { ...r, IsFlagged: res.isFlagged } : r
          ),
        }))
      );
      showToast(res.isFlagged ? 'Review flagged for audit' : 'Review flag cleared');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to update review flag');
    }
  };

  const toggleFeatureFlag = async (key: FeatureFlagKey, enabled: boolean) => {
    setFeatureFlags((prev) => ({ ...prev, [key]: enabled }));
    try {
      const token = await ensureRoleSession('Admin');
      await findhubApi.toggleFeatureFlag(key, enabled, token);
      showToast(`Feature flag "${key}" ${enabled ? 'enabled' : 'disabled'}`);
    } catch (err) {
      setFeatureFlags((prev) => ({ ...prev, [key]: !enabled }));
      showToast(err instanceof Error ? err.message : 'Failed to update feature flag');
    }
  };

  const trackEvent = (
    listingId: string,
    event: 'views' | 'callClicks' | 'whatsappClicks' | 'mapClicks'
  ) => {
    setListings((prev) =>
      prev.map((l) =>
        l.ListingID === listingId
          ? { ...l, Analytics: { ...l.Analytics, [event]: l.Analytics[event] + 1 } }
          : l
      )
    );
    findhubApi.trackEvent(listingId, event).catch(() => {});
  };

  const uploadImage = async (
    dataUrl: string,
    folder: 'listings' | 'catalog' | 'reviews' | 'kyc' = 'listings'
  ) => {
    try {
      const res = await findhubApi.uploadImage(dataUrl, folder);
      return res.url;
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Image upload failed');
      return null;
    }
  };

  const submitPromotion = async (payload: {
    planId: 'spotlight' | 'search-top' | 'lead-pack';
    shopName: string;
    phone: string;
    locality: string;
    listingId?: string;
  }) => {
    try {
      await findhubApi.createPromotion(payload);
      showToast('Promotion request received! Our local ad team will activate your slot.');
      return true;
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Could not reserve promotion slot');
      return false;
    }
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        t: TRANSLATIONS[language],
        role,
        setRole,
        selectedCity,
        setSelectedCity,
        selectedLocality,
        setSelectedLocality,
        categories,
        flashDeals,
        featureFlags,
        toggleFeatureFlag,
        listings,
        rankedActiveListings,
        leads,
        isLoadingData,
        apiError,
        refreshData: () => refreshBackendData(),
        loggedInPhone,
        setLoggedInPhone,
        registerWithPassword,
        loginWithPassword,
        logout,
        isOtpModalOpen,
        setIsOtpModalOpen,
        isBestDealModalOpen,
        setIsBestDealModalOpen,
        isPromoteModalOpen,
        setIsPromoteModalOpen,
        bestDealDefaultCategory,
        openBestDealForCategory,
        sendOtp,
        verifyOtp,
        addLead,
        updateLeadStatus,
        addListing,
        updateListing,
        deleteListing,
        approveListing,
        suspendListing,
        addReview,
        replyToReview,
        toggleFlagReview,
        trackEvent,
        uploadImage,
        submitPromotion,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
