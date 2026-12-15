import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { List, Map as MapIcon, MapPin, SlidersHorizontal, Star } from 'lucide-react';
import { BusinessCard } from '../components/BusinessCard';
import { PromoteShopModal } from '../components/PromoteShopModal';
import { SmartSearchBar } from '../components/SmartSearchBar';
import { SponsoredSpotlight } from '../components/SponsoredSpotlight';
import { useApp } from '../context/AppContext';

export function SearchResultsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { rankedActiveListings, selectedLocality, categories } = useApp();

  const initialQuery = searchParams.get('q') || '';
  const initialCategory = searchParams.get('category') || 'all';

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [radiusKm, setRadiusKm] = useState(10);
  const [openNowOnly, setOpenNowOnly] = useState(false);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [topRatedOnly, setTopRatedOnly] = useState(false);
  const [deliveryOnly, setDeliveryOnly] = useState(false);
  const [directOwnerOnly, setDirectOwnerOnly] = useState(false);
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [isPromoteModalOpen, setIsPromoteModalOpen] = useState(false);

  const filtered = useMemo(() => {
    return rankedActiveListings.filter((item) => {
      if (selectedCategory !== 'all' && item.CategorySlug !== selectedCategory) return false;
      if (item.DistanceKM > radiusKm) return false;
      if (openNowOnly && !item.ShopDetails?.IsOpenNow) return false;
      if (verifiedOnly && !item.IsVerified) return false;
      if (topRatedOnly && item.RatingAvg < 4.5) return false;
      if (deliveryOnly && !item.ShopDetails?.DeliveryAvailable) return false;
      if (directOwnerOnly && !item.RentalDetails?.IsDirectOwner) return false;

      if (query.trim()) {
        const q = query.trim().toLowerCase();
        const matches =
          item.Title.toLowerCase().includes(q) ||
          item.CategoryName.toLowerCase().includes(q) ||
          item.Locality.toLowerCase().includes(q) ||
          item.SearchTags.some((t) => t.toLowerCase().includes(q));
        if (!matches) return false;
      }
      return true;
    });
  }, [
    rankedActiveListings,
    selectedCategory,
    radiusKm,
    openNowOnly,
    verifiedOnly,
    topRatedOnly,
    deliveryOnly,
    directOwnerOnly,
    query,
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      {/* Top Search Strip */}
      <div className="mb-6">
        <SmartSearchBar
          compact
          initialQuery={query}
          onSearch={(val) => {
            setQuery(val);
            setSearchParams((prev) => {
              if (val) prev.set('q', val);
              else prev.delete('q');
              return prev;
            });
          }}
        />
      </div>

      <div className="flex flex-col gap-6 lg:flex-row">
        {/* Filter Sidebar */}
        <aside className="w-full shrink-0 lg:w-64">
          <div className="sticky top-20 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <span className="flex items-center gap-1.5 font-display text-sm font-bold text-slate-900">
                <SlidersHorizontal className="h-4 w-4 text-blue-600" />
                Filters
              </span>
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setRadiusKm(10);
                  setOpenNowOnly(false);
                  setVerifiedOnly(false);
                  setTopRatedOnly(false);
                  setDeliveryOnly(false);
                  setDirectOwnerOnly(false);
                  setQuery('');
                }}
                className="text-xs font-semibold text-blue-600 hover:underline"
              >
                Reset
              </button>
            </div>

            {/* Category */}
            <div className="mb-4">
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Category
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none"
              >
                <option value="all">All Categories</option>
                {categories.map((c) => (
                  <option key={c.CategoryID} value={c.CategorySlug}>
                    {c.CategoryName}
                  </option>
                ))}
              </select>
            </div>

            {/* Distance Slider */}
            <div className="mb-4">
              <div className="mb-1 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700">Distance Radius</span>
                <span className="font-bold text-blue-600">Within {radiusKm} km</span>
              </div>
              <input
                type="range"
                min={1}
                max={10}
                value={radiusKm}
                onChange={(e) => setRadiusKm(Number(e.target.value))}
                className="w-full accent-blue-600"
              />
            </div>

            {/* Toggles */}
            <div className="space-y-2.5 border-t border-slate-100 pt-3 text-xs">
              <label className="flex cursor-pointer items-center justify-between">
                <span className="text-slate-700">Open Now</span>
                <input
                  type="checkbox"
                  checked={openNowOnly}
                  onChange={(e) => setOpenNowOnly(e.target.checked)}
                  className="h-4 w-4 accent-blue-600"
                />
              </label>
              <label className="flex cursor-pointer items-center justify-between">
                <span className="text-slate-700">Verified Only</span>
                <input
                  type="checkbox"
                  checked={verifiedOnly}
                  onChange={(e) => setVerifiedOnly(e.target.checked)}
                  className="h-4 w-4 accent-blue-600"
                />
              </label>
              <label className="flex cursor-pointer items-center justify-between">
                <span className="text-slate-700">Top Rated (4.5+)</span>
                <input
                  type="checkbox"
                  checked={topRatedOnly}
                  onChange={(e) => setTopRatedOnly(e.target.checked)}
                  className="h-4 w-4 accent-blue-600"
                />
              </label>
              <label className="flex cursor-pointer items-center justify-between">
                <span className="text-slate-700">Home Delivery</span>
                <input
                  type="checkbox"
                  checked={deliveryOnly}
                  onChange={(e) => setDeliveryOnly(e.target.checked)}
                  className="h-4 w-4 accent-blue-600"
                />
              </label>
              <label className="flex cursor-pointer items-center justify-between">
                <span className="text-slate-700">Direct Owner (Rentals)</span>
                <input
                  type="checkbox"
                  checked={directOwnerOnly}
                  onChange={(e) => setDirectOwnerOnly(e.target.checked)}
                  className="h-4 w-4 accent-blue-600"
                />
              </label>
            </div>
          </div>

          <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50/70 p-4">
            <div className="text-[10px] font-bold uppercase tracking-wider text-amber-800">
              FindHub Ads
            </div>
            <h3 className="mt-1 font-display text-sm font-bold text-slate-900">
              Own a Local Shop?
            </h3>
            <p className="mt-1 text-[11px] text-slate-600">
              Pin your shop in the Sponsored slot above search results.
            </p>
            <button
              onClick={() => setIsPromoteModalOpen(true)}
              className="mt-3 w-full rounded-xl bg-orange-500 py-2 text-xs font-bold text-white hover:bg-orange-600"
            >
              Promote Your Shop
            </button>
          </div>
        </aside>

        {/* Results Feed / Map */}
        <div className="flex-1">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h1 className="font-display text-lg font-bold text-slate-900">
                {filtered.length} Best-to-Last Results near {selectedLocality}
              </h1>
              <p className="text-xs text-slate-500">
                Sorted by organic Bayesian Rating, Distance Decay & Profile Completeness
              </p>
            </div>

            <div className="flex items-center rounded-xl border border-slate-200 bg-white p-1 text-xs font-semibold">
              <button
                onClick={() => setViewMode('list')}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 ${
                  viewMode === 'list' ? 'bg-blue-600 text-white' : 'text-slate-600'
                }`}
              >
                <List className="h-3.5 w-3.5" />
                List
              </button>
              <button
                onClick={() => setViewMode('map')}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 ${
                  viewMode === 'map' ? 'bg-blue-600 text-white' : 'text-slate-600'
                }`}
              >
                <MapIcon className="h-3.5 w-3.5" />
                Map Pins
              </button>
            </div>
          </div>

          {viewMode === 'map' ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="relative h-[460px] overflow-hidden rounded-xl bg-gradient-to-br from-blue-50 via-emerald-50 to-slate-100 p-4">
                <div className="absolute left-4 top-4 rounded-lg bg-white/90 px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm">
                  Interactive Locality Map — {selectedLocality} (OpenStreetMap / Leaflet ready)
                </div>

                {/* Simulated Interactive Map Pins */}
                <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {filtered.map((item) => (
                    <Link
                      key={item.ListingID}
                      to={`/listing/${item.Slug}`}
                      className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white/95 p-3 shadow-md transition hover:border-blue-400"
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                        #{item.rankPosition}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-xs font-bold text-slate-900">
                          {item.Title}
                        </div>
                        <div className="mt-0.5 flex items-center gap-2 text-[11px] text-slate-500">
                          <span className="inline-flex items-center gap-0.5 font-semibold text-green-700">
                            <Star className="h-3 w-3 fill-current" />
                            {item.RatingAvg}
                          </span>
                          <span>{item.DistanceKM} km</span>
                          {item.RentalDetails && (
                            <span className="font-bold text-blue-700">
                              ₹{item.RentalDetails.MonthlyRent.toLocaleString()}
                            </span>
                          )}
                        </div>
                      </div>
                      <MapPin className="h-4 w-4 shrink-0 text-orange-500" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ) : filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <p className="font-display text-base font-bold text-slate-800">
                No matching businesses within {radiusKm} km
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Try increasing the distance slider or clearing filters.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <SponsoredSpotlight
                variant="search"
                onPromoteClick={() => setIsPromoteModalOpen(true)}
              />
              {filtered.map((listing) => (
                <BusinessCard key={listing.ListingID} listing={listing} />
              ))}
            </div>
          )}
        </div>
      </div>

      <PromoteShopModal
        isOpen={isPromoteModalOpen}
        onClose={() => setIsPromoteModalOpen(false)}
      />
    </div>
  );
}
