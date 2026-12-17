export type UserRole = 'Consumer' | 'Shopkeeper' | 'Owner' | 'Admin';

export type CategoryType = 'SHOP' | 'RENTAL' | 'SERVICE';

export type ListingStatus = 'DRAFT' | 'PENDING' | 'ACTIVE' | 'SUSPENDED';

export type LeadStatus = 'BROADCASTED' | 'CLOSED' | 'EXPIRED';

export type LeadResponseStatus = 'PENDING' | 'VIEWED' | 'QUOTED' | 'DECLINED';

export interface Category {
  CategoryID: number;
  CategoryName: string;
  CategorySlug: string;
  ParentCategoryID: number | null;
  IconName: string;
  DisplayOrder: number;
  SubCategories?: string[];
  ListingCount?: number;
}

export interface CatalogItem {
  ItemID: string;
  ListingID: string;
  ItemName: string;
  ItemDescription: string;
  Price: number;
  Unit?: string;
  ImageUrl: string;
  IsAvailable: boolean;
}

export interface Review {
  ReviewID: string;
  ListingID: string;
  UserName: string;
  RatingOverall: number;
  RatingQuality: number;
  RatingPricing: number;
  RatingService: number;
  ReviewText: string;
  OwnerReplyText?: string;
  PhotoUrl?: string;
  IsFlagged?: boolean;
  CreatedAt: string;
}

export type FeatureFlagKey =
  | 'rentals_module'
  | 'b2b_rfq'
  | 'voice_search'
  | 'sponsored_banner';

export type FeatureFlagsMap = Record<FeatureFlagKey, boolean>;

export interface ShopDetails {
  BusinessHours: string;
  IsOpenNow: boolean;
  DeliveryAvailable: boolean;
  PaymentOptions: ('UPI' | 'Cash' | 'Card')[];
  ContactPhone: string;
  ContactWhatsApp: string;
}

export interface RentalDetails {
  IsDirectOwner: boolean;
  MonthlyRent: number;
  SecurityDeposit: number;
  BHKType: '1RK' | '1BHK' | '2BHK' | '3BHK' | 'PG';
  FurnishingStatus: 'FULL' | 'SEMI' | 'NONE';
  PreferredTenants: 'FAMILY' | 'BACHELORS' | 'ANY';
  IsAvailable: boolean;
  NeighborhoodScore: number;
  NearbyHighlights: string[];
}

export interface Listing {
  ListingID: string;
  OwnerID: string;
  CategoryID: number;
  CategoryName: string;
  CategorySlug: string;
  CategoryType: CategoryType;
  Title: string;
  Slug: string;
  City: string;
  Locality: string;
  AddressText: string;
  SearchTags: string[];
  Pincode: string;
  Lat: number;
  Long: number;
  DistanceKM: number;
  RatingAvg: number;
  ReviewCount: number;
  ProfileCompleteness: number; // 0.0 to 1.0
  IsVerified: boolean;
  TrustBadge: boolean;
  ListingStatus: ListingStatus;
  Photos: string[];
  ShopDetails?: ShopDetails;
  RentalDetails?: RentalDetails;
  CatalogItems: CatalogItem[];
  Reviews: Review[];
  Analytics: {
    views: number;
    callClicks: number;
    whatsappClicks: number;
    mapClicks: number;
  };
}

export interface RankBreakdown {
  bayesianRating: number;
  distanceScore: number;
  completenessContribution: number;
  verificationBonus: number;
  finalScore: number;
}

export interface RankedListing extends Listing {
  rankPosition: number;
  rankBreakdown: RankBreakdown;
}

export interface Lead {
  LeadID: string;
  CustomerName: string;
  CategoryID: number;
  CategoryName: string;
  RequirementText: string;
  Locality: string;
  ContactPhone: string;
  LeadStatus: LeadStatus;
  ResponseStatus: LeadResponseStatus;
  AssignedCount: number;
  CreatedAt: string;
}

export interface FlashDeal {
  id: string;
  title: string;
  businessName: string;
  listingSlug: string;
  discountBadge: string;
  locality: string;
  validUntil: string;
  code: string;
}
