import { Link } from 'react-router-dom';
import { BadgeCheck, ExternalLink, MapPin, Megaphone, Phone, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface SponsoredSpotlightProps {
  onPromoteClick: () => void;
  variant?: 'homepage' | 'search';
}

const PROMO_TAGLINES: Record<string, string> = {
  'Sri Murugan CoolCare & AC Services': 'Flat 20% Off Split AC Deep Service Today',
  'Annapoorna Heritage Tiffin & Bakery': 'Fresh Ghee Roast & Filter Coffee Combos',
  'LuxeGlow Unisex Salon & Spa': 'Weekend Keratin & Grooming Package Deals',
};

export function SponsoredSpotlight({
  onPromoteClick,
  variant = 'homepage',
}: SponsoredSpotlightProps) {
  const { listings, selectedLocality, trackEvent, showToast, t } = useApp();

  const promotedShops = listings
    .filter((l) => l.ListingStatus === 'ACTIVE' && l.CategoryType !== 'RENTAL')
    .slice(0, variant === 'search' ? 1 : 3);

  if (promotedShops.length === 0) return null;

  if (variant === 'search') {
    const shop = promotedShops[0];
    return (
      <div className="mb-4 rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50/80 via-white to-orange-50/60 p-4 shadow-sm">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-amber-200/80 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-900">
            <Megaphone className="h-3 w-3" />
            {t.sponsored.badge}
          </span>
          <button
            onClick={onPromoteClick}
            className="text-[11px] font-semibold text-blue-600 hover:underline"
          >
            {t.sponsored.promoteHere}
          </button>
        </div>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            <img
              src={shop.Photos[0]}
              alt={shop.Title}
              className="h-16 w-20 shrink-0 rounded-xl object-cover"
            />
            <div>
              <div className="flex items-center gap-1.5">
                <Link
                  to={`/listing/${shop.Slug}`}
                  className="font-display text-sm font-bold text-slate-900 hover:text-blue-600"
                >
                  {shop.Title}
                </Link>
                {shop.IsVerified && <BadgeCheck className="h-4 w-4 text-emerald-600" />}
              </div>
              <p className="text-xs font-medium text-orange-700">
                {PROMO_TAGLINES[shop.Title] || `Featured Local Business in ${shop.Locality}`}
              </p>
              <div className="mt-1 flex items-center gap-3 text-[11px] text-slate-500">
                <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
                  <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                  {shop.RatingAvg} ({shop.ReviewCount})
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {shop.Locality} • {shop.DistanceKM} km
                </span>
              </div>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {shop.ShopDetails?.ContactPhone && (
              <a
                href={`tel:${shop.ShopDetails.ContactPhone}`}
                onClick={() => {
                  trackEvent(shop.ListingID, 'callClicks');
                  showToast(`Calling ${shop.Title}`);
                }}
                className="inline-flex items-center gap-1 rounded-xl bg-orange-500 px-3 py-2 text-xs font-semibold text-white hover:bg-orange-600"
              >
                <Phone className="h-3.5 w-3.5" />
                Call
              </a>
            )}
            <Link
              to={`/listing/${shop.Slug}`}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Visit <ExternalLink className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-md bg-amber-200/80 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-900">
              <Megaphone className="h-3 w-3" />
              {t.sponsored.spotlightBadge}
            </span>
            <span className="text-[11px] text-slate-500">
              {t.sponsored.isolatedNote}
            </span>
          </div>
          <h2 className="mt-1 font-display text-xl font-bold text-slate-900">
            {t.sponsored.featuredIn} {selectedLocality}
          </h2>
        </div>

        <button
          onClick={onPromoteClick}
          className="inline-flex items-center gap-1.5 rounded-xl bg-orange-500 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-orange-600"
        >
          <Megaphone className="h-3.5 w-3.5" />
          {t.sponsored.promoteCta}
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {promotedShops.map((shop) => (
          <div
            key={shop.ListingID}
            className="flex flex-col justify-between overflow-hidden rounded-2xl border border-amber-200 bg-white shadow-sm transition hover:shadow-md"
          >
            <div>
              <div className="relative h-36 w-full overflow-hidden bg-slate-100">
                <img
                  src={shop.Photos[0]}
                  alt={shop.Title}
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-3 top-3 rounded-md bg-amber-400 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-950 shadow-sm">
                  Sponsored
                </span>
                <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-md bg-slate-900/80 px-2 py-0.5 text-[11px] font-bold text-white">
                  <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                  {shop.RatingAvg}
                </span>
              </div>

              <div className="p-4">
                <div className="flex items-center gap-1.5">
                  <Link
                    to={`/listing/${shop.Slug}`}
                    className="font-display text-base font-bold text-slate-900 hover:text-blue-600"
                  >
                    {shop.Title}
                  </Link>
                  {shop.IsVerified && <BadgeCheck className="h-4 w-4 shrink-0 text-emerald-600" />}
                </div>
                <p className="mt-0.5 text-xs text-slate-500">
                  {shop.CategoryName} • {shop.Locality}
                </p>
                <p className="mt-2 rounded-lg bg-amber-50 px-2.5 py-1.5 text-xs font-semibold text-amber-900">
                  {PROMO_TAGLINES[shop.Title] || 'Special Local Customer Offer Available'}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3">
              {shop.ShopDetails?.ContactPhone ? (
                <a
                  href={`tel:${shop.ShopDetails.ContactPhone}`}
                  onClick={() => {
                    trackEvent(shop.ListingID, 'callClicks');
                    showToast(`Calling ${shop.Title}`);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-orange-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-orange-600"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Call Now
                </a>
              ) : (
                <span />
              )}
              <Link
                to={`/listing/${shop.Slug}`}
                className="text-xs font-semibold text-blue-600 hover:underline"
              >
                View Micro-Site →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
