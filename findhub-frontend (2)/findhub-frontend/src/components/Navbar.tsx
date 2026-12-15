import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Building2,
  MapPin,
  Menu,
  Phone,
  PlusCircle,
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
    loggedInPhone,
    setIsOtpModalOpen,
    openBestDealForCategory,
  } = useApp();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleRoleSwitch = (nextRole: UserRole) => {
    setRole(nextRole);
    if (nextRole === 'Consumer') navigate('/');
    if (nextRole === 'Shopkeeper' || nextRole === 'Owner') navigate('/dashboard');
    if (nextRole === 'Admin') navigate('/admin');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Brand + City Selector */}
        <div className="flex items-center gap-4">
          <Link to="/" className="flex items-center gap-2.5">
            <img
              src="/findhub-logo.jpg"
              alt="FindHub Logo"
              className="h-10 w-10 rounded-xl border border-slate-800 bg-slate-950 object-cover shadow-sm"
            />
            <div className="leading-tight">
              <span className="font-display text-lg font-extrabold tracking-tight text-slate-900">
                Find<span className="bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 bg-clip-text text-transparent">Hub</span>
              </span>
              <span className="hidden text-[10px] font-medium uppercase tracking-wider text-slate-400 sm:block">
                {t.tagline}
              </span>
            </div>
          </Link>

          {/* City & Locality Selector */}
          <div className="hidden items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs md:flex">
            <MapPin className="h-3.5 w-3.5 text-blue-600" />
            <select
              value={selectedCity}
              onChange={(e) => {
                const city = e.target.value;
                setSelectedCity(city);
                setSelectedLocality(CITIES_LOCALITIES[city][0]);
              }}
              className="bg-transparent font-semibold text-slate-800 outline-none"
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
              className="bg-transparent text-slate-600 outline-none"
            >
              {CITIES_LOCALITIES[selectedCity].map((loc) => (
                <option key={loc} value={loc}>
                  {getConstituencyLabel(loc, language)}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          {/* Demo Role Switcher */}
          <div className="flex items-center rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-xs font-medium">
            <button
              onClick={() => handleRoleSwitch('Consumer')}
              className={`flex items-center gap-1 rounded-md px-2.5 py-1 transition ${
                role === 'Consumer'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <User className="h-3.5 w-3.5" />
              {t.roles.Consumer}
            </button>
            <button
              onClick={() => handleRoleSwitch('Shopkeeper')}
              className={`flex items-center gap-1 rounded-md px-2.5 py-1 transition ${
                role === 'Shopkeeper' || role === 'Owner'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Store className="h-3.5 w-3.5" />
              {t.roles.Merchant}
            </button>
            <button
              onClick={() => handleRoleSwitch('Admin')}
              className={`flex items-center gap-1 rounded-md px-2.5 py-1 transition ${
                role === 'Admin'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              {t.roles.Admin}
            </button>
          </div>

          {/* Language Toggle: English / Tamil */}
          <div className="flex items-center rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-xs font-semibold">
            <button
              onClick={() => setLanguage('en')}
              className={`rounded-md px-2 py-1 transition ${
                language === 'en'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLanguage('ta')}
              className={`rounded-md px-2 py-1 transition ${
                language === 'ta'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              தமிழ்
            </button>
          </div>

          <button
            onClick={() => openBestDealForCategory(1)}
            className="flex items-center gap-1.5 rounded-lg bg-orange-500 px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-orange-600"
          >
            <Sparkles className="h-3.5 w-3.5" />
            {t.nav.getBestDeal}
          </button>

          <Link
            to="/free-listing"
            className="flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
          >
            <PlusCircle className="h-3.5 w-3.5" />
            {t.nav.freeListing}
          </Link>

          <button
            onClick={() => setIsOtpModalOpen(true)}
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            <Phone className="h-3.5 w-3.5 text-slate-500" />
            {loggedInPhone ? loggedInPhone : t.nav.loginOtp}
          </button>
        </div>

        {/* Mobile Language + Menu Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={() => setLanguage(language === 'en' ? 'ta' : 'en')}
            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-blue-700"
          >
            {language === 'en' ? 'தமிழ்' : 'EN'}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg border border-slate-200 p-2 text-slate-600"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden">
          <div className="mb-3 flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs">
            <MapPin className="h-4 w-4 text-blue-600" />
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
                className={`rounded-lg border py-2 ${
                  role === r
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-slate-200 text-slate-600'
                }`}
              >
                {r === 'Shopkeeper' || r === 'Owner' ? t.roles.Merchant : t.roles[r]}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-2">
            <button
              onClick={() => {
                openBestDealForCategory(1);
                setMobileMenuOpen(false);
              }}
              className="flex items-center justify-center gap-2 rounded-lg bg-orange-500 py-2.5 text-xs font-semibold text-white"
            >
              <Sparkles className="h-4 w-4" />
              {t.nav.getBestDeal}
            </button>
            <div className="grid grid-cols-2 gap-2">
              <Link
                to="/free-listing"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 py-2 text-xs font-semibold text-blue-700"
              >
                <Building2 className="h-3.5 w-3.5" />
                {t.nav.freeListing}
              </Link>
              <button
                onClick={() => {
                  setIsOtpModalOpen(true);
                  setMobileMenuOpen(false);
                }}
                className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 py-2 text-xs font-semibold text-slate-700"
              >
                <Phone className="h-3.5 w-3.5" />
                {loggedInPhone || t.nav.loginOtp}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
