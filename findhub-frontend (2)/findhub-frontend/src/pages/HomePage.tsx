import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  Building2,
  Megaphone,
  Package,
  Scissors,
  Sparkles,
  Stethoscope,
  Store,
  Tag,
  Truck,
  UtensilsCrossed,
  Wrench,
} from 'lucide-react';
import { BusinessCard } from '../components/BusinessCard';
import { PromoteShopModal } from '../components/PromoteShopModal';
import { SmartSearchBar } from '../components/SmartSearchBar';
import { SponsoredSpotlight } from '../components/SponsoredSpotlight';
import { useApp } from '../context/AppContext';
import { getConstituencyLabel, getDistrictLabel } from '../data/tamilNaduLocations';

const ICON_MAP: Record<string, React.ReactNode> = {
  Wrench: <Wrench className="h-6 w-6" />,
  UtensilsCrossed: <UtensilsCrossed className="h-6 w-6" />,
  Stethoscope: <Stethoscope className="h-6 w-6" />,
  Scissors: <Scissors className="h-6 w-6" />,
  Building2: <Building2 className="h-6 w-6" />,
  Store: <Store className="h-6 w-6" />,
  Truck: <Truck className="h-6 w-6" />,
  Briefcase: <Briefcase className="h-6 w-6" />,
  Package: <Package className="h-6 w-6" />,
};

