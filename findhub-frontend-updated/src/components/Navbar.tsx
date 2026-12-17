import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Bell,
  Building2,
  MapPin,
  Megaphone,
  Menu,
  Mic,
  PlusCircle,
  Search,
  ShieldCheck,
  Sparkles,
  Store,
  User,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CITIES_LOCALITIES } from '../data/mockData';
import { getConstituencyLabel, getDistrictLabel } from '../data/tamilNaduLocations';
import { UserRole } from '../types';

export function Navbar() {
  const {
    language,
    setLanguage,
    t,
    role,
    setRole,
    selectedCity,
    setSelectedCity,
    selectedLocality,
    setSelectedLocality,
    categories,
    listings,
    loggedInPhone,
    setIsOtpModalOpen,
    setIsPromoteModalOpen,
    openBestDealForCategory,
    showToast,
  } = useApp();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showBellMenu, setShowBellMenu] = useState(false);

  const handleRoleSwitch = (nextRole: UserRole) => {
    setRole(nextRole);
    if (nextRole === 'Consumer') navigate('/');
    if (nextRole === 'Shopkeeper' || nextRole === 'Owner') navigate('/dashboard');
    if (nextRole === 'Admin') navigate('/admin');
  };

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const catMatches = categories
      .filter(
        (c) =>
          c.CategoryName.toLowerCase().includes(q) ||
          c.SubCategories?.some((s) => s.toLowerCase().includes(q))
      )
      .map((c) => ({
        label: c.CategoryName,
        sub: 'Category',
        type: 'category' as const,
        slug: c.CategorySlug,
      }));

    const bizMatches = listings
      .filter(
        (l) =>
          l.ListingStatus === 'ACTIVE' &&
          (l.Title.toLowerCase().includes(q) ||
            l.SearchTags.some((tag) => tag.toLowerCase().includes(q)))
      )
      .slice(0, 4)
      .map((l) => ({
        label: l.Title,
        sub: `${l.Locality} • ${l.DistanceKM} km`,
        type: 'listing' as const,
        slug: l.Slug,
      }));

    return [...catMatches.slice(0, 3), ...bizMatches];
  }, [query, listings, categories]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuggestions(false);
    navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      {/* Slim Utility Strip for Role Switcher & Language */}
      <div className="hidden border-b border-slate-100 bg-slate-900 text-slate-300 lg:block">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between px-6 py-1 text-[11px]">
          <div className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span className="font-medium text-white">{t.tagline}</span>
            <span className="text-slate-600">|</span>
            <span className="text-slate-400">Organic Best-to-Last Local Discovery</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              {(['Consumer', 'Shopkeeper', 'Admin'] as UserRole[]).map((r) => {
                const active =
                  r === 'Shopkeeper'
                    ? role === 'Shopkeeper' || role === 'Owner'
                    : role === r;
                const label =
                  r === 'Consumer'
                    ? t.roles.Consumer
                    : r === 'Admin'
                      ? t.roles.Admin
                      : t.roles.Merchant;
                return (
                  <button
                    key={r}
                    onClick={() => handleRoleSwitch(r)}
                    className={`flex items-center gap-1 rounded-md px-2 py-0.5 font-medium transition ${
                      active
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {r === 'Consumer' && <User className="h-3 w-3" />}
                    {r === 'Shopkeeper' && <Store className="h-3 w-3" />}
                    {r === 'Admin' && <ShieldCheck className="h-3 w-3" />}
                    {label}
                  </button>
                );
              })}
            </div>
            <div className="h-3 w-px bg-slate-700" />
            <div className="flex items-center gap-1 font-semibold">
              <button
                onClick={() => setLanguage('en')}
                className={`rounded px-1.5 py-0.5 transition ${
                  language === 'en' ? 'bg-white/15 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLanguage('ta')}
                className={`rounded px-1.5 py-0.5 transition ${
                  language === 'ta' ? 'bg-white/15 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                தமிழ்
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Signature FindHub Header */}
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        {/* Left: Brand + Rounded Capsule Location & Search */}
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <Link to="/" className="flex shrink-0 items-center gap-2.5">
            <img
              src="/findhub-logo.jpg"
              alt="FindHub"
              className="h-9 w-9 rounded-xl border border-slate-200 object-cover shadow-sm"
            />
            <span className="font-display text-[22px] font-extrabold tracking-tight leading-none">
              <span className="text-slate-900">Find</span>
              <span className="bg-gradient-to-r from-indigo-600 to-teal-500 bg-clip-text text-transparent">
                Hub
              </span>
            </span>
          </Link>

          {/* Unified Capsule Location + Search */}
          <div className="relative hidden flex-1 max-w-[640px] md:flex items-center rounded-full border border-slate-200 bg-slate-50/80 p-1 shadow-xs focus-within:border-indigo-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-indigo-100">
            <div className="flex shrink-0 items-center gap-1 border-r border-slate-200 pl-3 pr-2.5 text-xs">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-indigo-600" />
              <select
                value={selectedCity}
                onChange={(e) => {
                  const city = e.target.value;
                  setSelectedCity(city);
                  setSelectedLocality(CITIES_LOCALITIES[city][0]);
                }}
                aria-label="District"
                className="max-w-[100px] cursor-pointer bg-transparent font-semibold text-slate-800 outline-none"
              >
                {Object.keys(CITIES_LOCALITIES).map((city) => (
                  <option key={city} value={city}>
                    {getDistrictLabel(city, language)}
                  </option>
                ))}
              </select>
              <span className="text-slate-300">/</span>
              <select
                value={selectedLocality}
                onChange={(e) => setSelectedLocality(e.target.value)}
                aria-label="Constituency"
                className="max-w-[110px] cursor-pointer bg-transparent text-slate-600 outline-none"
              >
                {CITIES_LOCALITIES[selectedCity].map((loc) => (
                  <option key={loc} value={loc}>
                    {getConstituencyLabel(loc, language)}
                  </option>
                ))}
              </select>
            </div>

            <form onSubmit={handleSearchSubmit} className="flex flex-1 items-center pl-3">
              <input
                type="text"
                value={query}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 180)}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setShowSuggestions(true);
                }}
                placeholder={`Search plumbers, cafes, 2BHK rentals in ${getConstituencyLabel(selectedLocality, language)}...`}
                className="w-full bg-transparent text-xs text-slate-800 outline-none placeholder:text-slate-400"
              />
              <button
                type="button"
                onClick={() => showToast(t.search.voiceTooltip)}
                title={t.search.voiceTooltip}
                className="mr-1 rounded-full p-1.5 text-slate-400 transition hover:bg-indigo-50 hover:text-indigo-600"
              >
                <Mic className="h-4 w-4" />
              </button>
              <button
                type="submit"
                aria-label="Search"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-indigo-600 to-teal-500 text-white shadow-sm transition hover:opacity-95"
              >
                <Search className="h-3.5 w-3.5" />
              </button>
            </form>

            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute left-0 right-0 top-full z-40 mt-2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
                {suggestions.map((s, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onMouseDown={() => {
                      setShowSuggestions(false);
                      if (s.type === 'category') {
                        navigate(`/search?category=${s.slug}`);
                      } else {
                        navigate(`/listing/${s.slug}`);
                      }
                    }}
                    className="flex w-full items-center justify-between px-4 py-2.5 text-left text-xs hover:bg-indigo-50/50"
                  >
                    <span className="font-semibold text-slate-800">{s.label}</span>
                    <span className="text-[11px] text-slate-400">{s.sub}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Actions */}
        <div className="hidden items-center gap-2.5 lg:flex shrink-0">
          <button
            onClick={() => openBestDealForCategory(1)}
            className="flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-800 transition hover:bg-amber-100"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-600" />
            <span>{t.nav.getBestDeal}</span>
          </button>

          <button
            onClick={() => setIsPromoteModalOpen(true)}
            className="flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-indigo-600"
          >
            <Megaphone className="h-3.5 w-3.5" />
            <span>Advertise</span>
          </button>

          <Link
            to="/free-listing"
            className="flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700 transition hover:bg-emerald-100"
          >
            <PlusCircle className="h-3.5 w-3.5" />
            <span>{t.nav.freeListing}</span>
            <span className="rounded-full bg-emerald-600 px-1.5 py-[1px] text-[9px] font-extrabold text-white">
              FREE
            </span>
          </Link>

          <div className="relative">
            <button
              onClick={() => setShowBellMenu((v) => !v)}
              aria-label="Notifications"
              className="relative rounded-full border border-slate-200 p-2 text-slate-700 transition hover:bg-slate-100"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-rose-500" />
            </button>
            {showBellMenu && (
              <div className="absolute right-0 top-full mt-2 w-64 rounded-2xl border border-slate-200 bg-white p-3.5 text-xs shadow-xl">
                <p className="font-bold text-slate-900">FindHub Live Pulse</p>
                <p className="mt-1 text-slate-500">
                  3 top-rated local pros are online in {getConstituencyLabel(selectedLocality, language)}.
                </p>
                <button
                  onClick={() => {
                    setShowBellMenu(false);
                    openBestDealForCategory(1);
                  }}
                  className="mt-2.5 w-full rounded-xl bg-indigo-600 py-2 font-semibold text-white hover:bg-indigo-700"
                >
                  Request Live Quotes
                </button>
              </div>
            )}
          </div>

          <button
            onClick={() => setIsOtpModalOpen(true)}
            className="rounded-full bg-slate-900 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-indigo-600"
          >
            {loggedInPhone ? loggedInPhone : 'Sign In / Join'}
          </button>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={() => setIsOtpModalOpen(true)}
            className="rounded-full bg-slate-900 px-3 py-1.5 text-[11px] font-bold text-white"
          >
            {loggedInPhone ? 'Account' : 'Sign In'}
          </button>
          <button
            onClick={() => setLanguage(language === 'en' ? 'ta' : 'en')}
            className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] font-bold text-indigo-700"
          >
            {language === 'en' ? 'தமிழ்' : 'EN'}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-full border border-slate-200 p-1.5 text-slate-600"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <div className="border-t border-slate-100 px-4 py-2 md:hidden">
        <form
          onSubmit={handleSearchSubmit}
          className="flex h-10 items-center overflow-hidden rounded-full border border-slate-200 bg-slate-50 pl-3.5 pr-1"
        >
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search in ${getConstituencyLabel(selectedLocality, language)}...`}
            className="w-full bg-transparent text-xs text-slate-800 outline-none"
          />
          <button
            type="submit"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-indigo-600 to-teal-500 text-white"
          >
            <Search className="h-3.5 w-3.5" />
          </button>
        </form>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden">
          <div className="mb-3 flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs">
            <MapPin className="h-4 w-4 text-indigo-600" />
            <select
              value={selectedCity}
              onChange={(e) => {
                setSelectedCity(e.target.value);
                setSelectedLocality(CITIES_LOCALITIES[e.target.value][0]);
              }}
              className="bg-transparent font-semibold text-slate-800 outline-none"
            >
              {Object.keys(CITIES_LOCALITIES).map((c) => (
                <option key={c} value={c}>
                  {getDistrictLabel(c, language)}
                </option>
              ))}
            </select>
            <span>/</span>
            <select
              value={selectedLocality}
              onChange={(e) => setSelectedLocality(e.target.value)}
              className="flex-1 bg-transparent text-slate-600 outline-none"
            >
              {CITIES_LOCALITIES[selectedCity].map((l) => (
                <option key={l} value={l}>
                  {getConstituencyLabel(l, language)}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-3 grid grid-cols-3 gap-1.5 text-xs font-medium">
            {(['Consumer', 'Shopkeeper', 'Admin'] as UserRole[]).map((r) => (
              <button
                key={r}
                onClick={() => {
                  handleRoleSwitch(r);
                  setMobileMenuOpen(false);
                }}
                className={`rounded-xl border py-2 ${
                  role === r
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                    : 'border-slate-200 text-slate-600'
                }`}
              >
                {r === 'Consumer'
                  ? t.roles.Consumer
                  : r === 'Admin'
                    ? t.roles.Admin
                    : t.roles.Merchant}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => {
                openBestDealForCategory(1);
                setMobileMenuOpen(false);
              }}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-amber-500 py-2 text-xs font-bold text-white"
            >
              <Sparkles className="h-3.5 w-3.5" />
              {t.nav.getBestDeal}
            </button>
            <Link
              to="/free-listing"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 py-2 text-xs font-bold text-emerald-700"
            >
              <Building2 className="h-3.5 w-3.5" />
              {t.nav.freeListing}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
