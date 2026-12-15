import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, MapPin, Plus, ShieldCheck, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CITIES_LOCALITIES } from '../data/mockData';
import { getConstituencyLabel, getDistrictLabel } from '../data/tamilNaduLocations';
import { CategoryType } from '../types';

export function FreeListingWizardPage() {
  const { language, t, categories, addListing, uploadImage, selectedCity, selectedLocality } = useApp();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState('+91 98422 55443');
  const [otp, setOtp] = useState('1234');
  const [title, setTitle] = useState('');
  const [categoryId, setCategoryId] = useState(1);
  const [categoryType, setCategoryType] = useState<CategoryType>('SHOP');
  const [city, setCity] = useState(selectedCity);
  const [locality, setLocality] = useState(selectedLocality);
  const [address, setAddress] = useState('');
  const [pincode, setPincode] = useState('641002');
  const [lat, setLat] = useState(11.0085);
  const [lng, setLng] = useState(76.9512);
  const [hours, setHours] = useState('09:00 AM - 09:00 PM');
  const [delivery, setDelivery] = useState(true);
  const [payments, setPayments] = useState<('UPI' | 'Cash' | 'Card')[]>(['UPI', 'Cash']);
  const [photos, setPhotos] = useState<string[]>([
    'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=900&q=80',
  ]);
  const [catalogItems, setCatalogItems] = useState<
    { name: string; price: number; desc: string }[]
  >([{ name: 'Standard Service / Product', price: 499, desc: 'Quality guaranteed' }]);

  const completeness = useMemo(() => {
    let score = 0.25;
    if (title.trim()) score += 0.2;
    if (address.trim()) score += 0.2;
    if (hours.trim()) score += 0.15;
    if (catalogItems.length > 0) score += 0.2;
    return Math.min(1, Number(score.toFixed(2)));
  }, [title, address, hours, catalogItems]);

  const togglePayment = (mode: 'UPI' | 'Cash' | 'Card') => {
    setPayments((prev) =>
      prev.includes(mode) ? prev.filter((p) => p !== mode) : [...prev, mode]
    );
  };

  const handleFinish = async (e: React.FormEvent) => {
    e.preventDefault();
    const cat = categories.find((c) => c.CategoryID === categoryId) || categories[0];

    const created = await addListing({
      CategoryID: categoryId,
      CategoryType: categoryType,
      Title: title || 'New Local Business',
      City: city,
      Locality: locality,
      AddressText: address || `${locality}, ${city}`,
      SearchTags: [cat.CategoryName.toLowerCase(), locality.toLowerCase()],
      Pincode: pincode,
      Lat: lat,
      Long: lng,
      DistanceKM: 0.4,
      Photos: photos,
      ShopDetails: {
        BusinessHours: hours,
        IsOpenNow: true,
        DeliveryAvailable: delivery,
        PaymentOptions: payments.length ? payments : ['Cash'],
        ContactPhone: phone,
        ContactWhatsApp: phone.replace(/\D/g, ''),
      },
      CatalogItems: catalogItems.map((c) => ({
        ItemName: c.name,
        ItemDescription: c.desc,
        Price: c.price,
        ImageUrl: photos[0],
        IsAvailable: true,
      })),
    });

    if (created) {
      navigate('/admin');
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-slate-900">
            List Your Business Free
          </h1>
          <p className="text-xs text-slate-500">
            Create your mobile micro-site in 5 quick steps & get verified
          </p>
        </div>
        <div className="rounded-xl border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs">
          <span className="text-slate-600">Profile Completeness: </span>
          <span className="font-extrabold text-blue-700">
            {Math.round(completeness * 100)}%
          </span>
        </div>
      </div>

      {/* Stepper */}
      <div className="mb-6 grid grid-cols-5 gap-2">
        {['OTP Auth', 'Business Info', 'GPS Pin-Drop', 'Hours & Pay', 'Catalogue'].map(
          (label, idx) => {
            const s = idx + 1;
            return (
              <button
                key={label}
                type="button"
                onClick={() => setStep(s)}
                className={`rounded-xl border py-2 text-center text-[11px] font-semibold transition ${
                  step === s
                    ? 'border-blue-600 bg-blue-600 text-white'
                    : step > s
                    ? 'border-green-200 bg-green-50 text-green-700'
                    : 'border-slate-200 bg-white text-slate-500'
                }`}
              >
                {s}. {label}
              </button>
            );
          }
        )}
      </div>

      <form
        onSubmit={handleFinish}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        {step === 1 && (
          <div className="space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Step 1: Mobile OTP Authentication
            </h2>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Business Mobile Number
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                <ShieldCheck className="h-4 w-4 text-green-600" />
                OTP Code (Demo: 1234)
              </label>
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Step 2: Business Title & Category
            </h2>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Business / Shop Name
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Sri Lakshmi Hardware & Electricals"
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Primary Category
                </label>
                <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none"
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
                  Listing Type
                </label>
                <select
                  value={categoryType}
                  onChange={(e) => setCategoryType(e.target.value as CategoryType)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none"
                >
                  <option value="SHOP">Local Retail Shop</option>
                  <option value="SERVICE">Home / Professional Service</option>
                  <option value="RENTAL">Rental House / PG</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Step 3: Address & Interactive GPS Pin-Drop
            </h2>
            <div className="grid gap-3 sm:grid-cols-3">
              <select
                value={city}
                onChange={(e) => {
                  setCity(e.target.value);
                  setLocality(CITIES_LOCALITIES[e.target.value][0]);
                }}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm"
              >
                {Object.keys(CITIES_LOCALITIES).map((c) => (
                  <option key={c} value={c}>
                    {getDistrictLabel(c, language)}
                  </option>
                ))}
              </select>
              <select
                value={locality}
                onChange={(e) => setLocality(e.target.value)}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm"
              >
                {CITIES_LOCALITIES[city].map((l) => (
                  <option key={l} value={l}>
                    {getConstituencyLabel(l, language)}
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="Pincode"
                className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
              />
            </div>

            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Door No, Street Name, Landmark"
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            />

            {/* Interactive Pin-Drop Mock */}
            <div
              onClick={() => {
                setLat(Number((11.005 + Math.random() * 0.02).toFixed(4)));
                setLng(Number((76.945 + Math.random() * 0.02).toFixed(4)));
              }}
              className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-blue-300 bg-blue-50/70 p-6 text-center transition hover:bg-blue-50"
            >
              <MapPin className="h-7 w-7 text-orange-500" />
              <p className="mt-2 text-xs font-bold text-slate-800">
                Click anywhere here to drop GPS pin (Leaflet / OpenStreetMap)
              </p>
              <p className="mt-1 text-xs text-blue-700">
                Captured Coordinates: {lat}, {lng}
              </p>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Step 4: Operating Hours & Payment Modes
            </h2>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Working Hours
              </label>
              <input
                type="text"
                value={hours}
                onChange={(e) => setHours(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-700">
                Accepted Payment Modes
              </label>
              <div className="flex gap-2">
                {(['UPI', 'Cash', 'Card'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => togglePayment(m)}
                    className={`rounded-xl border px-4 py-2 text-xs font-semibold ${
                      payments.includes(m)
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
            <label className="flex items-center gap-2 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={delivery}
                onChange={(e) => setDelivery(e.target.checked)}
                className="h-4 w-4 accent-blue-600"
              />
              Home Delivery / On-Site Visit Available
            </label>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Storefront Photo (Optional Upload to Server)
              </label>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const reader = new FileReader();
                  reader.onload = async () => {
                    if (typeof reader.result === 'string') {
                      const uploadedUrl = await uploadImage(reader.result, 'listings');
                      if (uploadedUrl) {
                        setPhotos([uploadedUrl]);
                      }
                    }
                  };
                  reader.readAsDataURL(file);
                }}
                className="text-xs text-slate-600"
              />
            </div>

            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Step 5: Micro-Site Catalogue Builder
              </h2>
              <button
                type="button"
                onClick={() =>
                  setCatalogItems((prev) => [
                    ...prev,
                    { name: '', price: 0, desc: '' },
                  ])
                }
                className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700"
              >
                <Plus className="h-3.5 w-3.5" /> Add Item
              </button>
            </div>

            {catalogItems.map((item, idx) => (
              <div
                key={idx}
                className="grid gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 sm:grid-cols-12"
              >
                <input
                  type="text"
                  placeholder="Item / Service Name"
                  value={item.name}
                  onChange={(e) => {
                    const copy = [...catalogItems];
                    copy[idx].name = e.target.value;
                    setCatalogItems(copy);
                  }}
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs sm:col-span-5"
                />
                <input
                  type="number"
                  placeholder="Price (₹)"
                  value={item.price}
                  onChange={(e) => {
                    const copy = [...catalogItems];
                    copy[idx].price = Number(e.target.value);
                    setCatalogItems(copy);
                  }}
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs sm:col-span-3"
                />
                <input
                  type="text"
                  placeholder="Short description"
                  value={item.desc}
                  onChange={(e) => {
                    const copy = [...catalogItems];
                    copy[idx].desc = e.target.value;
                    setCatalogItems(copy);
                  }}
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs sm:col-span-3"
                />
                <button
                  type="button"
                  onClick={() =>
                    setCatalogItems((prev) => prev.filter((_, i) => i !== idx))
                  }
                  className="flex items-center justify-center rounded-lg text-red-500 hover:bg-red-50 sm:col-span-1"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
          <button
            type="button"
            disabled={step === 1}
            onClick={() => setStep((s) => Math.max(1, s - 1))}
            className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 disabled:opacity-40"
          >
            Previous
          </button>

          {step < 5 ? (
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(5, s + 1))}
              className="rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-700"
            >
              Save & Continue →
            </button>
          ) : (
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-green-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-green-700"
            >
              <CheckCircle2 className="h-4 w-4" />
              Submit for Verification
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
