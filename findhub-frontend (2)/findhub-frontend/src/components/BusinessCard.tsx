import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  BadgeCheck,
  Info,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RankedListing } from '../types';

export function BusinessCard({ listing }: { listing: RankedListing }) {
  const { t, openBestDealForCategory, trackEvent, showToast } = useApp();
  const [showRankInfo, setShowRankInfo] = useState(false);

  const isRental = listing.CategoryType === 'RENTAL' && listing.RentalDetails;
  const categorySlug = Object.keys(t.categories).find((k) =>
    listing.CategoryName.toLowerCase().includes(k.split('-')[0])
  );
  const categoryLabel = categorySlug ? t.categories[categorySlug] : listing.CategoryName;

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-blue-200 hover:shadow-md">
      <div className="flex flex-col gap-4 sm:flex-row">
        {/* Thumbnail */}
        <Link
          to={`/listing/${listing.Slug}`}
          className="relative h-44 w-full shrink-0 overflow-hidden rounded-xl bg-slate-100 sm:h-40 sm:w-44"
        >
          <img
            src={listing.Photos[0]}
            alt={listing.Title}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
          <span
            className={`absolute left-2.5 top-2.5 rounded-lg px-2 py-0.5 text-xs font-extrabold shadow-sm ${
              listing.rankPosition === 1
                ? 'bg-amber-400 text-slate-950'
                : 'bg-slate-900/85 text-white'
            }`}
          >
            #{listing.rankPosition} {listing.rankPosition === 1 ? t.card.inArea : t.card.ranked}
          </span>
          {listing.ShopDetails?.IsOpenNow && (
            <span className="absolute bottom-2.5 left-2.5 rounded-md bg-green-600/95 px-2 py-0.5 text-[10px] font-semibold text-white">
              {t.card.openNow}
            </span>
          )}
        </Link>

        {/* Content */}
        <div className="flex flex-1 flex-col justify-between">
          <div>
            {/* Badges Row */}
            <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
              <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                {categoryLabel}
              </span>
              {listing.IsVerified && (
                <span className="inline-flex items-center gap-1 rounded-md bg-green-50 px-2 py-0.5 text-[11px] font-semibold text-green-700">
                  <BadgeCheck className="h-3.5 w-3.5" />
                  {t.card.verified}
                </span>
              )}
              {listing.TrustBadge && (
                <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700">
                  <Award className="h-3.5 w-3.5" />
                  {t.card.trustStamp}
                </span>
              )}
              {isRental && listing.RentalDetails?.IsDirectOwner && (
                <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-700">
                  {t.card.directOwner}
                </span>
              )}
            </div>

            {/* Title + Rating */}
            <div className="flex flex-wrap items-start justify-between gap-2">
              <Link
                to={`/listing/${listing.Slug}`}
                className="font-display text-lg font-bold text-slate-900 hover:text-blue-600"
              >
                {listing.Title}
              </Link>

              <div className="flex items-center gap-1.5">
                <span className="inline-flex items-center gap-1 rounded-lg bg-green-600 px-2 py-0.5 text-xs font-bold text-white">
                  {listing.RatingAvg.toFixed(1)}
                  <Star className="h-3 w-3 fill-current" />
                </span>
                <span className="text-xs text-slate-500">
                  ({listing.ReviewCount} {t.card.reviews})
                </span>
              </div>
            </div>

            {/* Address & Distance */}
            <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
              <span className="line-clamp-1">{listing.AddressText}</span>
              <span className="shrink-0 font-semibold text-blue-600">
                • {listing.DistanceKM} km
              </span>
            </p>

            {/* Rental Specific Row or Payment/Delivery Row */}
            {isRental && listing.RentalDetails ? (
              <div className="mt-2.5 flex flex-wrap items-center gap-3 rounded-xl bg-slate-50 px-3 py-2 text-xs">
                <div>
                  <span className="text-slate-400">Rent: </span>
                  <span className="font-bold text-slate-900">
                    ₹{listing.RentalDetails.MonthlyRent.toLocaleString()}/mo
                  </span>
                </div>
                <div>
                  <span className="text-slate-400">Config: </span>
                  <span className="font-semibold text-slate-800">
                    {listing.RentalDetails.BHKType} ({listing.RentalDetails.FurnishingStatus})
                  </span>
                </div>
                <div>
                  <span className="text-slate-400">Neighborhood Score: </span>
                  <span className="font-bold text-green-700">
                    {listing.RentalDetails.NeighborhoodScore}/10
                  </span>
                </div>
              </div>
            ) : (
              <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs text-slate-600">
                {listing.ShopDetails?.DeliveryAvailable && (
                  <span className="inline-flex items-center gap-1 rounded-md bg-blue-50 px-2 py-0.5 text-blue-700">
                    <Truck className="h-3 w-3" />
                    {t.card.homeDelivery}
                  </span>
                )}
                {listing.ShopDetails?.PaymentOptions.map((p) => (
                  <span key={p} className="rounded-md border border-slate-200 px-1.5 py-0.5 text-[11px]">
                    {p}
                  </span>
                ))}
                <button
                  type="button"
                  onClick={() => setShowRankInfo(!showRankInfo)}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-blue-600 hover:underline"
                >
                  <Info className="h-3 w-3" />
                  Score: {listing.rankBreakdown.finalScore} (Why #{listing.rankPosition}?)
                </button>
              </div>
            )}

            {/* Transparent Rank Breakdown Popover */}
            {showRankInfo && (
              <div className="mt-2 rounded-xl border border-blue-100 bg-blue-50/80 p-2.5 text-[11px] text-slate-700">
                <div className="font-semibold text-blue-900">
                  Transparent Best-to-Last Score: {listing.rankBreakdown.finalScore}
                </div>
                <div className="mt-1 grid grid-cols-2 gap-x-4 gap-y-0.5 sm:grid-cols-4">
                  <span>Bayesian (50%): {listing.rankBreakdown.bayesianRating}</span>
                  <span>Distance (35%): {listing.rankBreakdown.distanceScore}</span>
                  <span>Profile (15%): {listing.rankBreakdown.completenessContribution}</span>
                  <span>Verified Bonus: +{listing.rankBreakdown.verificationBonus}</span>
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="mt-3 flex flex-wrap items-center gap-2 pt-2">
            <button
              onClick={() => {
                trackEvent(listing.ListingID, 'callClicks');
                showToast(`Calling ${listing.ShopDetails?.ContactPhone || 'Business'}...`);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
            >
              <Phone className="h-3.5 w-3.5" />
              {t.card.call}
            </button>

            <button
              onClick={() => {
                trackEvent(listing.ListingID, 'whatsappClicks');
                showToast(`Opening WhatsApp chat with ${listing.Title}`);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-emerald-600"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              {t.card.whatsapp}
            </button>

            <button
              onClick={() => {
                trackEvent(listing.ListingID, 'mapClicks');
                showToast(`Opening directions (${listing.DistanceKM} km away)`);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <Navigation className="h-3.5 w-3.5 text-slate-500" />
              {t.card.directions}
            </button>

            <button
              onClick={() => openBestDealForCategory(listing.CategoryID)}
              className="ml-auto inline-flex items-center gap-1.5 rounded-xl bg-orange-50 px-3 py-2 text-xs font-semibold text-orange-600 transition hover:bg-orange-100"
            >
              <Sparkles className="h-3.5 w-3.5" />
              {t.card.getBestDeal}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
