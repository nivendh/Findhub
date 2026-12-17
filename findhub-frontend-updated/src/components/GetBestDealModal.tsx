import React, { useEffect, useState } from 'react';
import { CheckCircle2, Send, ShieldCheck, Sparkles, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getConstituencyLabel } from '../data/tamilNaduLocations';

export function GetBestDealModal() {
  const {
    language,
    t,
    categories,
    isBestDealModalOpen,
    setIsBestDealModalOpen,
    bestDealDefaultCategory,
    selectedCity,
    selectedLocality,
    sendOtp,
    addLead,
    showToast,
  } = useApp();

  const [categoryId, setCategoryId] = useState<number>(bestDealDefaultCategory);
  const [requirement, setRequirement] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setCategoryId(bestDealDefaultCategory);
  }, [bestDealDefaultCategory]);

  if (!isBestDealModalOpen) return null;

  const selectedCat = categories.find((c) => c.CategoryID === categoryId) || categories[0];

  const handleClose = () => {
    setIsBestDealModalOpen(false);
    setSubmitted(false);
    setOtpSent(false);
    setOtp('');
    setRequirement('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);

    try {
      if (!otpSent) {
        const res = await sendOtp(phone, 'LEAD');
        setOtpSent(true);
        showToast(
          res.demoOtp
            ? `Demo OTP ${res.demoOtp} sent to your mobile!`
            : 'OTP sent to your mobile!'
        );
        return;
      }
      await addLead({
        CustomerName: customerName || 'Local Customer',
        CategoryID: categoryId,
        CategoryName: selectedCat.CategoryName,
        RequirementText: requirement,
        City: selectedCity,
        Locality: selectedLocality,
        ContactPhone: phone || '+91 98422 00000',
        AssignedCount: 4,
        Otp: otp,
      });
      setSubmitted(true);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to broadcast lead');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-4 text-white">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5" />
            <div>
              <h3 className="font-display text-base font-bold">{t.modals.bestDealTitle}</h3>
              <p className="text-xs text-orange-100">
                {t.modals.bestDealSubtitle} ({getConstituencyLabel(selectedLocality, language)})
              </p>
            </div>
          </div>
          <button onClick={handleClose} className="rounded-lg p-1 hover:bg-white/20">
            <X className="h-5 w-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-6 text-center">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-600">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h4 className="font-display text-lg font-bold text-slate-900">
              {t.modals.broadcastSuccess}
            </h4>
            <p className="mt-1.5 text-sm text-slate-600">
              <strong>{t.categories[selectedCat.CategorySlug] || selectedCat.CategoryName}</strong>{' '}
              — <strong>{getConstituencyLabel(selectedLocality, language)}</strong>
            </p>
            <button
              onClick={handleClose}
              className="mt-5 w-full rounded-xl bg-slate-900 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
            >
              OK
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 p-5">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                {t.modals.selectCategory}
              </label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none focus:border-orange-500"
              >
                {categories.map((c) => (
                  <option key={c.CategoryID} value={c.CategoryID}>
                    {t.categories[c.CategorySlug] || c.CategoryName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                {t.modals.requirementLabel}
              </label>
              <textarea
                required
                rows={3}
                value={requirement}
                onChange={(e) => setRequirement(e.target.value)}
                placeholder={t.modals.requirementPlaceholder}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-orange-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Your Name</label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Karthik"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-orange-500"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="98422 12345"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-orange-500"
                />
              </div>
            </div>

            {otpSent && (
              <div className="rounded-xl border border-green-200 bg-green-50 p-3">
                <label className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-green-800">
                  <ShieldCheck className="h-4 w-4" />
                  Enter 4-Digit SMS OTP (Use 1234)
                </label>
                <input
                  type="text"
                  required
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="1234"
                  className="w-full rounded-lg border border-green-300 bg-white px-3 py-2 text-sm tracking-widest outline-none"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-orange-600 disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              {otpSent ? t.modals.verifyOtp : t.modals.sendBroadcast}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
