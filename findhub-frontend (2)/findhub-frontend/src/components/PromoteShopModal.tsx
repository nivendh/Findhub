import React, { useState } from 'react';
import { CheckCircle2, Megaphone, Sparkles, TrendingUp, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface PromoteShopModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AD_PLANS = [
  {
    id: 'spotlight',
    name: 'Locality Spotlight Banner',
    price: '₹999',
    period: '/ month',
    description: 'Featured card on Homepage & Locality feed with direct Call/WhatsApp buttons.',
    badge: 'Most Popular',
  },
  {
    id: 'search-top',
    name: 'Category Sponsored Slot',
    price: '₹1,999',
    period: '/ month',
    description: 'Pinned "Sponsored" placement above search results in your primary category.',
    badge: 'High Intent',
  },
  {
    id: 'lead-pack',
    name: 'Best Deal Lead Pack (15 Leads)',
    price: '₹499',
    period: 'one-time',
    description: 'Unlock 15 verified customer inquiries with instant WhatsApp alerts.',
    badge: 'Pay-Per-Lead',
  },
];

export function PromoteShopModal({ isOpen, onClose }: PromoteShopModalProps) {
  const { selectedLocality, submitPromotion, showToast } = useApp();
  const [selectedPlan, setSelectedPlan] = useState<'spotlight' | 'search-top' | 'lead-pack'>(
    'spotlight'
  );
  const [shopName, setShopName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!shopName.trim() || phone.trim().length < 10) {
      showToast('Enter your shop name and a valid 10-digit phone number');
      return;
    }
    const ok = await submitPromotion({
      planId: selectedPlan,
      shopName: shopName.trim(),
      phone: phone.trim(),
      locality: selectedLocality,
    });
    if (ok) {
      setSubmitted(true);
    }
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setShopName('');
    setPhone('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
        <button
          onClick={handleResetAndClose}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
        >
          <X className="h-5 w-5" />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="mt-4 font-display text-xl font-extrabold text-slate-900">
              Ad Slot Reserved for {shopName}
            </h3>
            <p className="mt-2 text-xs text-slate-600">
              Your <strong>{AD_PLANS.find((p) => p.id === selectedPlan)?.name}</strong> request for{' '}
              <strong>{selectedLocality}</strong> is queued. We&apos;ll reach out on{' '}
              <strong>{phone}</strong> shortly.
            </p>
            <button
              onClick={handleResetAndClose}
              className="mt-6 rounded-xl bg-blue-600 px-6 py-2.5 text-xs font-semibold text-white hover:bg-blue-700"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-900">
                <Megaphone className="h-3 w-3" />
                FindHub Ads
              </span>
              <span className="text-xs text-slate-500">Target: {selectedLocality}</span>
            </div>
            <h2 className="mt-2 font-display text-xl font-extrabold text-slate-900">
              Promote Your Local Shop
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Reach nearby buyers with clearly labeled Sponsored placements—100% separate from
              organic Best-to-Last rankings.
            </p>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div className="grid gap-2.5">
                {AD_PLANS.map((plan) => {
                  const active = selectedPlan === plan.id;
                  return (
                    <label
                      key={plan.id}
                      className={`flex cursor-pointer items-start justify-between gap-3 rounded-xl border p-3.5 transition ${
                        active
                          ? 'border-blue-600 bg-blue-50/50 ring-1 ring-blue-600'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <input
                          type="radio"
                          name="adPlan"
                          checked={active}
                          onChange={() =>
                            setSelectedPlan(plan.id as 'spotlight' | 'search-top' | 'lead-pack')
                          }
                          className="mt-1 accent-blue-600"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-slate-900">{plan.name}</span>
                            <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800">
                              {plan.badge}
                            </span>
                          </div>
                          <p className="mt-0.5 text-[11px] text-slate-500">{plan.description}</p>
                        </div>
                      </div>
                      <div className="shrink-0 text-right">
                        <div className="font-display text-sm font-extrabold text-slate-900">
                          {plan.price}
                        </div>
                        <div className="text-[10px] text-slate-400">{plan.period}</div>
                      </div>
                    </label>
                  );
                })}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Shop / Business Name
                  </label>
                  <input
                    type="text"
                    value={shopName}
                    onChange={(e) => setShopName(e.target.value)}
                    placeholder="e.g. Kovai Fresh Mart"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Owner WhatsApp / Phone
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-1">
                <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                  <TrendingUp className="h-3.5 w-3.5 text-emerald-600" />
                  3x average local click visibility
                </span>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-orange-500 px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-orange-600"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Book Promotion Slot
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
