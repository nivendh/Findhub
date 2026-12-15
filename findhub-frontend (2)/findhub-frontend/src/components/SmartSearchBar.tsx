import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LocateFixed, Mic, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getConstituencyLabel, getDistrictLabel } from '../data/tamilNaduLocations';

interface SmartSearchBarProps {
  initialQuery?: string;
  compact?: boolean;
  onSearch?: (query: string) => void;
}

export function SmartSearchBar({
  initialQuery = '',
  compact = false,
  onSearch,
}: SmartSearchBarProps) {
  const { language, selectedLocality, selectedCity, categories, listings, showToast, t } = useApp();
  const [query, setQuery] = useState(initialQuery);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const navigate = useNavigate();

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const catMatches = categories.filter((c) =>
      c.CategoryName.toLowerCase().includes(q) ||
      c.SubCategories?.some((s) => s.toLowerCase().includes(q))
    ).map((c) => ({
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
            l.SearchTags.some((t) => t.toLowerCase().includes(q)))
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuggestions(false);
    if (onSearch) {
      onSearch(query);
    } else {
      navigate(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  return (
    <div className="relative w-full">
      <form
        onSubmit={handleSubmit}
        className={`flex items-center overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100 ${
          compact ? 'h-11' : 'h-14'
        }`}
      >
        <div className="hidden items-center gap-1.5 border-r border-slate-200 px-3.5 text-xs font-medium text-slate-600 sm:flex">
          <LocateFixed className="h-4 w-4 text-blue-600" />
          <span className="max-w-[150px] truncate">
            {getConstituencyLabel(selectedLocality, language)},{' '}
            {getDistrictLabel(selectedCity, language)}
          </span>
        </div>

        <div className="relative flex flex-1 items-center px-3">
          <Search className="mr-2.5 h-4 w-4 shrink-0 text-slate-400" />
          <input
            type="text"
            value={query}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 180)}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowSuggestions(true);
            }}
            placeholder={`${t.search.placeholderPrefix} ${getConstituencyLabel(selectedLocality, language)}...`}
            className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 outline-none"
          />
        </div>

        <button
          type="button"
          onClick={() => showToast(t.search.voiceTooltip)}
          title={t.search.voiceTooltip}
          className="mr-1 rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-blue-600"
        >
          <Mic className="h-4 w-4" />
        </button>

        <button
          type="submit"
          className={`h-full bg-blue-600 px-5 text-sm font-semibold text-white transition hover:bg-blue-700 ${
            compact ? 'px-4 text-xs' : 'px-6'
          }`}
        >
          {t.search.button}
        </button>
      </form>

      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute left-0 right-0 top-full z-30 mt-1.5 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg">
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
              className="flex w-full items-center justify-between px-4 py-2.5 text-left text-sm hover:bg-slate-50"
            >
              <span className="font-medium text-slate-800">{s.label}</span>
              <span className="text-xs text-slate-400">{s.sub}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
