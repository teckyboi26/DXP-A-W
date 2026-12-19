import { CreditCard, MapPin, User } from 'lucide-react';
import {
  OUTLETS,
  Outlet,
  TIME_PRESETS,
  TimePresetId,
  TimeWeatherPreset,
} from '../data/anwData';

interface AccountPageProps {
  outlet: Outlet;
  onSelectOutlet: (outlet: Outlet) => void;
  preset: TimeWeatherPreset;
  onSelectPreset: (id: TimePresetId) => void;
  rootyPoints: number;
}

export function AccountPage({
  outlet,
  onSelectOutlet,
  preset,
  onSelectPreset,
  rootyPoints,
}: AccountPageProps) {
  return (
    <div className="bg-[#F5F5F7] text-[#1D1D1F] min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-9 space-y-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Account</h1>

        {/* Member Profile Card */}
        <section className="apple-card rounded-[24px] p-6 flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-[#4E2A14] text-white flex items-center justify-center shrink-0">
            <User className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold">Amirul Hakim</h2>
            <p className="text-xs text-[#6E6E73]">
              +60 12-348 9012 · amirul.hakim@email.my · {rootyPoints.toLocaleString()} RootyPoints
            </p>
          </div>
        </section>

        {/* Saved Address, Payment, Preferred Outlet */}
        <section className="apple-card rounded-[24px] divide-y divide-black/[0.06]">
          <div className="p-5 sm:p-6 flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#F26522] mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-extrabold">Saved Delivery Address</p>
                <p className="text-xs text-[#6E6E73] mt-0.5">
                  No. 18, Jalan Sierra 4/2, Bandar 16 Sierra, 47120 Puchong, Selangor
                </p>
              </div>
            </div>
          </div>

          <div className="p-5 sm:p-6 flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <CreditCard className="w-4 h-4 text-[#F26522] mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-extrabold">Default Payment Method</p>
                <p className="text-xs text-[#6E6E73] mt-0.5">
                  Touch &apos;n Go eWallet (Linked for Express Checkout) · Maybank Visa ••4821
                </p>
              </div>
            </div>
          </div>

          <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-sm font-extrabold">Preferred Outlet</p>
              <p className="text-xs text-[#6E6E73] mt-0.5">{outlet.address}</p>
            </div>
            <select
              value={outlet.id}
              onChange={(e) => {
                const next = OUTLETS.find((o) => o.id === e.target.value);
                if (next) onSelectOutlet(next);
              }}
              aria-label="Preferred outlet"
              className="px-3.5 py-2 rounded-full border border-black/[0.08] bg-[#F5F5F7] text-xs font-bold text-[#1D1D1F] cursor-pointer"
            >
              {OUTLETS.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.name}
                </option>
              ))}
            </select>
          </div>
        </section>

        {/* Quiet Prototype Preview Switcher */}
        <section className="apple-card rounded-[24px] p-5 sm:p-6 space-y-3">
          <div>
            <p className="text-sm font-extrabold">Time &amp; Weather Preview</p>
            <p className="text-xs text-[#6E6E73] mt-0.5">
              Switch time of day and weather to preview how Rooty AI adapts automatically.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {TIME_PRESETS.map((item) => {
              const active = item.id === preset.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectPreset(item.id)}
                  className={`px-4 py-2 min-h-[38px] rounded-full text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#F26522] text-white shadow-xs'
                      : 'bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E8E8ED]'
                  }`}
                >
                  {item.shortLabel}
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
