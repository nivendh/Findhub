import React from 'react';

export function TravelVectorIcon({ type }: { type: 'flight' | 'bus' | 'train' | 'hotel' | 'car' }) {
  switch (type) {
    case 'flight':
      return (
        <svg viewBox="0 0 64 64" className="h-10 w-10" fill="none">
          <path
            d="M32 8l5 16 17 9v5l-17-4-2 13 6 5v4l-9-2-9 2v-4l6-5-2-13-17 4v-5l17-9 5-16z"
            fill="#93C5FD"
            stroke="#1E3A8A"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="22" r="2" fill="#1E3A8A" />
        </svg>
      );
    case 'bus':
      return (
        <svg viewBox="0 0 64 64" className="h-10 w-10" fill="none">
          <rect x="14" y="10" width="36" height="40" rx="7" fill="#FCA5A5" stroke="#1E293B" strokeWidth="2.2" />
          <rect x="18" y="16" width="28" height="16" rx="3" fill="#60A5FA" stroke="#1E293B" strokeWidth="2" />
          <circle cx="22" cy="40" r="3" fill="#FEF08A" stroke="#1E293B" strokeWidth="1.8" />
          <circle cx="42" cy="40" r="3" fill="#FEF08A" stroke="#1E293B" strokeWidth="1.8" />
          <rect x="18" y="50" width="7" height="5" rx="1.5" fill="#334155" />
          <rect x="39" y="50" width="7" height="5" rx="1.5" fill="#334155" />
        </svg>
      );
    case 'train':
      return (
        <svg viewBox="0 0 64 64" className="h-10 w-10" fill="none">
          <rect x="16" y="10" width="32" height="36" rx="6" fill="#FBCFE8" stroke="#1E293B" strokeWidth="2.2" />
          <rect x="20" y="16" width="24" height="13" rx="2.5" fill="#93C5FD" stroke="#1E293B" strokeWidth="2" />
          <circle cx="23" cy="37" r="2.5" fill="#F59E0B" stroke="#1E293B" strokeWidth="1.6" />
          <circle cx="41" cy="37" r="2.5" fill="#F59E0B" stroke="#1E293B" strokeWidth="1.6" />
          <path d="M22 46l-6 10M42 46l6 10M20 52h24" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'hotel':
      return (
        <svg viewBox="0 0 64 64" className="h-10 w-10" fill="none">
          <rect x="14" y="16" width="36" height="38" rx="3" fill="#FDBA74" stroke="#1E293B" strokeWidth="2.2" />
          <rect x="21" y="9" width="22" height="7" rx="2" fill="#F87171" stroke="#1E293B" strokeWidth="2" />
          <rect x="20" y="23" width="6" height="6" rx="1" fill="#FEF3C7" stroke="#1E293B" strokeWidth="1.6" />
          <rect x="29" y="23" width="6" height="6" rx="1" fill="#FEF3C7" stroke="#1E293B" strokeWidth="1.6" />
          <rect x="38" y="23" width="6" height="6" rx="1" fill="#FEF3C7" stroke="#1E293B" strokeWidth="1.6" />
          <rect x="20" y="33" width="6" height="6" rx="1" fill="#FEF3C7" stroke="#1E293B" strokeWidth="1.6" />
          <rect x="38" y="33" width="6" height="6" rx="1" fill="#FEF3C7" stroke="#1E293B" strokeWidth="1.6" />
          <rect x="27" y="42" width="10" height="12" rx="1.5" fill="#93C5FD" stroke="#1E293B" strokeWidth="1.8" />
        </svg>
      );
    case 'car':
      return (
        <svg viewBox="0 0 64 64" className="h-10 w-10" fill="none">
          <circle cx="22" cy="18" r="6" fill="#CBD5E1" stroke="#1E293B" strokeWidth="2" />
          <path d="M28 18h14m-4 0v5m-5-5v4" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
          <path d="M14 42l5-12h26l5 12v9H14v-9z" fill="#60A5FA" stroke="#1E293B" strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="20" y="33" width="24" height="6" rx="1.5" fill="#E0F2FE" stroke="#1E293B" strokeWidth="1.6" />
          <circle cx="20" cy="45" r="2.5" fill="#FEF08A" stroke="#1E293B" strokeWidth="1.6" />
          <circle cx="44" cy="45" r="2.5" fill="#FEF08A" stroke="#1E293B" strokeWidth="1.6" />
          <rect x="16" y="51" width="6" height="4" rx="1" fill="#1E293B" />
          <rect x="42" y="51" width="6" height="4" rx="1" fill="#1E293B" />
        </svg>
      );
  }
}

export function CategoryGridIcon({ id }: { id: string }) {
  const map: Record<string, React.ReactNode> = {
    restaurants: (
      <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none">
        <circle cx="24" cy="24" r="15" fill="#FDBA74" stroke="#1E293B" strokeWidth="1.8" />
        <circle cx="24" cy="24" r="10" fill="#FFF7ED" stroke="#1E293B" strokeWidth="1.6" />
        <path d="M20 17v14M20 17c-2 2-2 5 0 7M28 17v14M28 17l3 4-3 3" stroke="#EA580C" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
    hotels: (
      <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none">
        <rect x="11" y="12" width="26" height="28" rx="3" fill="#BAE6FD" stroke="#1E293B" strokeWidth="1.8" />
        <rect x="15" y="17" width="5" height="5" fill="#FDE047" stroke="#1E293B" strokeWidth="1.4" />
        <rect x="28" y="17" width="5" height="5" fill="#FDE047" stroke="#1E293B" strokeWidth="1.4" />
        <rect x="15" y="25" width="5" height="5" fill="#FDE047" stroke="#1E293B" strokeWidth="1.4" />
        <rect x="28" y="25" width="5" height="5" fill="#FDE047" stroke="#1E293B" strokeWidth="1.4" />
        <rect x="20" y="32" width="8" height="8" fill="#F97316" stroke="#1E293B" strokeWidth="1.5" />
      </svg>
    ),
    beauty: (
      <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none">
        <circle cx="24" cy="26" r="11" fill="#FDE68A" stroke="#1E293B" strokeWidth="1.8" />
        <path d="M16 20c0-6 16-6 16 0" fill="#64748B" stroke="#1E293B" strokeWidth="1.8" />
        <circle cx="24" cy="12" r="4" fill="#94A3B8" stroke="#1E293B" strokeWidth="1.6" />
        <circle cx="20" cy="26" r="1.3" fill="#1E293B" />
        <circle cx="28" cy="26" r="1.3" fill="#1E293B" />
      </svg>
    ),
    homedecor: (
      <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none">
        <rect x="10" y="22" width="20" height="12" rx="3" fill="#60A5FA" stroke="#1E293B" strokeWidth="1.8" />
        <path d="M12 22v-5h16v5" fill="#93C5FD" stroke="#1E293B" strokeWidth="1.8" />
        <path d="M35 14v22M31 14h8l-2-5h-4l-2 5z" fill="#FBBF24" stroke="#1E293B" strokeWidth="1.8" />
      </svg>
    ),
    astro: (
      <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none">
        <circle cx="24" cy="24" r="15" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.8" />
        <polygon points="24,11 35,31 13,31" fill="#FEF08A" stroke="#9A3412" strokeWidth="1.6" />
        <polygon points="24,37 35,17 13,17" fill="none" stroke="#9A3412" strokeWidth="1.6" />
      </svg>
    ),
    education: (
      <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none">
        <polygon points="24,11 40,19 24,27 8,19" fill="#6EE7B7" stroke="#1E293B" strokeWidth="1.8" />
        <path d="M14 23v9c0 3 4.5 5 10 5s10-2 10-5v-9" fill="#A7F3D0" stroke="#1E293B" strokeWidth="1.8" />
        <path d="M38 20v12" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
    renthire: (
      <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none">
        <path d="M10 23L24 11l14 12v15H10V23z" fill="#FDE68A" stroke="#1E293B" strokeWidth="1.8" />
        <rect x="20" y="27" width="8" height="11" fill="#60A5FA" stroke="#1E293B" strokeWidth="1.6" />
      </svg>
    ),
    hospitals: (
      <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none">
        <rect x="11" y="13" width="26" height="25" rx="3" fill="#E0F2FE" stroke="#1E293B" strokeWidth="1.8" />
        <path d="M24 19v12M18 25h12" stroke="#EF4444" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
    contractors: (
      <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none">
        <path d="M13 24c0-7 5-12 11-12s11 5 11 12H13z" fill="#FACC15" stroke="#1E293B" strokeWidth="1.8" />
        <rect x="11" y="24" width="26" height="4" rx="2" fill="#EAB308" stroke="#1E293B" strokeWidth="1.6" />
        <path d="M17 31v7h14v-7" fill="#93C5FD" stroke="#1E293B" strokeWidth="1.6" />
      </svg>
    ),
    pets: (
      <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none">
        <path d="M12 20l4-8 6 5h4l6-5 4 8v12c0 4-5 7-12 7s-12-3-12-7V20z" fill="#FDBA74" stroke="#1E293B" strokeWidth="1.8" />
        <circle cx="19" cy="25" r="1.5" fill="#1E293B" />
        <circle cx="29" cy="25" r="1.5" fill="#1E293B" />
        <polygon points="24,29 21,32 27,32" fill="#1E293B" />
      </svg>
    ),
    pg: (
      <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none">
        <rect x="10" y="13" width="28" height="25" rx="2" fill="#FDE68A" stroke="#1E293B" strokeWidth="1.8" />
        <path d="M10 25h28M15 21h10M15 33h10" stroke="#1E293B" strokeWidth="1.8" />
        <rect x="14" y="17" width="12" height="5" rx="1" fill="#60A5FA" stroke="#1E293B" strokeWidth="1.4" />
        <rect x="14" y="29" width="12" height="5" rx="1" fill="#60A5FA" stroke="#1E293B" strokeWidth="1.4" />
      </svg>
    ),
    realestate: (
      <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none">
        <circle cx="24" cy="18" r="6" fill="#FDE68A" stroke="#1E293B" strokeWidth="1.8" />
        <path d="M14 37c0-6 4.5-10 10-10s10 4 10 10" fill="#60A5FA" stroke="#1E293B" strokeWidth="1.8" />
        <rect x="29" y="23" width="9" height="12" rx="1" fill="#F97316" stroke="#1E293B" strokeWidth="1.6" />
      </svg>
    ),
    dentists: (
      <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none">
        <path
          d="M16 14c-4 0-6 4-5 10 1 5 3 13 6 13 2 0 3-4 5-8 1-2 3-2 4 0 2 4 3 8 5 8 3 0 5-8 6-13 1-6-1-10-5-10-3 0-5 2-8 2s-5-2-8-2z"
          fill="#E0F2FE"
          stroke="#1E293B"
          strokeWidth="1.8"
        />
        <path d="M24 20v6M21 23h6" stroke="#0284C7" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
    gym: (
      <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none">
        <rect x="8" y="18" width="5" height="12" rx="1.5" fill="#4ADE80" stroke="#1E293B" strokeWidth="1.8" />
        <rect x="35" y="18" width="5" height="12" rx="1.5" fill="#4ADE80" stroke="#1E293B" strokeWidth="1.8" />
        <rect x="13" y="15" width="4" height="18" rx="1.5" fill="#22C55E" stroke="#1E293B" strokeWidth="1.8" />
        <rect x="31" y="15" width="4" height="18" rx="1.5" fill="#22C55E" stroke="#1E293B" strokeWidth="1.8" />
        <path d="M17 24h14" stroke="#1E293B" strokeWidth="3" />
      </svg>
    ),
    loans: (
      <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none">
        <path d="M16 17h16l-3-5h-10l-3 5z" fill="#FDE047" stroke="#1E293B" strokeWidth="1.8" />
        <path d="M14 23c-3 4-3 14 2 16h16c5-2 5-12 2-16l-4-6H18l-4 6z" fill="#FEF08A" stroke="#1E293B" strokeWidth="1.8" />
        <circle cx="29" cy="31" r="6" fill="#4ADE80" stroke="#1E293B" strokeWidth="1.6" />
        <text x="26.5" y="34.5" fontSize="9" fontWeight="bold" fill="#1E293B">₹</text>
      </svg>
    ),
    events: (
      <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none">
        <path d="M10 14l14 6 14-6" stroke="#EC4899" strokeWidth="2.5" strokeLinecap="round" />
        <polygon points="15,16 19,25 11,25" fill="#F472B6" stroke="#1E293B" strokeWidth="1.4" />
        <polygon points="24,20 28,29 20,29" fill="#FBBF24" stroke="#1E293B" strokeWidth="1.4" />
        <polygon points="33,16 37,25 29,25" fill="#60A5FA" stroke="#1E293B" strokeWidth="1.4" />
        <rect x="13" y="32" width="22" height="6" rx="2" fill="#A78BFA" stroke="#1E293B" strokeWidth="1.6" />
      </svg>
    ),
    driving: (
      <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none">
        <path d="M10 28l4-10h20l4 10v8H10v-8z" fill="#60A5FA" stroke="#1E293B" strokeWidth="1.8" />
        <rect x="18" y="13" width="12" height="5" rx="1" fill="#FACC15" stroke="#1E293B" strokeWidth="1.6" />
        <circle cx="16" cy="36" r="3" fill="#1E293B" />
        <circle cx="32" cy="36" r="3" fill="#1E293B" />
      </svg>
    ),
    packers: (
      <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none">
        <rect x="8" y="17" width="20" height="15" rx="2" fill="#FBBF24" stroke="#1E293B" strokeWidth="1.8" />
        <path d="M28 21h9l4 6v5H28V21z" fill="#60A5FA" stroke="#1E293B" strokeWidth="1.8" />
        <circle cx="15" cy="34" r="3.5" fill="#334155" />
        <circle cx="34" cy="34" r="3.5" fill="#334155" />
      </svg>
    ),
    courier: (
      <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none">
        <rect x="13" y="14" width="22" height="20" rx="2" fill="#FDBA74" stroke="#1E293B" strokeWidth="1.8" />
        <path d="M13 21h22M21 14v7h6v-7" stroke="#1E293B" strokeWidth="1.6" />
        <path d="M8 26h4M7 30h5" stroke="#0076D7" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  };

  return (
    map[id] || (
      <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none">
        <rect x="12" y="12" width="24" height="24" rx="6" fill="#93C5FD" stroke="#1E293B" strokeWidth="1.8" />
      </svg>
    )
  );
}
