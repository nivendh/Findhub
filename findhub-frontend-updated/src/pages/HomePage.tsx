import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Compass,
  Film,
  Flame,
  Megaphone,
  PlusCircle,
  Sparkles,
  Star,
  Tag,
  ThumbsUp,
} from 'lucide-react';
import { BusinessCard } from '../components/BusinessCard';
import { CategoryGridIcon, TravelVectorIcon } from '../components/JustdialIcons';
import { SafeImage } from '../components/SafeImage';
import { SponsoredSpotlight } from '../components/SponsoredSpotlight';
import { useApp } from '../context/AppContext';
import {
  BENTO_GROUPS,
  CATEGORY_GRID_TILES,
  CategoryTileGroup,
  HERO_SLIDES,
  HERO_VERTICAL_CARDS,
  LATEST_MOVIES,
  POPULAR_SEARCH_CARDS,
  TOP_TOURIST_PLACES,
  TRAVEL_BOOKING_ITEMS,
  TRENDING_SEARCHES,
} from '../data/homeShowcaseData';
import { getConstituencyLabel } from '../data/tamilNaduLocations';

const CATEGORY_FILTER_TABS: { id: 'all' | CategoryTileGroup; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'home', label: 'Home & Repairs' },
  { id: 'food', label: 'Food & Events' },
  { id: 'health', label: 'Health & Beauty' },
  { id: 'property', label: 'Property & Transit' },
];

