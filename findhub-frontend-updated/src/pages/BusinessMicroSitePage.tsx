import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  BadgeCheck,
  CheckCircle2,
  Clock,
  CreditCard,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Sparkles,
  Star,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RankedListing } from '../types';

export function BusinessMicroSitePage() {
  const { slug } = useParams();
  const {
    rankedActiveListings,
    listings,
    openBestDealForCategory,
    addReview,
    trackEvent,
    showToast,
  } = useApp();

  const listing =
    rankedActiveListings.find((l) => l.Slug === slug) ||
    listings.find((l) => l.Slug === slug);

  const [activeTab, setActiveTab] = useState<'overview' | 'reviews' | 'info'>('overview');
  const [reviewerName, setReviewerName] = useState('');
  const [ratingOverall, setRatingOverall] = useState(5);
  const [ratingQuality, setRatingQuality] = useState(5);
  const [ratingPricing, setRatingPricing] = useState(5);
  const [ratingService, setRatingService] = useState(5);
  const [reviewText, setReviewText] = useState('');

  useEffect(() => {
    if (listing) {
      trackEvent(listing.ListingID, 'views');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  if (!listing) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h2 className="font-display text-2xl font-bold text-slate-900">Listing not found</h2>
        <Link to="/search" className="mt-4 inline-block text-sm font-semibold text-blue-600">
          ← Back to Search
        </Link>
      </div>
    );
  }

  const rankNum = 'rankPosition' in listing ? (listing as RankedListing).rankPosition : 1;

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await addReview(listing.ListingID, {
      UserName: reviewerName || 'Verified Local User',
      RatingOverall: ratingOverall,
      RatingQuality: ratingQuality,
      RatingPricing: ratingPricing,
      RatingService: ratingService,
      ReviewText: reviewText,
    });
    if (ok) {
      setReviewerName('');
      setReviewText('');
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 pb-24 sm:px-6">
      <Link
        to="/search"
        className="mb-4 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-600"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Search Results
      </Link>

      {/* Micro-Site Hero Header */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="grid gap-2 sm:grid-cols-3">
          <div className="h-56 sm:col-span-2 sm:h-72">
            <img
              src={listing.Photos[0]}
              alt={listing.Title}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="hidden h-72 sm:block">
            <img
              src={listing.Photos[1] || listing.Photos[0]}
              alt={listing.Title}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-lg bg-amber-400 px-2.5 py-0.5 text-xs font-extrabold text-slate-950">
              #{rankNum} Best-to-Last in {listing.Locality}
            </span>
            {listing.IsVerified && (
              <span className="inline-flex items-center gap-1 rounded-lg bg-green-50 px-2.5 py-0.5 text-xs font-semibold text-green-700">
                <BadgeCheck className="h-4 w-4" />
                Verified Business
              </span>
            )}
            {listing.TrustBadge && (
              <span className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700">
                <Award className="h-4 w-4" />
                Trust Stamp
              </span>
            )}
          </div>

          <div className="mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
            <div>
              <h1 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                {listing.Title}
              </h1>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-600">
                <MapPin className="h-4 w-4 shrink-0 text-blue-600" />
                {listing.AddressText} ({listing.DistanceKM} km away)
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1 font-medium text-green-700">
                  <Clock className="h-3.5 w-3.5" />
                  {listing.ShopDetails?.IsOpenNow ? 'Open Now' : 'Closed'} •{' '}
                  {listing.ShopDetails?.BusinessHours}
                </span>
                <span className="inline-flex items-center gap-1">
                  <CreditCard className="h-3.5 w-3.5 text-slate-400" />
                  Accepts: {listing.ShopDetails?.PaymentOptions.join(', ')}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-600 text-base font-extrabold text-white">
                {listing.RatingAvg.toFixed(1)}
              </div>
              <div>
                <div className="flex items-center gap-0.5 text-amber-400">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <div className="text-xs font-medium text-slate-600">
                  {listing.ReviewCount} verified ratings
                </div>
              </div>
            </div>
          </div>

          {/* One-Tap Action Bar */}
          <div className="mt-5 flex flex-wrap gap-2.5 border-t border-slate-100 pt-4">
            <button
              onClick={() => {
                trackEvent(listing.ListingID, 'callClicks');
                showToast(`Calling ${listing.ShopDetails?.ContactPhone}`);
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
            >
              <Phone className="h-4 w-4" />
              Call {listing.ShopDetails?.ContactPhone}
            </button>
            <button
              onClick={() => {
                trackEvent(listing.ListingID, 'whatsappClicks');
                showToast(`Opening WhatsApp chat with ${listing.Title}`);
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-600"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </button>
            <button
              onClick={() => {
                trackEvent(listing.ListingID, 'mapClicks');
                showToast('Opening Google Maps / OpenStreetMap directions');
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Navigation className="h-4 w-4" />
              Directions
            </button>
            <button
              onClick={() => openBestDealForCategory(listing.CategoryID)}
              className="ml-auto inline-flex items-center gap-2 rounded-xl bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-600"
            >
              <Sparkles className="h-4 w-4" />
              Get Best Deal
            </button>
          </div>
        </div>
      </div>

      {/* Rental Neighborhood Score Card (if Rental) */}
      {listing.RentalDetails && (
        <div className="mt-6 rounded-2xl border border-blue-200 bg-blue-50/70 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
                Rental Property Details
              </span>
              <h3 className="mt-1 font-display text-lg font-bold text-slate-900">
                ₹{listing.RentalDetails.MonthlyRent.toLocaleString()}/month • Deposit ₹
                {listing.RentalDetails.SecurityDeposit.toLocaleString()}
              </h3>
              <p className="text-xs text-slate-600">
                {listing.RentalDetails.BHKType} • {listing.RentalDetails.FurnishingStatus}{' '}
                Furnished • Preferred: {listing.RentalDetails.PreferredTenants}
              </p>
            </div>
            <div className="rounded-xl bg-white px-4 py-2.5 text-center shadow-sm">
              <div className="text-xs text-slate-500">Neighborhood Score</div>
              <div className="font-display text-xl font-extrabold text-green-600">
                {listing.RentalDetails.NeighborhoodScore}/10
              </div>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {listing.RentalDetails.NearbyHighlights.map((h) => (
              <span
                key={h}
                className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-xs font-medium text-slate-700"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-green-600" />
                {h}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="mt-6 flex gap-2 border-b border-slate-200">
        {[
          { id: 'overview', label: `Catalogue & Services (${listing.CatalogItems.length})` },
          { id: 'reviews', label: `Reviews & Ratings (${listing.ReviewCount})` },
          { id: 'info', label: 'Location & Business Info' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={`border-b-2 px-4 py-3 text-sm font-semibold transition ${
              activeTab === tab.id
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {activeTab === 'overview' && (
          <div className="grid gap-4 sm:grid-cols-2">
            {listing.CatalogItems.length === 0 ? (
              <p className="text-sm text-slate-500">
                No itemized catalogue items added yet. Contact business directly for pricing.
              </p>
            ) : (
              listing.CatalogItems.map((item) => (
                <div
                  key={item.ItemID}
                  className="flex gap-3.5 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm"
                >
                  <img
                    src={item.ImageUrl}
                    alt={item.ItemName}
                    className="h-24 w-24 shrink-0 rounded-xl object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <h4 className="font-display text-sm font-bold text-slate-900">
                        {item.ItemName}
                      </h4>
                      <p className="mt-0.5 line-clamp-2 text-xs text-slate-500">
                        {item.ItemDescription}
                      </p>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-sm font-extrabold text-slate-900">
                        ₹{item.Price.toLocaleString()}{' '}
                        {item.Unit && (
                          <span className="text-[11px] font-normal text-slate-400">
                            / {item.Unit}
                          </span>
                        )}
                      </span>
                      <span className="rounded-md bg-green-50 px-2 py-0.5 text-[10px] font-semibold text-green-700">
                        {item.IsAvailable ? 'Available' : 'Out of Stock'}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="space-y-4 lg:col-span-2">
              {listing.Reviews.length === 0 ? (
                <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
                  Be the first to review {listing.Title}!
                </div>
              ) : (
                listing.Reviews.map((rev) => (
                  <div
                    key={rev.ReviewID}
                    className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-slate-900">{rev.UserName}</span>
                      <span className="text-xs text-slate-400">{rev.CreatedAt}</span>
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-3 text-xs">
                      <span className="inline-flex items-center gap-1 rounded bg-green-600 px-1.5 py-0.5 font-bold text-white">
                        {rev.RatingOverall} ★
                      </span>
                      <span className="text-slate-500">Quality: {rev.RatingQuality}/5</span>
                      <span className="text-slate-500">Pricing: {rev.RatingPricing}/5</span>
                      <span className="text-slate-500">Service: {rev.RatingService}/5</span>
                    </div>
                    <p className="mt-2.5 text-sm text-slate-700">{rev.ReviewText}</p>
                    {rev.OwnerReplyText && (
                      <div className="mt-3 rounded-xl border-l-4 border-blue-500 bg-blue-50/70 p-3 text-xs text-slate-700">
                        <span className="font-bold text-blue-900">Owner Reply: </span>
                        {rev.OwnerReplyText}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>

            {/* Write a Review Form */}
            <form
              onSubmit={handleReviewSubmit}
              className="h-fit space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <h4 className="font-display text-base font-bold text-slate-900">
                Write a Verified Review
              </h4>
              <input
                type="text"
                required
                value={reviewerName}
                onChange={(e) => setReviewerName(e.target.value)}
                placeholder="Your Name"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-blue-500"
              />
              <div className="grid grid-cols-2 gap-2 text-xs">
                <label>
                  Overall (1-5)
                  <input
                    type="number"
                    min={1}
                    max={5}
                    value={ratingOverall}
                    onChange={(e) => setRatingOverall(Number(e.target.value))}
                    className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-1.5"
                  />
                </label>
                <label>
                  Quality (1-5)
                  <input
                    type="number"
                    min={1}
                    max={5}
                    value={ratingQuality}
                    onChange={(e) => setRatingQuality(Number(e.target.value))}
                    className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-1.5"
                  />
                </label>
                <label>
                  Pricing (1-5)
                  <input
                    type="number"
                    min={1}
                    max={5}
                    value={ratingPricing}
                    onChange={(e) => setRatingPricing(Number(e.target.value))}
                    className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-1.5"
                  />
                </label>
                <label>
                  Service (1-5)
                  <input
                    type="number"
                    min={1}
                    max={5}
                    value={ratingService}
                    onChange={(e) => setRatingService(Number(e.target.value))}
                    className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-1.5"
                  />
                </label>
              </div>
              <textarea
                required
                rows={3}
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="Share your experience..."
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-blue-500"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-blue-600 py-2.5 text-xs font-bold text-white hover:bg-blue-700"
              >
                Submit Review
              </button>
            </form>
          </div>
        )}

        {activeTab === 'info' && (
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h4 className="font-display text-base font-bold text-slate-900">
              Address & Coordinates
            </h4>
            <p className="mt-1 text-sm text-slate-600">{listing.AddressText}</p>
            <p className="mt-1 text-xs text-slate-400">
              Pincode: {listing.Pincode} • GPS: {listing.Lat}, {listing.Long}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {listing.SearchTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
