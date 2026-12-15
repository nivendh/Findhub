import React, { useState } from 'react';
import { Phone, ShieldCheck, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function PhoneOtpModal() {
  const { t, isOtpModalOpen, setIsOtpModalOpen, sendOtp, verifyOtp, showToast } = useApp();
  const [phone, setPhone] = useState('');
  const [otpStep, setOtpStep] = useState(false);
  const [otp, setOtp] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!isOtpModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);

    try {
      if (!otpStep) {
        const res = await sendOtp(phone, 'LOGIN');
        setOtpStep(true);
        showToast(res.demoOtp ? `OTP ${res.demoOtp} sent via MSG91` : 'OTP sent via MSG91');
        return;
      }
      await verifyOtp(phone || '+91 98422 11022', otp);
      setIsOtpModalOpen(false);
      setOtpStep(false);
      setOtp('');
      showToast('Logged in via Phone OTP!');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'OTP verification failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
      <div className="w-full max-w-sm overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div className="flex items-center gap-2">
            <Phone className="h-4 w-4 text-blue-600" />
            <h3 className="font-display text-base font-bold text-slate-900">
              {t.modals.otpTitle}
            </h3>
          </div>
          <button
            onClick={() => setIsOtpModalOpen(false)}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-5">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              {t.modals.phoneLabel}
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98422 11022"
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            />
          </div>

          {otpStep && (
            <div>
              <label className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                <ShieldCheck className="h-4 w-4 text-green-600" />
                {t.modals.demoOtpHint}
              </label>
              <input
                type="text"
                required
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="1234"
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm tracking-widest outline-none focus:border-blue-500"
              />
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
          >
            {otpStep ? t.modals.verifyOtp : t.modals.sendOtp}
          </button>
        </form>
      </div>
    </div>
  );
}
