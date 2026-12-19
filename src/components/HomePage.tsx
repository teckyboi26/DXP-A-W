import { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronRight, MapPin, Plus } from 'lucide-react';
import {
  MENU_ITEMS,
  MenuItem,
  OrderMode,
  OUTLETS,
  Outlet,
  PageId,
  TimeWeatherPreset,
} from '../data/anwData';
import { FoodImage } from './FoodImage';
import { RootyPointsCard } from './RootyPointsCard';
import { RootyAiMark } from './RootyAiMark';

interface HomePageProps {
  preset: TimeWeatherPreset;
  outlet: Outlet;
  onSelectOutlet: (outlet: Outlet) => void;
  orderMode: OrderMode;
  onSelectOrderMode: (mode: OrderMode) => void;
  rootyPoints: number;
  onOneClickReorder: () => void;
  onQuickAddNightOwlCart: (itemId: string) => void;
  onAddItem: (item: MenuItem, customPrice?: number, isContextualUpsell?: boolean) => void;
  onNavigate: (page: PageId) => void;
}

const ORDER_MODES: OrderMode[] = ['Delivery', 'Self-Pickup', 'Dine-In'];

export function HomePage({
  preset,
  outlet,
  onSelectOutlet,
  orderMode,
  onSelectOrderMode,
  rootyPoints,
  onOneClickReorder,
  onQuickAddNightOwlCart,
  onAddItem,
  onNavigate,
}: HomePageProps) {
  const [showAiReason, setShowAiReason] = useState(false);

  const usualItem = MENU_ITEMS.find((m) => m.id === preset.usualItemId) ?? MENU_ITEMS[0];
  const upsellItem = MENU_ITEMS.find((m) => m.id === preset.upsellItemId);
  const usualTotal = Number((usualItem.price * preset.usualQty).toFixed(2));
  const popularItems = MENU_ITEMS.filter((m) =>
    ['mozza-combo', 'aroma-chicken-2pc', 'beef-coney', 'rb-float'].includes(m.id)
  );

  return (
    <div className="bg-[#F5F5F7] text-[#1D1D1F]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-9 space-y-8">
        {/* 1. RootyPoints Card & Order Method */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex-1 flex flex-col [&>div]:flex-1">
              <RootyPointsCard
                rootyPoints={rootyPoints}
                onActionClick={() => onNavigate('vouchers')}
                variant="home"
              />
            </div>
          </div>

          <div className="lg:col-span-7 apple-card rounded-[24px] p-5 sm:p-6 flex flex-col justify-between gap-5">
            {/* Apple-inspired Segmented Control */}
            <div
              className="grid grid-cols-3 gap-1 p-1 rounded-2xl bg-[#EFEFF4]"
              role="group"
              aria-label="Order method"
            >
              {ORDER_MODES.map((mode) => {
                const active = orderMode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => onSelectOrderMode(mode)}
                    className={`py-2.5 px-3 rounded-[12px] text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-white text-[#F26522] shadow-xs'
                        : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                    }`}
                  >
                    {mode}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-4 pt-1">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-full bg-[#FFF3EB] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#F26522]" />
                </div>
                <div className="min-w-0">
                  <label htmlFor="home-outlet-select" className="sr-only">
                    Choose A&amp;W Outlet
                  </label>
                  <select
                    id="home-outlet-select"
                    value={outlet.id}
                    onChange={(e) => {
                      const next = OUTLETS.find((o) => o.id === e.target.value);
                      if (next) onSelectOutlet(next);
                    }}
                    className="font-display text-base font-extrabold text-[#1D1D1F] bg-transparent focus:outline-none cursor-pointer truncate max-w-full"
                  >
                    {OUTLETS.map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.name} ({o.distance})
                      </option>
                    ))}
                  </select>
                  <p className="text-xs text-[#6E6E73] truncate">
                    {outlet.address} · {outlet.hours}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="text-xs sm:text-sm font-bold text-[#F26522] hover:text-[#D95314] inline-flex items-center gap-0.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Full Menu</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* 2. Rooty AI Personalised Card (Apple Intelligence–inspired luminous rim, warm & customer-friendly) */}
        {preset.isNightOwl ? (
          <section className="anw-ai-ring-dark rounded-[26px]">
            <div className="rounded-[24.5px] overflow-hidden bg-[#1D1510] text-white">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F5A623]">
                        <RootyAiMark className="w-4 h-4" />
                        <span>Rooty AI · Night Owl · 10 PM – 2 AM</span>
                      </p>
                      <button
                        type="button"
                        onClick={() => setShowAiReason((v) => !v)}
                        aria-expanded={showAiReason}
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-[#D6C6B8] hover:text-white cursor-pointer"
                      >
                        <span>Why this pick?</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform ${
                            showAiReason ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    </div>

                    {showAiReason && (
                      <p className="text-xs text-[#E7D8C9] leading-relaxed animate-fade-up">
                        Picked for you: {preset.aiReasonSummary} at {outlet.name}.
                      </p>
                    )}

                    <h1 className="text-2xl sm:text-3xl font-extrabold leading-tight tracking-tight">
                      Order direct tonight for a free add-on.
                    </h1>
                    <p className="text-sm text-[#D6C6B8] max-w-lg leading-relaxed">
                      Spend RM 25 or more on the A&amp;W app and pick a free Large RB Float,
                      Beef Coney, or Curly Fries—added right to your bag.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onQuickAddNightOwlCart('supper-coney-box')}
                      className="inline-flex items-center gap-2 px-6 py-3 min-h-[46px] rounded-full bg-[#F26522] hover:bg-[#D95314] text-white text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shadow-sm"
                    >
                      <span>Order Supper Box · RM 28.00</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onQuickAddNightOwlCart('supper-single-set')}
                      className="inline-flex items-center gap-2 px-5 py-3 min-h-[46px] rounded-full bg-white/12 hover:bg-white/18 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Supper Set · RM 19.00</span>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5 min-h-[220px] lg:min-h-full bg-[#2C1E17]">
                  <FoodImage
                    src={usualItem.image}
                    alt={usualItem.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </section>
        ) : preset.isAfternoonDrop ? (
          <section className="anw-ai-ring rounded-[26px]">
            <div className="rounded-[24.5px] overflow-hidden bg-white">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F26522]">
                        <RootyAiMark className="w-4 h-4" />
                        <span>Rooty AI · Afternoon Deal · 3 PM – 5 PM</span>
                      </p>
                      <button
                        type="button"
                        onClick={() => setShowAiReason((v) => !v)}
                        aria-expanded={showAiReason}
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-[#6E6E73] hover:text-[#1D1D1F] cursor-pointer"
                      >
                        <span>Why this pick?</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform ${
                            showAiReason ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    </div>

                    {showAiReason && (
                      <p className="text-xs text-[#6E6E73] leading-relaxed animate-fade-up">
                        Picked for you: {preset.aiReasonSummary} at {outlet.name}.
                      </p>
                    )}

                    <h1 className="text-2xl sm:text-3xl font-extrabold leading-tight tracking-tight">
                      RB Float &amp; Curly Fries Duo — RM 9.90
                    </h1>
                    <p className="text-sm text-[#6E6E73] max-w-lg leading-relaxed">
                      Cool down this {preset.weather.toLowerCase()} afternoon with an RB Float
                      and Curly Fries at {outlet.name} until 5:00 PM.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={onOneClickReorder}
                      className="inline-flex items-center gap-2 px-6 py-3 min-h-[46px] rounded-full bg-[#F26522] hover:bg-[#D95314] text-white text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shadow-sm"
                    >
                      <span>Order Duo · RM 9.90</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('menu')}
                      className="inline-flex items-center gap-2 px-5 py-3 min-h-[46px] rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] text-[#1D1D1F] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Menu</span>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5 min-h-[220px] lg:min-h-full bg-[#F5F5F7]">
                  <FoodImage
                    src={usualItem.image}
                    alt={usualItem.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </section>
        ) : (
          <section className="anw-ai-ring rounded-[26px]">
            <div className="rounded-[24.5px] overflow-hidden bg-white">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F26522]">
                        <RootyAiMark className="w-4 h-4" />
                        <span>Rooty AI · Picked for You · {preset.weather}</span>
                      </p>
                      <button
                        type="button"
                        onClick={() => setShowAiReason((v) => !v)}
                        aria-expanded={showAiReason}
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-[#6E6E73] hover:text-[#1D1D1F] cursor-pointer"
                      >
                        <span>Why this pick?</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform ${
                            showAiReason ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    </div>

                    {showAiReason && (
                      <p className="text-xs text-[#6E6E73] leading-relaxed animate-fade-up">
                        Picked for you: {preset.aiReasonSummary} at {outlet.name}.
                      </p>
                    )}

                    <h1 className="text-2xl sm:text-3xl font-extrabold leading-tight tracking-tight">
                      Your Usual: {preset.usualLabel}
                    </h1>
                    <p className="text-sm text-[#6E6E73] max-w-lg leading-relaxed">
                      Ready for {orderMode.toLowerCase()} at {outlet.name} with Touch &apos;n Go eWallet.
                    </p>
                  </div>

                  {/* Clean Apple-style Rooty AI Weather Pairing Strip */}
                  {upsellItem && (
                    <div className="rounded-2xl bg-[#FFF8F3] border border-[#F6D5B8] px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="min-w-0 space-y-0.5">
                        <p className="text-[11px] font-bold text-[#F26522] inline-flex items-center gap-1">
                          <RootyAiMark className="w-3.5 h-3.5" />
                          <span>Suggested Pairing</span>
                        </p>
                        <p className="text-sm font-bold text-[#1D1D1F]">
                          {preset.upsellHeadline}
                        </p>
                        <p className="text-xs text-[#6E6E73]">{preset.upsellSubtext}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onAddItem(upsellItem, preset.upsellPrice, true)}
                        className="px-4 py-2 min-h-[38px] rounded-full bg-[#4E2A14] hover:bg-[#3A1E0E] text-white text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer tabular-nums transition-colors"
                      >
                        +RM {preset.upsellPrice.toFixed(2)}
                      </button>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={onOneClickReorder}
                      className="inline-flex items-center gap-2 px-6 py-3 min-h-[46px] rounded-full bg-[#F26522] hover:bg-[#D95314] text-white text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shadow-sm tabular-nums"
                    >
                      <span>Reorder · RM {usualTotal.toFixed(2)}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('menu')}
                      className="inline-flex items-center gap-2 px-5 py-3 min-h-[46px] rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] text-[#1D1D1F] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Full Menu</span>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5 min-h-[220px] lg:min-h-full bg-[#F5F5F7]">
                  <FoodImage
                    src={usualItem.image}
                    alt={usualItem.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 3. Popular A&W Signatures Grid */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              Popular at A&amp;W
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="text-sm font-bold text-[#F26522] hover:text-[#D95314] inline-flex items-center gap-0.5 cursor-pointer"
            >
              <span>See all</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {popularItems.map((item) => (
              <article
                key={item.id}
                className="apple-card rounded-[22px] overflow-hidden flex flex-col hover:-translate-y-0.5 transition-transform duration-150"
              >
                <div className="aspect-[4/3] w-full bg-[#EFEFF4] overflow-hidden">
                  <FoodImage
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between gap-3.5">
                  <div className="space-y-1">
                    <h3 className="text-base font-extrabold leading-snug">{item.name}</h3>
                    <p className="text-xs text-[#6E6E73] line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-2.5 border-t border-black/[0.06]">
                    <span className="text-sm font-bold tabular-nums">
                      RM {item.price.toFixed(2)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onAddItem(item)}
                      className="inline-flex items-center gap-1 px-3.5 py-1.5 min-h-[36px] rounded-full bg-[#F26522] hover:bg-[#D95314] text-white text-xs font-bold transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
