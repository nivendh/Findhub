import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Eye,
  MessageCircle,
  Navigation,
  PhoneCall,
  Send,
  Sparkles,
  Store,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export function BusinessDashboardPage() {
  const { t, listings, leads, updateLeadStatus, replyToReview } = useApp();
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  // Use top business as active merchant demo
  const merchantListing = listings[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
            <Store className="h-3.5 w-3.5" />
            {t.dashboard.title}
          </span>
          <h1 className="mt-1.5 font-display text-2xl font-extrabold text-slate-900">
            {merchantListing.Title}
          </h1>
          <p className="text-xs text-slate-500">{t.dashboard.subtitle}</p>
        </div>

        <Link
          to={`/listing/${merchantListing.Slug}`}
          className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          {t.card.viewMicroSite}
        </Link>
      </div>

      {/* KPI Telemetry Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: t.dashboard.totalViews,
            val: merchantListing.Analytics.views,
            icon: <Eye className="h-5 w-5 text-blue-600" />,
            bg: 'bg-blue-50',
          },
          {
            label: t.dashboard.callClicks,
            val: merchantListing.Analytics.callClicks,
            icon: <PhoneCall className="h-5 w-5 text-orange-600" />,
            bg: 'bg-orange-50',
          },
          {
            label: t.dashboard.whatsappClicks,
            val: merchantListing.Analytics.whatsappClicks,
            icon: <MessageCircle className="h-5 w-5 text-emerald-600" />,
            bg: 'bg-emerald-50',
          },
          {
            label: t.dashboard.mapClicks,
            val: merchantListing.Analytics.mapClicks,
            icon: <Navigation className="h-5 w-5 text-purple-600" />,
            bg: 'bg-purple-50',
          },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div>
              <div className="text-xs font-medium text-slate-500">{kpi.label}</div>
              <div className="mt-1 font-display text-2xl font-extrabold text-slate-900">
                {kpi.val.toLocaleString()}
              </div>
            </div>
            <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${kpi.bg}`}>
              {kpi.icon}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {/* Broadcasted Lead Inbox */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-orange-500" />
              <h2 className="font-display text-lg font-bold text-slate-900">
                "Get Best Deal" Broadcasted Lead Inbox
              </h2>
            </div>
            <span className="rounded-full bg-orange-100 px-2.5 py-0.5 text-xs font-bold text-orange-700">
              {leads.length} Active Leads
            </span>
          </div>

          <div className="space-y-3">
            {leads.map((lead) => (
              <div
                key={lead.LeadID}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900">{lead.CustomerName}</span>
                    <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600">
                      {lead.Locality}
                    </span>
                    <span className="text-[11px] text-slate-400">{lead.CreatedAt}</span>
                  </div>
                  <span
                    className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${
                      lead.ResponseStatus === 'QUOTED'
                        ? 'bg-green-100 text-green-700'
                        : lead.ResponseStatus === 'DECLINED'
                        ? 'bg-slate-200 text-slate-600'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {lead.ResponseStatus}
                  </span>
                </div>

                <p className="mt-2 text-sm text-slate-700">{lead.RequirementText}</p>
                <p className="mt-1 text-xs text-slate-500">
                  Contact: <span className="font-semibold">{lead.ContactPhone}</span> • Shared
                  with {lead.AssignedCount} top vendors
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    onClick={() => updateLeadStatus(lead.LeadID, 'QUOTED')}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Send Quote / Unlock Contact
                  </button>
                  <button
                    onClick={() => updateLeadStatus(lead.LeadID, 'DECLINED')}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                  >
                    Decline
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Review Reply Panel */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-4 font-display text-lg font-bold text-slate-900">
            Recent Customer Reviews
          </h2>
          <div className="space-y-4">
            {merchantListing.Reviews.map((rev) => (
              <div key={rev.ReviewID} className="rounded-xl border border-slate-100 bg-slate-50 p-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-900">{rev.UserName}</span>
                  <span className="rounded bg-green-600 px-1.5 py-0.5 font-bold text-white">
                    {rev.RatingOverall} ★
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-slate-600">{rev.ReviewText}</p>
                {rev.OwnerReplyText ? (
                  <p className="mt-2 text-[11px] font-medium text-blue-700">
                    Replied: {rev.OwnerReplyText}
                  </p>
                ) : (
                  <div className="mt-2 flex gap-1.5">
                    <input
                      type="text"
                      value={replyDrafts[rev.ReviewID] || ''}
                      onChange={(e) =>
                        setReplyDrafts((prev) => ({ ...prev, [rev.ReviewID]: e.target.value }))
                      }
                      placeholder="Write official reply..."
                      className="flex-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs outline-none"
                    />
                    <button
                      onClick={() => {
                        if (!replyDrafts[rev.ReviewID]?.trim()) return;
                        replyToReview(
                          merchantListing.ListingID,
                          rev.ReviewID,
                          replyDrafts[rev.ReviewID]
                        );
                      }}
                      className="rounded-lg bg-blue-600 px-2.5 py-1.5 text-xs font-semibold text-white"
                    >
                      Reply
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
