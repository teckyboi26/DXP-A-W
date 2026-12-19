import { ChevronRight, Star } from 'lucide-react';
import { ReactNode } from 'react';
import { AnwLogo } from './AnwLogo';

interface RootyPointsCardProps {
  rootyPoints: number;
  memberName?: string;
  tierLabel?: string;
  onActionClick?: () => void;
  rightSlot?: ReactNode;
  variant?: 'home' | 'vouchers';
}

export function RootyPointsCard({
  rootyPoints,
  memberName = 'Amirul',
  tierLabel = 'Gold Bear',
  onActionClick,
  rightSlot,
  variant = 'home',
}: RootyPointsCardProps) {
  const nextMilestone = 1500;
  const remaining = nextMilestone - (rootyPoints % nextMilestone);
  const progress = Math.min(100, Math.round(((rootyPoints % nextMilestone) / nextMilestone) * 100));

  return (
    <div
      className={`relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#3D1D0B] via-[#512812] to-[#2C1307] text-white ring-1 ring-inset ring-white/15 shadow-[0_10px_30px_-10px_rgba(44,19,7,0.45)] ${
        variant === 'home' ? 'p-5 sm:p-6 flex flex-col justify-between gap-5' : 'p-6 sm:p-7'
      }`}
    >
      {/* Apple Wallet–style subtle top specular sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
      />

      {/* ZUS-style Full-Bleed Edge-to-Edge Graphic Card Artwork */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 260"
        preserveAspectRatio="xMaxYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full select-none"
      >
        <defs>
          <linearGradient id="anwWaveGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5A623" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#F26522" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#B8430E" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="anwWaveAmber" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F26522" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FCD385" stopOpacity="0.7" />
          </linearGradient>
          <linearGradient id="anwWaveSoft" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5A623" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#F26522" stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id="anwMugGold" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFE1A3" />
            <stop offset="100%" stopColor="#E69A24" />
          </linearGradient>
          <pattern
            id="anwDinerDots"
            x="0"
            y="0"
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="4" cy="4" r="1.2" fill="#F5A623" fillOpacity="0.14" />
            <circle cx="16" cy="16" r="1.2" fill="#FFFFFF" fillOpacity="0.08" />
          </pattern>
        </defs>

        <rect width="600" height="260" fill="url(#anwDinerDots)" />
        <circle cx="520" cy="40" r="190" fill="#F26522" fillOpacity="0.16" />

        <path
          d="M 335 260 C 375 185, 455 150, 470 72 C 480 28, 515 6, 560 0 L 600 0 L 600 260 Z"
          fill="url(#anwWaveSoft)"
        />
        <path
          d="M 375 260 C 415 190, 480 165, 502 88 C 516 42, 550 16, 600 4 L 600 260 Z"
          fill="url(#anwWaveAmber)"
        />
        <path
          d="M 422 260 C 452 200, 505 178, 535 110 C 554 66, 578 44, 600 34 L 600 260 Z"
          fill="url(#anwWaveGold)"
        />
        <path
          d="M 465 260 C 492 214, 536 196, 566 142 C 580 116, 591 102, 600 94 L 600 260 Z"
          fill="#3A1B0B"
          fillOpacity="0.88"
        />

        {/* Minimalist Frosty Mug Heritage Emblem */}
        <g transform="translate(508, 152)" opacity="0.95">
          <path
            d="M 46 26 H 56 C 62 26, 65 30, 65 36 V 54 C 65 60, 62 64, 56 64 H 46"
            fill="none"
            stroke="url(#anwMugGold)"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          <rect
            x="6"
            y="18"
            width="42"
            height="58"
            rx="7"
            fill="#281106"
            stroke="url(#anwMugGold)"
            strokeWidth="3.5"
          />
          <line x1="17" y1="34" x2="17" y2="66" stroke="#F5A623" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round" />
          <line x1="27" y1="36" x2="27" y2="66" stroke="#F5A623" strokeOpacity="0.25" strokeWidth="3" strokeLinecap="round" />
          <line x1="37" y1="34" x2="37" y2="66" stroke="#F5A623" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round" />
          <path
            d="M 6 22 C 4 12, 12 8, 18 11 C 21 4, 33 4, 37 11 C 44 8, 51 13, 48 22 C 44 25, 38 24, 35 23 C 31 27, 23 26, 20 23 C 15 25, 10 25, 6 22 Z"
            fill="url(#anwMugGold)"
          />
          <path
            d="M 16 23 V 31 C 16 33.5, 20 33.5, 20 31 V 23 Z"
            fill="url(#anwMugGold)"
          />
        </g>
      </svg>

      {/* Content Layer */}
      {variant === 'home' ? (
        <>
          <div className="relative z-10 flex items-start justify-between gap-3">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <AnwLogo size="sm" />
                <span className="text-xs font-semibold text-[#F1DEC9]">
                  RootyPoints · {memberName}
                </span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold tracking-tight tabular-nums font-display">
                  {rootyPoints.toLocaleString()}
                </span>
                <span className="text-xs font-bold text-[#F8BE52]">pts</span>
              </div>
            </div>

            {onActionClick && (
              <button
                type="button"
                onClick={onActionClick}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-black/25 hover:bg-black/35 backdrop-blur-md text-xs font-semibold text-[#FCD385] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Star className="w-3.5 h-3.5 fill-[#FCD385]" />
                <span>{tierLabel}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="relative z-10 space-y-2 max-w-[78%]">
            <div className="flex items-center justify-between text-[11px] text-[#F1DEC9]">
              <span>{remaining} pts to free RB Float</span>
              <span className="font-semibold tabular-nums">{progress}%</span>
            </div>
            <div className="h-1.5 rounded-full bg-black/30 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#F5A623] to-[#FFE099] transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </>
      ) : (
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-md">
            <div className="flex items-center gap-2.5">
              <AnwLogo size="sm" />
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FCD385]">
                <Star className="w-3.5 h-3.5 fill-[#FCD385]" />
                <span>{tierLabel} Member · Est. 1963</span>
              </span>
            </div>
            <p className="text-3xl sm:text-4xl font-extrabold tracking-tight tabular-nums font-display">
              {rootyPoints.toLocaleString()}{' '}
              <span className="text-sm font-sans font-semibold text-[#F1DEC9]">
                RootyPoints
              </span>
            </p>
            <p className="text-xs text-[#EBD2BD]">
              Earn 2 RootyPoints for every RM 1 spent on Delivery, Self-Pickup, and Dine-In orders.
            </p>
          </div>
          {rightSlot && <div className="relative z-10">{rightSlot}</div>}
        </div>
      )}
    </div>
  );
}