export function HomePage() {
  const {
    language,
    t,
    flashDeals,
    featureFlags,
    selectedLocality,
    rankedActiveListings,
    openBestDealForCategory,
    setIsPromoteModalOpen,
    showToast,
  } = useApp();

  const [heroIndex, setHeroIndex] = useState(0);
  const [activeCatFilter, setActiveCatFilter] = useState<'all' | CategoryTileGroup>('all');
  const [showScrollTop, setShowScrollTop] = useState(false);

  const trendingScrollRef = useRef<HTMLDivElement>(null);
  const touristScrollRef = useRef<HTMLDivElement>(null);
  const popularScrollRef = useRef<HTMLDivElement>(null);

  const topRanked = rankedActiveListings.slice(0, 4);
  const localityLabel = getConstituencyLabel(selectedLocality, language);
  const activeSlide = HERO_SLIDES[heroIndex];

  const filteredCategories = useMemo(() => {
    if (activeCatFilter === 'all') return CATEGORY_GRID_TILES;
    return CATEGORY_GRID_TILES.filter((tile) => tile.group === activeCatFilter);
  }, [activeCatFilter]);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 260);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollRow = (ref: React.RefObject<HTMLDivElement>, dir: 'left' | 'right') => {
    if (!ref.current) return;
    ref.current.scrollBy({
      left: dir === 'right' ? 320 : -320,
      behavior: 'smooth',
    });
  };

  return (
    <div className="bg-[#F4F6FB] text-slate-900">
      {/* 1. ASYMMETRIC COMMAND HERO + 2x2 BENTO QUICK ACTIONS */}
      <section className="mx-auto max-w-[1360px] px-4 pt-6 sm:px-6">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Left Editorial Spotlight Card */}
          <div className="relative flex min-h-[290px] flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#1E1B4B] to-[#0F766E] p-6 text-white shadow-lg lg:col-span-7 sm:p-7">
            <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-teal-400/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 left-10 h-56 w-56 rounded-full bg-indigo-500/20 blur-3xl" />

            <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-md">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold text-teal-200 backdrop-blur">
                  <Sparkles className="h-3 w-3 text-amber-300" />
                  Live in {localityLabel} • Ranked Best-to-Last
                </span>

                <h1 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                  {activeSlide.titlePrefix}{' '}
                  <span className="bg-gradient-to-r from-amber-300 to-teal-300 bg-clip-text text-transparent">
                    {activeSlide.titleHighlight}
                  </span>
                </h1>
                <p className="mt-2 text-xs leading-relaxed text-slate-200 sm:text-sm">
                  {activeSlide.subtitle}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  {activeSlide.id === 'best-deal' ? (
                    <button
                      onClick={() => openBestDealForCategory(1)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-5 py-2.5 text-xs font-extrabold text-slate-950 shadow-md transition hover:bg-amber-300"
                    >
                      {activeSlide.ctaLabel} <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  ) : (
                    <Link
                      to={activeSlide.ctaTo}
                      className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-5 py-2.5 text-xs font-extrabold text-slate-950 shadow-md transition hover:bg-amber-300"
                    >
                      {activeSlide.ctaLabel} <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}

                  <Link
                    to="/free-listing"
                    className="rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white backdrop-blur transition hover:bg-white/20"
                  >
                    List Business Free
                  </Link>
                </div>
              </div>

              {/* Tilted Layered Photo Stack */}
              <div className="relative hidden shrink-0 sm:block">
                <div className="relative h-44 w-44">
                  <div className="absolute right-0 top-0 h-36 w-28 rotate-3 overflow-hidden rounded-2xl border-2 border-white/30 shadow-xl">
                    <SafeImage
                      src={activeSlide.featureImage}
                      alt={activeSlide.titlePrefix}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="absolute bottom-0 left-0 h-32 w-26 -rotate-6 overflow-hidden rounded-2xl border-2 border-white/30 shadow-xl">
                    <SafeImage
                      src={activeSlide.secondaryImage}
                      alt={activeSlide.titleHighlight}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <span className="absolute -bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[10px] font-extrabold text-slate-900 shadow-lg">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    4.8★ Verified Pros
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Tags + Slide Controls */}
            <div className="relative z-10 mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3.5">
              <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                <span className="text-slate-400">Try:</span>
                {['AC Repair', '2BHK Direct Owner', 'Filter Coffee', 'Dentist'].map((q) => (
                  <Link
                    key={q}
                    to={`/search?q=${encodeURIComponent(q)}`}
                    className="rounded-full bg-white/10 px-2.5 py-1 font-medium text-slate-100 transition hover:bg-white/20"
                  >
                    {q}
                  </Link>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  {HERO_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      aria-label={`Slide ${idx + 1}`}
                      onClick={() => setHeroIndex(idx)}
                      className={`h-1.5 rounded-full transition-all ${
                        idx === heroIndex ? 'w-5 bg-amber-300' : 'w-1.5 bg-white/35'
                      }`}
                    />
                  ))}
                </div>
                <button
                  onClick={() =>
                    setHeroIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                  }
                  aria-label="Previous slide"
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
                  aria-label="Next slide"
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Right 2x2 Action Tiles */}
          <div className="grid grid-cols-2 gap-3.5 lg:col-span-5">
            {HERO_VERTICAL_CARDS.map((card) => (
              <Link
                key={card.id}
                to={card.to}
                className={`group relative flex min-h-[138px] flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br ${card.gradient} p-4 text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md`}
              >
                <div className="relative z-10 max-w-[68%]">
                  <h2 className="font-display text-sm font-extrabold leading-snug sm:text-base">
                    {card.title}
                  </h2>
                  <p className="mt-0.5 text-[11px] font-medium text-white/85">{card.subtitle}</p>
                </div>

                <span className="relative z-10 inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur transition group-hover:bg-white group-hover:text-slate-900">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>

                <div className="pointer-events-none absolute bottom-2 right-2 h-24 w-20 overflow-hidden rounded-2xl border border-white/25 shadow-md">
                  <SafeImage
                    src={card.image}
                    alt={card.title}
                    className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE CATEGORY EXPLORER (20 SQUIRCLE TILES + FILTER PILLS) */}
      <section className="mx-auto max-w-[1360px] px-4 pt-9 sm:px-6">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-extrabold text-slate-900 sm:text-xl">
                Explore Daily Services
              </h2>
              <p className="text-xs text-slate-500">
                Tap a category or filter by lifestyle group
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {CATEGORY_FILTER_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCatFilter(tab.id)}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                    activeCatFilter === tab.id
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-4 gap-3 sm:grid-cols-5 md:grid-cols-8 lg:grid-cols-10">
            {filteredCategories.map((tile) => {
              const targetUrl = tile.categorySlug
                ? `/search?category=${encodeURIComponent(tile.categorySlug)}`
                : tile.query
                  ? `/search?q=${encodeURIComponent(tile.query)}`
                  : '/search';

              return (
                <Link
                  key={tile.id}
                  to={targetUrl}
                  className="group flex flex-col items-center rounded-2xl p-2 text-center transition hover:bg-slate-50"
                >
                  {tile.isPhotoCard && tile.photoUrl ? (
                    <div className="relative h-14 w-14 overflow-hidden rounded-2xl border border-pink-200 shadow-xs transition group-hover:-translate-y-0.5">
                      <SafeImage
                        src={tile.photoUrl}
                        alt={tile.label}
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-r from-pink-600 to-purple-600 py-0.5 text-[7px] font-extrabold uppercase tracking-wider text-white">
                        WEDDING
                      </span>
                    </div>
                  ) : (
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl border ${tile.tintClass} shadow-xs transition group-hover:-translate-y-0.5 group-hover:shadow-sm`}
                    >
                      <CategoryGridIcon id={tile.id} />
                    </div>
                  )}

                  <span className="mt-2 line-clamp-2 text-[11px] font-semibold leading-tight text-slate-700 group-hover:text-indigo-600">
                    {tile.label}
                  </span>
                  {tile.badge && (
                    <span className="mt-1 rounded-full bg-rose-600 px-1.5 py-[1px] text-[8px] font-bold uppercase text-white">
                      {tile.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. ASYMMETRIC 1+2 EDITORIAL LIFESTYLE HUBS */}
      <section className="mx-auto max-w-[1360px] px-4 pt-9 sm:px-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="font-display text-xl font-extrabold text-slate-900">
              Curated Lifestyle Hubs
            </h2>
            <p className="text-xs text-slate-500">
              Handpicked local specialists for weddings, wellness, auto care &amp; daily needs
            </p>
          </div>
          <Link
            to="/search"
            className="text-xs font-bold text-indigo-600 hover:underline"
          >
            Browse Directory →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {BENTO_GROUPS.map((group, idx) => {
            const leadItem = group.items[0];
            const subItems = group.items.slice(1);
            const accentBadges = [
              'bg-rose-50 text-rose-700',
              'bg-purple-50 text-purple-700',
              'bg-amber-50 text-amber-800',
              'bg-teal-50 text-teal-700',
            ];

            const makeHref = (item: typeof leadItem) =>
              item.categorySlug
                ? `/search?category=${encodeURIComponent(item.categorySlug)}&q=${encodeURIComponent(item.query)}`
                : `/search?q=${encodeURIComponent(item.query)}`;

            return (
              <div
                key={group.id}
                className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs"
              >
                <div className="mb-3.5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${accentBadges[idx % accentBadges.length]}`}
                    >
                      Hub
                    </span>
                    <h3 className="font-display text-lg font-extrabold text-slate-900">
                      {group.title}
                    </h3>
                  </div>
                  <Link
                    to={makeHref(leadItem)}
                    className="text-xs font-semibold text-indigo-600 hover:underline"
                  >
                    See all →
                  </Link>
                </div>

                {/* 1+2 Asymmetric Photo Mosaic */}
                <div className="grid h-56 grid-cols-3 grid-rows-2 gap-3">
                  <Link
                    to={makeHref(leadItem)}
                    className="group relative col-span-2 row-span-2 overflow-hidden rounded-2xl bg-slate-100"
                  >
                    <SafeImage
                      src={leadItem.image}
                      alt={leadItem.label}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                          Top Pick
                        </span>
                        <p className="font-display text-base font-bold text-white">
                          {leadItem.label}
                        </p>
                      </div>
                      <span className="rounded-full bg-white/20 p-1.5 text-white backdrop-blur transition group-hover:bg-white group-hover:text-slate-900">
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>

                  {subItems.map((item) => (
                    <Link
                      key={item.label}
                      to={makeHref(item)}
                      className="group relative col-span-1 row-span-1 overflow-hidden rounded-2xl bg-slate-100"
                    >
                      <SafeImage
                        src={item.image}
                        alt={item.label}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                      <span className="absolute bottom-2 left-2.5 right-2 text-xs font-bold text-white drop-shadow">
                        {item.label}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. FINDHUB TRAVEL & TRANSIT STRIP */}
      <section className="mx-auto max-w-[1360px] px-4 pt-9 sm:px-6">
        <div className="rounded-3xl border border-sky-100 bg-gradient-to-r from-sky-50 via-white to-indigo-50 p-6 shadow-xs">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xs">
              <span className="inline-flex items-center gap-1 rounded-full bg-sky-100 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-sky-800">
                <Compass className="h-3 w-3" /> FindHub Travel
              </span>
              <h2 className="mt-2 font-display text-xl font-extrabold text-slate-900">
                Seamless Trips &amp; Rentals
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Compare trusted local travel agents, cab operators, and budget stays.
              </p>
              <Link
                to="/search?q=Travel"
                className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:underline"
              >
                Explore Travel Desk <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-5">
              {TRAVEL_BOOKING_ITEMS.map((item) => (
                <Link
                  key={item.id}
                  to={`/search?q=${encodeURIComponent(item.query)}`}
                  className="group flex flex-col items-center rounded-2xl border border-white bg-white/90 p-3.5 text-center shadow-xs transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 transition group-hover:bg-indigo-50">
                    <TravelVectorIcon type={item.id} />
                  </div>
                  <span className="mt-2 text-xs font-bold text-slate-900 group-hover:text-indigo-600">
                    {item.title}
                  </span>
                  {item.subtitle && (
                    <span className="mt-0.5 text-[10px] font-medium leading-tight text-teal-700">
                      {item.subtitle}
                    </span>
                  )}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. TRENDING NEAR YOU & EXPLORE TOP CITIES */}
      <section className="mx-auto max-w-[1360px] px-4 pt-9 sm:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Trending Near You */}
          <div className="relative rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                  <Flame className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-extrabold text-slate-900">
                    Trending Near You
                  </h2>
                  <p className="text-[11px] text-slate-500">Rising local searches this week</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => scrollRow(trendingScrollRef, 'right')}
                aria-label="Scroll trending"
                className="rounded-full border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div
              ref={trendingScrollRef}
              className="mt-4 flex gap-3.5 overflow-x-auto pb-1 scrollbar-none scroll-smooth"
            >
              {TRENDING_SEARCHES.map((item, idx) => {
                const href = item.categorySlug
                  ? `/search?category=${encodeURIComponent(item.categorySlug)}&q=${encodeURIComponent(item.query)}`
                  : `/search?q=${encodeURIComponent(item.query)}`;
                return (
                  <Link
                    key={item.id}
                    to={href}
                    className="group relative w-[210px] shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 transition hover:border-indigo-300"
                  >
                    <div className="relative h-28 overflow-hidden">
                      <SafeImage
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                      <span className="absolute left-2 top-2 rounded-full bg-slate-950/75 px-2 py-0.5 text-[10px] font-bold text-amber-300 backdrop-blur">
                        #{idx + 1} Trending
                      </span>
                    </div>
                    <div className="p-3">
                      <h3 className="line-clamp-1 text-xs font-bold text-slate-900 group-hover:text-indigo-600">
                        {item.title}
                      </h3>
                      <span className="mt-1 inline-flex items-center gap-0.5 text-[11px] font-semibold text-teal-700">
                        Explore pros <ChevronRight className="h-3 w-3" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Explore Top Tourist & Business Cities */}
          <div className="relative rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-100 text-teal-700">
                  <Compass className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-extrabold text-slate-900">
                    Explore Top Cities
                  </h2>
                  <p className="text-[11px] text-slate-500">Popular travel &amp; commercial hubs</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => scrollRow(touristScrollRef, 'right')}
                aria-label="Scroll cities"
                className="rounded-full border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div
              ref={touristScrollRef}
              className="mt-4 flex gap-3.5 overflow-x-auto pb-1 scrollbar-none scroll-smooth"
            >
              {TOP_TOURIST_PLACES.map((place) => (
                <Link
                  key={place.id}
                  to={`/search?q=${encodeURIComponent(place.query)}`}
                  className="group relative h-[176px] w-[170px] shrink-0 overflow-hidden rounded-2xl bg-slate-900"
                >
                  <SafeImage
                    src={place.image}
                    alt={place.title}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/15 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <h3 className="font-display text-sm font-extrabold text-white">
                      {place.title}
                    </h3>
                    <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-teal-300">
                      Explore <ChevronRight className="h-3 w-3" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. POPULAR SEARCHES (FULL-BLEED GLASS OVERLAY CARDS) */}
      <section className="mx-auto max-w-[1360px] px-4 pt-9 sm:px-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="font-display text-xl font-extrabold text-slate-900">
              High-Demand Services
            </h2>
            <p className="text-xs text-slate-500">
              Request live quotes directly from verified local specialists
            </p>
          </div>
          <button
            type="button"
            onClick={() => scrollRow(popularScrollRef, 'right')}
            aria-label="Scroll high demand services"
            className="rounded-full border border-slate-200 bg-white p-2 text-slate-700 shadow-xs hover:bg-slate-50"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div
          ref={popularScrollRef}
          className="flex gap-4 overflow-x-auto pb-2 scrollbar-none scroll-smooth"
        >
          {POPULAR_SEARCH_CARDS.map((card) => (
            <div
              key={card.id}
              className="group relative h-[270px] w-[235px] shrink-0 overflow-hidden rounded-3xl bg-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              <Link to={`/search?q=${encodeURIComponent(card.query)}`} className="block h-full w-full">
                <SafeImage
                  src={card.image}
                  alt={card.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </Link>
              <div className="absolute inset-x-2.5 bottom-2.5 rounded-2xl border border-white/15 bg-slate-950/75 p-3.5 text-white backdrop-blur-md">
                <Link
                  to={`/search?q=${encodeURIComponent(card.query)}`}
                  className="line-clamp-2 text-xs font-bold leading-snug hover:text-amber-300"
                >
                  {card.title}
                </Link>
                <button
                  type="button"
                  onClick={() => openBestDealForCategory(card.categoryId)}
                  className="mt-2.5 inline-flex w-full items-center justify-center gap-1 rounded-xl bg-amber-400 py-1.5 text-[11px] font-extrabold text-slate-950 transition hover:bg-amber-300"
                >
                  Get Best Quote <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. DARK CINEMA STAGE: NOW SHOWING & LOCAL REVIEWS */}
      <section className="mx-auto max-w-[1360px] px-4 pt-9 sm:px-6">
        <div className="rounded-3xl bg-slate-950 p-6 text-white shadow-xl sm:p-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-indigo-500/20 text-indigo-300">
                <Film className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-display text-xl font-extrabold text-white">
                  Now Showing &amp; Audience Buzz
                </h2>
                <p className="text-xs text-slate-400">
                  Latest releases and verified audience ratings near {localityLabel}
                </p>
              </div>
            </div>
            <Link
              to="/search?q=Cinema"
              className="rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20"
            >
              Find Theatres →
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {LATEST_MOVIES.map((movie) => (
              <Link
                key={movie.id}
                to="/search?q=Cinema"
                className="group block"
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/10 bg-slate-900">
                  <SafeImage
                    src={movie.poster}
                    alt={movie.title}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-black/20" />
                  <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-slate-950/80 px-2.5 py-1 text-[11px] font-extrabold text-emerald-400 backdrop-blur">
                    <ThumbsUp className="h-3 w-3 fill-emerald-400 text-emerald-400" />
                    {movie.ratingPct}%
                  </span>
                </div>
                <h3 className="mt-2.5 line-clamp-1 font-display text-sm font-bold text-white group-hover:text-amber-300">
                  {movie.title}
                </h3>
                <p className="text-xs text-slate-400">{movie.format}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FINDHUB ORGANIC BEST-TO-LAST NEARBY + SPONSORED + FLASH DEALS */}
      <section className="mx-auto max-w-[1360px] px-4 pt-10 sm:px-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-extrabold text-slate-900">
              {t.home.topRankedPrefix} {localityLabel}
            </h2>
            <p className="text-xs text-slate-500">{t.home.topRankedSubtitle}</p>
          </div>
          <Link
            to="/search"
            className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 shadow-xs hover:bg-slate-50"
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

      {featureFlags.sponsored_banner && (
        <SponsoredSpotlight
          variant="homepage"
          onPromoteClick={() => setIsPromoteModalOpen(true)}
        />
      )}

      {/* Local Flash Deals */}
      <section className="mx-auto max-w-[1360px] px-4 pt-10 sm:px-6">
        <div className="mb-4 flex items-center gap-2">
          <Tag className="h-5 w-5 text-amber-500" />
          <div>
            <h2 className="font-display text-xl font-extrabold text-slate-900">
              {t.home.flashDeals}
            </h2>
            <p className="text-xs text-slate-500">{t.home.flashDealsSubtitle}</p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {flashDeals.map((deal) => (
            <div
              key={deal.id}
              className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-extrabold text-amber-800">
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
                  className="rounded-xl border border-dashed border-amber-300 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800"
                >
                  {deal.code}
                </button>
                <Link
                  to={`/listing/${deal.listingSlug}`}
                  className="text-xs font-bold text-indigo-600 hover:underline"
                >
                  {t.home.viewShop}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CLEAN FINDHUB FOOTER */}
      <footer className="mt-14 border-t border-slate-200 bg-white pb-16 sm:pb-14">
        <div className="mx-auto flex max-w-[1360px] flex-col justify-between gap-6 px-4 py-8 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-3">
            <img
              src="/findhub-logo.jpg"
              alt="FindHub"
              className="h-9 w-9 rounded-xl border border-slate-200 object-cover"
            />
            <div>
              <p className="font-display text-sm font-extrabold text-slate-900">
                FindHub — {t.tagline}
              </p>
              <p className="text-xs text-slate-500">
                39 Districts &amp; 234 Constituencies • Transparent Best-to-Last Local Discovery
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-600">
            <Link to="/search" className="hover:text-indigo-600">
              Directory
            </Link>
            <Link to="/free-listing" className="hover:text-indigo-600">
              Free Listing
            </Link>
            <Link to="/dashboard" className="hover:text-indigo-600">
              Merchant Portal
            </Link>
            <button
              type="button"
              onClick={() => setIsPromoteModalOpen(true)}
              className="hover:text-indigo-600"
            >
              Advertise
            </button>
          </div>
        </div>
      </footer>

      {/* COMPACT FLOATING ACTION DOCK (ONLY ON SCROLL SO NOTHING IS EVER OBSCURED AT TOP) */}
      {showScrollTop && (
        <div className="fixed bottom-4 right-4 z-30 flex items-center gap-2 rounded-full border border-slate-200 bg-white/95 p-1.5 shadow-xl backdrop-blur">
          <Link
            to="/free-listing"
            className="hidden items-center gap-1 rounded-full bg-emerald-600 px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-emerald-700 sm:inline-flex"
          >
            <PlusCircle className="h-3.5 w-3.5" />
            List Free
          </Link>
          <button
            type="button"
            onClick={() => setIsPromoteModalOpen(true)}
            className="hidden items-center gap-1 rounded-full bg-indigo-600 px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-indigo-700 sm:inline-flex"
          >
            <Megaphone className="h-3.5 w-3.5" />
            Promote
          </button>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll to top"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-white transition hover:bg-slate-700"
          >
            <ChevronUp className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
