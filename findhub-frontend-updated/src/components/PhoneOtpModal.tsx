import React, { useState } from 'react';
import { ShieldCheck, Sparkles, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function PhoneOtpModal() {
  const { t, isOtpModalOpen, setIsOtpModalOpen, sendOtp, verifyOtp, showToast } = useApp();
  const [phone, setPhone] = useState('');
  const [agreed, setAgreed] = useState(true);
  const [otpStep, setOtpStep] = useState(false);
  const [otp, setOtp] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!isOtpModalOpen) return null;

  const handleClose = () => {
    setIsOtpModalOpen(false);
    setOtpStep(false);
    setOtp('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    if (!agreed) {
      showToast('Please agree to Terms and Conditions to continue.');
      return;
    }
    setSubmitting(true);

    try {
      if (!otpStep) {
        const res = await sendOtp(phone, 'LOGIN');
        setOtpStep(true);
        showToast(res.demoOtp ? `OTP ${res.demoOtp} sent via MSG91` : 'OTP sent via MSG91');
        return;
      }
      await verifyOtp(phone || '+91 98422 11022', otp);
      handleClose();
      showToast('Logged in via Phone OTP!');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'OTP verification failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-md"
      onClick={handleClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Welcome to FindHub Login"
        className="w-full max-w-[430px] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* FindHub Gradient Header */}
        <div className="relative bg-gradient-to-r from-indigo-600 via-blue-600 to-teal-500 px-6 py-6 text-white">
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close modal"
            className="absolute right-4 top-4 rounded-full bg-white/15 p-1.5 text-white transition hover:bg-white/25"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-3">
            <img
              src="/findhub-logo.jpg"
              alt="FindHub"
              className="h-11 w-11 rounded-2xl border border-white/30 object-cover shadow-md"
            />
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                <Sparkles className="h-3 w-3" /> FindHub Pass
              </span>
              <h3 className="mt-1 font-display text-xl font-extrabold leading-tight">
                Welcome to FindHub
              </h3>
            </div>
          </div>
          <p className="mt-2 text-xs text-indigo-100">
            {t.modals.otpSubtitle || 'Instant OTP login for zero-spam local quotes & saved shops.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="mb-4 flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 text-[11px] font-medium text-slate-600">
            <span>✓ Verified Pros</span>
            <span>✓ Zero Spam Calls</span>
            <span>✓ Instant Quotes</span>
          </div>

          {/* Floating Label Phone Input */}
          <div className="relative rounded-xl border border-slate-300 bg-white px-3.5 py-3 transition focus-within:border-indigo-600 focus-within:ring-2 focus-within:ring-indigo-100">
            <label className="absolute -top-2.5 left-3 bg-white px-1.5 text-[11px] font-semibold text-slate-700">
              Mobile Number
            </label>
            <div className="flex items-center">
              <span className="border-r border-slate-200 pr-3 text-sm font-semibold text-slate-600">
                +91
              </span>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="98422 11022"
                className="w-full bg-transparent pl-3 text-sm font-semibold text-slate-900 outline-none placeholder:text-slate-400"
              />
            </div>
          </div>

          {otpStep && (
            <div className="mt-4">
              <label className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                {t.modals.demoOtpHint}
              </label>
              <input
                type="text"
                required
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="1234"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-bold tracking-widest outline-none focus:border-indigo-600"
              />
            </div>
          )}

          <div className="mt-4 flex items-center justify-between text-xs text-slate-600">
            <label className="flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 accent-indigo-600"
              />
              <span>Agree to Terms &amp; Privacy</span>
            </label>
            <button
              type="button"
              onClick={() => showToast('FindHub T&C and Privacy Policy accepted.')}
              className="text-[11px] font-semibold text-indigo-600 hover:underline"
            >
              View Policy
            </button>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mt-5 w-full rounded-xl bg-gradient-to-r from-indigo-600 to-teal-600 py-3 text-sm font-bold text-white shadow-md transition hover:from-indigo-700 hover:to-teal-700 disabled:opacity-60"
          >
            {otpStep ? t.modals.verifyOtp : 'Continue with OTP'}
          </button>

          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={handleClose}
              className="text-xs font-semibold text-slate-500 transition hover:text-slate-800"
            >
              Maybe Later
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
