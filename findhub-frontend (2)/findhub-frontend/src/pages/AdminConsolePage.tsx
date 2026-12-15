import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  BadgeCheck,
  CheckCircle2,
  ClipboardCheck,
  Flag,
  FolderTree,
  LayoutDashboard,
  Megaphone,
  Menu,
  MessageSquareWarning,
  Search,
  ShieldAlert,
  ShieldCheck,
  Star,
  Store,
  X,
  XCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ListingStatus } from '../types';

type AdminTab =
  | 'overview'
  | 'verification'
  | 'listings'
  | 'moderation'
  | 'taxonomy'
  | 'flags';

export function AdminConsolePage() {
  const {
    listings,
    leads,
    categories,
    featureFlags,
    toggleFeatureFlag,
    toggleFlagReview,
    approveListing,
    suspendListing,
    setRole,
    showToast,
  } = useApp();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | ListingStatus>('ALL');

  const pendingListings = useMemo(
    () => listings.filter((l) => l.ListingStatus === 'PENDING'),
    [listings]
  );
  const activeListings = useMemo(
    () => listings.filter((l) => l.ListingStatus === 'ACTIVE'),
    [listings]
  );
  const suspendedListings = useMemo(
    () => listings.filter((l) => l.ListingStatus === 'SUSPENDED'),
    [listings]
  );

  const allReviews = useMemo(
    () =>
      listings.flatMap((l) =>
        l.Reviews.map((r) => ({
          ...r,
          ListingTitle: l.Title,
          ListingSlug: l.Slug,
        }))
      ),
    [listings]
  );

  const flaggedCount = useMemo(
    () => allReviews.filter((r) => r.IsFlagged).length,
    [allReviews]
  );

  const filteredListings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return listings.filter((l) => {
      const matchesStatus = statusFilter === 'ALL' || l.ListingStatus === statusFilter;
      const matchesQuery =
        !q ||
        l.Title.toLowerCase().includes(q) ||
        l.CategoryName.toLowerCase().includes(q) ||
        l.Locality.toLowerCase().includes(q) ||
        l.City.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [listings, searchQuery, statusFilter]);

  const navItems: {
    id: AdminTab;
    label: string;
    icon: typeof LayoutDashboard;
    badge?: number;
  }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    {
      id: 'verification',
      label: 'Verification Queue',
      icon: ClipboardCheck,
      badge: pendingListings.length,
    },
    { id: 'listings', label: 'All Listings', icon: Store, badge: listings.length },
    { id: 'moderation', label: 'Leads & Reviews', icon: MessageSquareWarning },
    { id: 'taxonomy', label: 'Category Taxonomy', icon: FolderTree },
    { id: 'flags', label: 'Flags & Sponsored', icon: Flag },
  ];

  const handleTabSelect = (tab: AdminTab) => {
    setActiveTab(tab);
    setSidebarOpen(false);
  };

  return (
    <div className="flex min-h-screen bg-slate-100 text-slate-900">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Dedicated Dark Admin Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-slate-950 text-slate-200 transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <img
              src="/findhub-logo.jpg"
              alt="FindHub Logo"
              className="h-9 w-9 rounded-xl border border-slate-800 bg-slate-950 object-cover"
            />
            <div>
              <div className="font-display text-base font-extrabold tracking-tight text-white">
                Find<span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">Hub</span>
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-emerald-400">
                Admin Control
              </div>
            </div>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleTabSelect(item.id)}
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4" />
                  {item.label}
                </span>
                {typeof item.badge === 'number' && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : item.id === 'verification' && item.badge > 0
                        ? 'bg-amber-500 text-slate-950'
                        : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-slate-800 p-4">
          <div className="mb-3 rounded-xl bg-slate-900 p-3 text-[11px] text-slate-400">
            <div className="flex items-center gap-1.5 font-semibold text-emerald-400">
              <ShieldCheck className="h-3.5 w-3.5" />
              System Healthy
            </div>
            <p className="mt-1">
              {activeListings.length} active listings • {leads.length} live leads
            </p>
          </div>
          <Link
            to="/"
            onClick={() => setRole('Consumer')}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:bg-slate-800 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Exit to Consumer Site
          </Link>
        </div>
      </aside>

      {/* Main Admin Workspace */}
      <div className="flex flex-1 flex-col">
        {/* Admin Top Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="font-display text-lg font-extrabold text-slate-900 sm:text-xl">
                {navItems.find((n) => n.id === activeTab)?.label}
              </h1>
              <p className="hidden text-xs text-slate-500 sm:block">
                FindHub Governance, Verification &amp; Platform Controls
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 sm:flex">
              <Search className="h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (activeTab !== 'listings' && e.target.value.trim()) {
                    setActiveTab('listings');
                  }
                }}
                placeholder="Search listings, cities..."
                className="w-44 bg-transparent text-xs text-slate-800 outline-none placeholder:text-slate-400"
              />
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              Super Admin
            </span>
          </div>
        </header>

        <div className="mx-auto w-full max-w-6xl flex-1 p-4 sm:p-6">
          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="text-xs font-semibold text-slate-500">Pending Approvals</div>
                  <div className="mt-2 flex items-baseline justify-between">
                    <span className="font-display text-3xl font-extrabold text-amber-600">
                      {pendingListings.length}
                    </span>
                    <button
                      onClick={() => setActiveTab('verification')}
                      className="text-xs font-semibold text-blue-600 hover:underline"
                    >
                      Review queue →
                    </button>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="text-xs font-semibold text-slate-500">Active Listings</div>
                  <div className="mt-2 flex items-baseline justify-between">
                    <span className="font-display text-3xl font-extrabold text-emerald-600">
                      {activeListings.length}
                    </span>
                    <span className="text-xs text-slate-400">
                      {activeListings.filter((l) => l.IsVerified).length} Verified
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="text-xs font-semibold text-slate-500">Broadcasted Leads</div>
                  <div className="mt-2 flex items-baseline justify-between">
                    <span className="font-display text-3xl font-extrabold text-blue-600">
                      {leads.length}
                    </span>
                    <button
                      onClick={() => setActiveTab('moderation')}
                      className="text-xs font-semibold text-blue-600 hover:underline"
                    >
                      Inspect leads →
                    </button>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="text-xs font-semibold text-slate-500">Customer Reviews</div>
                  <div className="mt-2 flex items-baseline justify-between">
                    <span className="font-display text-3xl font-extrabold text-slate-900">
                      {allReviews.length}
                    </span>
                    <span className="text-xs text-slate-400">
                      {flaggedCount} flagged
                    </span>
                  </div>
                </div>
              </div>

              {/* Quick Verification Preview */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="font-display text-base font-bold text-slate-900">
                    Pending Verification Queue ({pendingListings.length})
                  </h2>
                  <button
                    onClick={() => setActiveTab('verification')}
                    className="text-xs font-semibold text-blue-600 hover:underline"
                  >
                    Open full queue
                  </button>
                </div>
                {pendingListings.length === 0 ? (
                  <div className="flex items-center gap-2 rounded-xl bg-emerald-50 p-4 text-xs font-medium text-emerald-800">
                    <CheckCircle2 className="h-4 w-4" />
                    All submitted businesses have been moderated.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {pendingListings.slice(0, 3).map((item) => (
                      <div
                        key={item.ListingID}
                        className="flex flex-col justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50/40 p-4 sm:flex-row sm:items-center"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-display text-sm font-bold text-slate-900">
                              {item.Title}
                            </span>
                            <span className="rounded bg-amber-200 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                              PENDING
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-slate-600">
                            {item.CategoryName} • {item.Locality}, {item.City} ({item.Pincode})
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <button
                            onClick={() => approveListing(item.ListingID, false)}
                            className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                          >
                            <BadgeCheck className="h-3.5 w-3.5" />
                            Approve
                          </button>
                          <button
                            onClick={() => approveListing(item.ListingID, true)}
                            className="inline-flex items-center gap-1 rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-600"
                          >
                            <Award className="h-3.5 w-3.5" />
                            + Trust Stamp
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-2">
                  <ShieldAlert className="h-5 w-5 text-blue-600" />
                  <h2 className="font-display text-base font-bold text-slate-900">
                    Active Directory Health
                  </h2>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  <strong>{activeListings.length}</strong> active listings indexed across{' '}
                  <strong>{categories.length}</strong> verticals. Suspended:{' '}
                  <strong>{suspendedListings.length}</strong>. Bayesian review integrity lock (1
                  review per user per listing) and lead rate-limiting are active.
                </p>
              </div>
            </div>
          )}

          {/* VERIFICATION QUEUE TAB */}
          {activeTab === 'verification' && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="mb-4 font-display text-lg font-bold text-slate-900">
                Pending Verification Queue ({pendingListings.length})
              </h2>

              {pendingListings.length === 0 ? (
                <div className="flex items-center gap-2 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800">
                  <CheckCircle2 className="h-5 w-5" />
                  All submitted businesses have been moderated!
                </div>
              ) : (
                <div className="space-y-3">
                  {pendingListings.map((item) => (
                    <div
                      key={item.ListingID}
                      className="flex flex-col justify-between gap-4 rounded-xl border border-amber-200 bg-amber-50/40 p-4 sm:flex-row sm:items-center"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-display text-base font-bold text-slate-900">
                            {item.Title}
                          </span>
                          <span className="rounded bg-amber-200 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                            PENDING
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-slate-600">
                          {item.CategoryName} • {item.AddressText} ({item.Pincode})
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          Phone: {item.ShopDetails?.ContactPhone ?? 'N/A'} • Completeness:{' '}
                          {Math.round(item.ProfileCompleteness * 100)}%
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={() => approveListing(item.ListingID, false)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                        >
                          <BadgeCheck className="h-4 w-4" />
                          Approve Verified
                        </button>
                        <button
                          onClick={() => approveListing(item.ListingID, true)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-3.5 py-2 text-xs font-semibold text-white hover:bg-amber-600"
                        >
                          <Award className="h-4 w-4" />
                          Verified + Trust Stamp
                        </button>
                        <button
                          onClick={() => suspendListing(item.ListingID)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-white px-3.5 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
                        >
                          <XCircle className="h-4 w-4" />
                          Reject
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ALL LISTINGS TAB */}
          {activeTab === 'listings' && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Directory Listings ({filteredListings.length})
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {(['ALL', 'ACTIVE', 'PENDING', 'SUSPENDED'] as const).map((status) => (
                    <button
                      key={status}
                      onClick={() => setStatusFilter(status)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                        statusFilter === status
                          ? 'bg-slate-900 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-400">
                      <th className="py-2.5 pr-4">Business</th>
                      <th className="py-2.5 pr-4">Category</th>
                      <th className="py-2.5 pr-4">Location</th>
                      <th className="py-2.5 pr-4">Status &amp; Badges</th>
                      <th className="py-2.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredListings.map((item) => (
                      <tr key={item.ListingID} className="hover:bg-slate-50">
                        <td className="py-3 pr-4">
                          <Link
                            to={`/listing/${item.Slug}`}
                            className="font-bold text-slate-900 hover:text-blue-600"
                          >
                            {item.Title}
                          </Link>
                          <div className="text-[11px] text-slate-400">
                            ★ {item.RatingAvg} ({item.ReviewCount} reviews)
                          </div>
                        </td>
                        <td className="py-3 pr-4 text-slate-600">{item.CategoryName}</td>
                        <td className="py-3 pr-4 text-slate-600">
                          {item.Locality}, {item.City}
                        </td>
                        <td className="py-3 pr-4">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                item.ListingStatus === 'ACTIVE'
                                  ? 'bg-emerald-100 text-emerald-700'
                                  : item.ListingStatus === 'PENDING'
                                  ? 'bg-amber-100 text-amber-800'
                                  : 'bg-red-100 text-red-700'
                              }`}
                            >
                              {item.ListingStatus}
                            </span>
                            {item.IsVerified && (
                              <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-bold text-blue-700">
                                Verified
                              </span>
                            )}
                            {item.TrustBadge && (
                              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                                Trust Stamp
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="py-3 text-right">
                          <div className="inline-flex gap-1.5">
                            {item.ListingStatus !== 'ACTIVE' || !item.TrustBadge ? (
                              <button
                                onClick={() => approveListing(item.ListingID, true)}
                                className="rounded-lg bg-emerald-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-emerald-700"
                              >
                                {item.ListingStatus === 'ACTIVE' ? 'Grant Trust' : 'Activate'}
                              </button>
                            ) : null}
                            {item.ListingStatus !== 'SUSPENDED' && (
                              <button
                                onClick={() => suspendListing(item.ListingID)}
                                className="rounded-lg border border-red-200 px-2.5 py-1 text-[11px] font-semibold text-red-600 hover:bg-red-50"
                              >
                                Suspend
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* LEADS & REVIEWS MODERATION TAB */}
          {activeTab === 'moderation' && (
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h2 className="mb-3 font-display text-base font-bold text-slate-900">
                  Broadcasted Lead Monitor ({leads.length})
                </h2>
                <div className="space-y-3 text-xs">
                  {leads.map((lead) => (
                    <div
                      key={lead.LeadID}
                      className="rounded-xl border border-slate-100 bg-slate-50 p-3.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900">
                          {lead.CustomerName} • {lead.CategoryName}
                        </span>
                        <span className="rounded bg-blue-100 px-2 py-0.5 text-[10px] font-bold text-blue-700">
                          {lead.LeadStatus}
                        </span>
                      </div>
                      <p className="mt-1 text-slate-600">"{lead.RequirementText}"</p>
                      <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                        <span>
                          {lead.Locality} • {lead.ContactPhone}
                        </span>
                        <span>Sent to {lead.AssignedCount} vendors</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h2 className="mb-3 font-display text-base font-bold text-slate-900">
                  Review Authenticity Audit ({allReviews.length})
                </h2>
                <div className="space-y-3 text-xs">
                  {allReviews.map((rev) => {
                    const isFlagged = Boolean(rev.IsFlagged);
                    return (
                      <div
                        key={rev.ReviewID}
                        className={`rounded-xl border p-3.5 ${
                          isFlagged
                            ? 'border-red-200 bg-red-50/50'
                            : 'border-slate-100 bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-900">{rev.ListingTitle}</span>
                          <span className="inline-flex items-center gap-1 font-bold text-amber-600">
                            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                            {rev.RatingOverall}.0
                          </span>
                        </div>
                        <p className="mt-1 text-slate-600">{rev.ReviewText}</p>
                        <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                          <span>
                            By {rev.UserName} • {rev.CreatedAt}
                          </span>
                          <button
                            onClick={() => toggleFlagReview(rev.ReviewID)}
                            className={`font-semibold ${
                              isFlagged ? 'text-red-600' : 'text-slate-600 hover:text-red-600'
                            }`}
                          >
                            {isFlagged ? 'Flagged (Clear)' : 'Flag Spam'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* CATEGORY TAXONOMY TAB */}
          {activeTab === 'taxonomy' && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="mb-4 font-display text-lg font-bold text-slate-900">
                Category Taxonomy ({categories.length} Verticals)
              </h2>
              <div className="divide-y divide-slate-100 text-xs">
                {categories.map((c) => (
                  <div key={c.CategoryID} className="flex items-center justify-between py-3">
                    <div>
                      <span className="font-bold text-slate-800">{c.CategoryName}</span>
                      <div className="mt-0.5 text-[11px] text-slate-400">
                        {c.SubCategories?.join(' • ')}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {typeof c.ListingCount === 'number' && (
                        <span className="text-[11px] font-medium text-slate-500">
                          {c.ListingCount} listings
                        </span>
                      )}
                      <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-semibold text-slate-600">
                        /{c.CategorySlug}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* FEATURE FLAGS & SPONSORED TAB */}
          {activeTab === 'flags' && (
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h2 className="mb-3 font-display text-base font-bold text-slate-900">
                  Locality Feature Flags (dbo.FeatureFlags)
                </h2>
                <div className="space-y-3 text-xs">
                  <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-3">
                    <div>
                      <div className="font-bold text-slate-800">
                        Rentals &amp; PGs Module (Coimbatore Pilot)
                      </div>
                      <div className="text-slate-500">
                        Enables Neighborhood Score &amp; Direct Owner tags
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={featureFlags.rentals_module}
                      onChange={(e) => {
                        toggleFeatureFlag('rentals_module', e.target.checked);
                        showToast(`Rentals module ${e.target.checked ? 'enabled' : 'disabled'}`);
                      }}
                      className="h-4 w-4 accent-blue-600"
                    />
                  </label>

                  <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-3">
                    <div>
                      <div className="font-bold text-slate-800">
                        B2B Wholesale RFQ Portal (Phase 3)
                      </div>
                      <div className="text-slate-500">Bulk trade inquiry routing for distributors</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={featureFlags.b2b_rfq}
                      onChange={(e) => {
                        toggleFeatureFlag('b2b_rfq', e.target.checked);
                        showToast(`B2B RFQ portal ${e.target.checked ? 'enabled' : 'disabled'}`);
                      }}
                      className="h-4 w-4 accent-blue-600"
                    />
                  </label>

                  <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-3">
                    <div>
                      <div className="font-bold text-slate-800">Multilingual Voice Search</div>
                      <div className="text-slate-500">
                        Speech-to-text search bar readiness
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={featureFlags.voice_search}
                      onChange={(e) => {
                        toggleFeatureFlag('voice_search', e.target.checked);
                        showToast(`Voice search ${e.target.checked ? 'enabled' : 'disabled'}`);
                      }}
                      className="h-4 w-4 accent-blue-600"
                    />
                  </label>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="mb-3 flex items-center gap-2">
                  <Megaphone className="h-4 w-4 text-orange-500" />
                  <h2 className="font-display text-base font-bold text-slate-900">
                    Sponsored Banner Controls
                  </h2>
                </div>
                <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-3 text-xs">
                  <div>
                    <div className="font-bold text-slate-800">
                      Homepage Sponsored Placement Slot
                    </div>
                    <div className="text-slate-500">
                      Strictly isolated from organic Best-to-Last ranking
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={featureFlags.sponsored_banner}
                    onChange={(e) => {
                      toggleFeatureFlag('sponsored_banner', e.target.checked);
                      showToast(
                        `Sponsored banner ${e.target.checked ? 'enabled' : 'disabled'}`
                      );
                    }}
                    className="h-4 w-4 accent-blue-600"
                  />
                </label>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