export function HomePage() {
  const {
    language,
    t,
    categories,
    flashDeals,
    featureFlags,
    selectedCity,
    selectedLocality,
    rankedActiveListings,
    openBestDealForCategory,
    showToast,
  } = useApp();

  const [isPromoteModalOpen, setIsPromoteModalOpen] = useState(false);
  const topRanked = rankedActiveListings.slice(0, 4);
  const districtLabel = getDistrictLabel(selectedCity, language);
  const localityLabel = getConstituencyLabel(selectedLocality, language);

  return (
    <div className="pb-16">
      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-blue-50/80 via-white to-slate-50 px-4 py-10 sm:px-6 lg:py-14">
        <div className="mx-auto max-w-5xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-700">
            <Sparkles className="h-3.5 w-3.5" />
            {t.home.heroBadge}
          </div>

          <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            {t.home.heroTitlePrefix}{' '}
            <span className="text-blue-600">{localityLabel}</span>
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 sm:text-base">
            {t.home.heroSubtitlePrefix} {districtLabel} {t.home.heroSubtitleSuffix}
          </p>

          <div className="mx-auto mt-7 max-w-3xl">
            <SmartSearchBar />
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500">
              <span>{t.home.popularLabel}</span>
              {(language === 'ta'
                ? [
                    { label: 'ஏசி பழுது', q: 'AC Repair' },
                    { label: 'பிளம்பர்', q: 'Plumbers' },
                    { label: '2BHK வாடகை', q: '2BHK Direct Owner' },
                    { label: 'காலை உணவு', q: 'Breakfast' },
                    { label: 'மருத்துவர்', q: 'General Physician' },
                  ]
                : [
                    { label: 'AC Repair', q: 'AC Repair' },
                    { label: 'Plumbers', q: 'Plumbers' },
                    { label: '2BHK Direct Owner', q: '2BHK Direct Owner' },
                    { label: 'Breakfast', q: 'Breakfast' },
                    { label: 'General Physician', q: 'General Physician' },
                  ]
              ).map((tag) => (
                <Link
                  key={tag.q}
                  to={`/search?q=${encodeURIComponent(tag.q)}`}
                  className="rounded-full border border-slate-200 bg-white px-3 py-1 font-medium text-slate-700 transition hover:border-blue-300 hover:text-blue-600"
                >
                  {tag.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Multi-Category Super-App Grid */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              {t.home.categoriesTitle}
            </h2>
            <p className="text-xs text-slate-500">{t.home.categoriesSubtitle}</p>
          </div>
          <Link
            to="/search"
            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
          >
            {t.home.viewAll} <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-9">
          {categories.map((cat) => (
            <Link
              key={cat.CategoryID}
              to={`/search?category=${cat.CategorySlug}`}
              className="group flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
            >
              <div className="mb-2.5 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                {ICON_MAP[cat.IconName] || <Store className="h-6 w-6" />}
              </div>
              <span className="line-clamp-2 text-xs font-semibold text-slate-800">
                {t.categories[cat.CategorySlug] || cat.CategoryName}
              </span>
              <span className="mt-1 text-[10px] text-slate-400">
                {cat.ListingCount} {t.home.listingsCountSuffix}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Get Best Deal Banner */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 p-6 text-white shadow-lg sm:flex-row sm:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-500/20 px-3 py-1 text-xs font-semibold text-orange-300">
              <Sparkles className="h-3.5 w-3.5" />
              {t.home.leadBannerBadge}
            </span>
            <h3 className="mt-2 font-display text-xl font-bold">
              {t.home.leadBannerTitle} ({localityLabel})
            </h3>
            <p className="mt-1 text-sm text-slate-300">{t.home.leadBannerSubtitle}</p>
          </div>
          <button
            onClick={() => openBestDealForCategory(1)}
            className="shrink-0 rounded-xl bg-orange-500 px-6 py-3 text-sm font-bold text-white shadow-md transition hover:bg-orange-600"
          >
            {t.home.leadBannerCta}
          </button>
        </div>
      </section>

      {/* Top Ranked Best-to-Last Nearby */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              {t.home.topRankedPrefix} {localityLabel}
            </h2>
            <p className="text-xs text-slate-500">{t.home.topRankedSubtitle}</p>
          </div>
          <Link
            to="/search"
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            {t.home.exploreAll} <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {topRanked.map((listing) => (
            <BusinessCard key={listing.ListingID} listing={listing} />
          ))}
        </div>
      </section>

      {/* Clearly Labeled Sponsored Local Shops (Revenue Slot, Isolated from Organic Rankings) */}
      {featureFlags.sponsored_banner && (
        <SponsoredSpotlight
          variant="homepage"
          onPromoteClick={() => setIsPromoteModalOpen(true)}
        />
      )}

      {/* Merchant Revenue & Pro Promotion Banner */}
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
        <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5">
          <div className="mb-2 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-md bg-amber-200/80 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-900">
              <Megaphone className="h-3 w-3" />
              FindHub Ads &amp; Pro Plans
            </span>
            <span className="text-[11px] text-slate-500">{t.sponsored.isolatedNote}</span>
          </div>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h4 className="font-display text-base font-bold text-slate-900">
                {t.home.proTitle}
              </h4>
              <p className="text-xs text-slate-600">{t.home.proSubtitle}</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              <button
                onClick={() => setIsPromoteModalOpen(true)}
                className="rounded-xl bg-orange-500 px-4 py-2.5 text-xs font-semibold text-white hover:bg-orange-600"
              >
                {t.home.bookSponsored}
              </button>
              <Link
                to="/free-listing"
                className="rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800"
              >
                {t.home.listFree}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Local Flash Deals */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6">
        <div className="mb-4 flex items-center gap-2">
          <Tag className="h-5 w-5 text-orange-500" />
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              {t.home.flashDeals}
            </h2>
            <p className="text-xs text-slate-500">{t.home.flashDealsSubtitle}</p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {flashDeals.map((deal) => (
            <div
              key={deal.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-lg bg-orange-100 px-2.5 py-1 text-xs font-extrabold text-orange-700">
                    {deal.discountBadge}
                  </span>
                  <span className="text-[11px] text-slate-400">{deal.validUntil}</span>
                </div>
                <h3 className="mt-3 font-display text-base font-bold text-slate-900">
                  {deal.title}
                </h3>
                <p className="mt-0.5 text-xs text-slate-500">
                  {deal.businessName} • {deal.locality}
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                <button
                  onClick={() => showToast(`Copied promo code: ${deal.code}`)}
                  className="rounded-lg border border-dashed border-orange-300 bg-orange-50 px-2.5 py-1 text-xs font-bold text-orange-700"
                >
                  {deal.code}
                </button>
                <Link
                  to={`/listing/${deal.listingSlug}`}
                  className="text-xs font-semibold text-blue-600 hover:underline"
                >
                  {t.home.viewShop}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <PromoteShopModal
        isOpen={isPromoteModalOpen}
        onClose={() => setIsPromoteModalOpen(false)}
      />
    </div>
  );
}
