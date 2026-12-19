import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  CreditCard,
  Gift,
  Minus,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import {
  CartItem,
  MENU_ITEMS,
  MenuItem,
  NIGHT_OWL_MIN_SPEND,
  NIGHT_OWL_UPGRADES,
  NightOwlUpgradeId,
  OrderMode,
  Outlet,
  PastOrder,
  TimeWeatherPreset,
} from '../data/anwData';
import { AnwLogo } from './AnwLogo';
import { FoodImage } from './FoodImage';
import { RootyAiMark } from './RootyAiMark';

interface CartCheckoutDrawerProps {
  open: boolean;
  onClose: () => void;
  preset: TimeWeatherPreset;
  outlet: Outlet;
  orderMode: OrderMode;
  cart: CartItem[];
  autoRedeem: boolean;
  nightOwlUpgradeId: NightOwlUpgradeId;
  onSelectNightOwlUpgrade: (id: NightOwlUpgradeId) => void;
  onAddItem: (item: MenuItem, customPrice?: number, isContextualUpsell?: boolean) => void;
  onUpdateQty: (id: string, delta: number) => void;
  onClearCart: () => void;
  onCompleteOrder: (newOrder: PastOrder) => void;
  onViewOrders: () => void;
}

const PAYMENT_METHODS = [
  { id: 'tng', label: "Touch 'n Go eWallet", detail: 'Default · Linked' },
  { id: 'visa', label: 'Maybank Visa ••4821', detail: 'Saved card' },
  { id: 'grabpay', label: 'GrabPay', detail: 'Saved wallet' },
];

export function CartCheckoutDrawer({
  open,
  onClose,
  preset,
  outlet,
  orderMode,
  cart,
  autoRedeem,
  nightOwlUpgradeId,
  onSelectNightOwlUpgrade,
  onAddItem,
  onUpdateQty,
  onClearCart,
  onCompleteOrder,
  onViewOrders,
}: CartCheckoutDrawerProps) {
  const [selectedPayment, setSelectedPayment] = useState('tng');
  const [confirmed, setConfirmed] = useState<PastOrder | null>(null);

  useEffect(() => {
    if (!open) {
      setConfirmed(null);
    }
  }, [open]);

  if (!open) return null;

  const paidItems = cart.filter((c) => !c.isAutoFreeUpgrade);
  const paidSubtotal = Number(
    paidItems.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)
  );
  const hasUpsellInCart = cart.some((c) => c.isContextualUpsell);
  const nightOwlUnlocked = preset.isNightOwl && paidSubtotal >= NIGHT_OWL_MIN_SPEND;
  const amountToNightOwl = Number(Math.max(0, NIGHT_OWL_MIN_SPEND - paidSubtotal).toFixed(2));
  const nightOwlProgress = Math.min(100, Math.round((paidSubtotal / NIGHT_OWL_MIN_SPEND) * 100));
  const activeNightOwlUpgrade =
    NIGHT_OWL_UPGRADES.find((u) => u.id === nightOwlUpgradeId) ?? NIGHT_OWL_UPGRADES[0];

  const loyaltyDiscount = autoRedeem && !preset.isNightOwl && paidSubtotal >= 15 ? 2.0 : 0;
  const deliveryFee = orderMode === 'Delivery' ? (preset.isNightOwl ? 0 : 4.0) : 0;
  const finalTotal = Number(Math.max(0, paidSubtotal - loyaltyDiscount + deliveryFee).toFixed(2));
  const pointsToEarn = Math.max(10, Math.round(finalTotal * 2));

  const upsellTarget = MENU_ITEMS.find((m) => m.id === preset.upsellItemId);
  const showSuggestion =
    upsellTarget &&
    paidItems.length > 0 &&
    !hasUpsellInCart &&
    !(preset.isNightOwl && nightOwlUnlocked);

  const handlePlaceOrder = () => {
    const orderNum = `AW-${Math.floor(8900 + Math.random() * 999)}`;
    const splitCode =
      preset.id === 'weekend_family' || paidSubtotal >= 40
        ? `ANW-LOOP${Math.floor(10 + Math.random() * 89)}`
        : undefined;

    const created: PastOrder = {
      id: orderNum,
      date: `Today, ${preset.dayTime.split(', ')[1] ?? 'Now'}`,
      outlet: outlet.name,
      mode: orderMode,
      status: orderMode === 'Delivery' ? 'On the Way' : 'Preparing',
      items: cart.map((c) => ({
        name: c.name,
        quantity: c.quantity,
        price: c.price,
      })),
      total: finalTotal,
      pointsEarned: pointsToEarn,
      splitCode,
    };

    onCompleteOrder(created);
    setConfirmed(created);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Order bag and checkout"
    >
      <div className="flex-1" onClick={onClose} aria-hidden="true" />

      <div className="w-full max-w-md h-full bg-white text-[#1D1D1F] sm:rounded-l-[28px] overflow-hidden flex flex-col animate-slide-in-right shadow-2xl">
        {/* Header */}
        <div className="px-6 py-4 border-b border-black/[0.06] flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-extrabold leading-tight">
              {confirmed ? 'Order Placed' : 'Your Bag'}
            </h2>
            <p className="text-xs text-[#6E6E73] mt-0.5">
              {outlet.name} · {orderMode}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="w-9 h-9 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] flex items-center justify-center cursor-pointer transition-colors"
          >
            <X className="w-4 h-4 text-[#1D1D1F]" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {confirmed ? (
            <div className="space-y-5 animate-fade-up">
              <div className="rounded-[24px] p-6 bg-[#F5F5F7] border border-black/[0.05] text-center space-y-2.5">
                <div className="flex justify-center">
                  <AnwLogo size="sm" />
                </div>
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <p className="text-xs font-bold text-emerald-700">
                  {confirmed.mode === 'Delivery'
                    ? 'Order received · Arriving in ~25 mins'
                    : 'Order received · Ready for pickup in ~5 mins'}
                </p>
                <h3 className="text-2xl font-extrabold tabular-nums">{confirmed.id}</h3>
                <p className="text-xs text-[#6E6E73]">{confirmed.outlet}</p>
              </div>

              <div className="rounded-[20px] p-4 bg-white border border-black/[0.07] space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#6E6E73]">Amount Paid</span>
                  <span className="font-bold tabular-nums">
                    RM {confirmed.total.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6E6E73]">RootyPoints Earned</span>
                  <span className="font-bold text-[#D48A12] tabular-nums">
                    +{confirmed.pointsEarned} pts
                  </span>
                </div>
              </div>

              {confirmed.splitCode && (
                <div className="rounded-[20px] p-4 bg-[#4E2A14] text-white space-y-1">
                  <div className="flex items-center gap-1.5 text-xs text-[#F5A623] font-bold">
                    <Gift className="w-4 h-4" />
                    <span>Receipt Loop Code</span>
                  </div>
                  <p className="text-lg font-mono font-bold tracking-wider">
                    {confirmed.splitCode}
                  </p>
                  <p className="text-xs text-[#DEC4AD]">
                    Share with family to get a free Curly Fries on their next visit.
                  </p>
                </div>
              )}

              <div className="flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onViewOrders();
                  }}
                  className="w-full py-3 min-h-[46px] rounded-full bg-[#F26522] hover:bg-[#D95314] text-white font-bold text-sm transition-colors cursor-pointer"
                >
                  Track Order
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-3 min-h-[46px] rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] text-[#1D1D1F] font-semibold text-sm transition-colors cursor-pointer"
                >
                  Back to Home
                </button>
              </div>
            </div>
          ) : cart.length === 0 ? (
            <div className="py-16 text-center space-y-2">
              <p className="text-base font-extrabold">Your bag is empty</p>
              <p className="text-xs text-[#6E6E73] max-w-xs mx-auto leading-relaxed">
                Tap Reorder on Home or add items from the Menu to get started.
              </p>
            </div>
          ) : (
            <>
              {/* Night Owl RM 25 Free Fast-Prep Upgrade Card */}
              {preset.isNightOwl && (
                <div className="anw-ai-ring-dark rounded-[20px]">
                  <div className="rounded-[18.5px] p-4 bg-[#1D1510] text-white space-y-3">
                    <div className="flex items-center justify-between text-xs gap-2">
                      <span className="inline-flex items-center gap-1.5 font-bold text-[#F5A623]">
                        <RootyAiMark className="w-3.5 h-3.5" />
                        <span>
                          {nightOwlUnlocked
                            ? `Free ${activeNightOwlUpgrade.shortLabel} added`
                            : `Add RM ${amountToNightOwl.toFixed(2)} more for a free item`}
                        </span>
                      </span>
                      <span className="font-semibold tabular-nums text-[#DEC4AD] shrink-0">
                        RM {paidSubtotal.toFixed(2)} / RM 25
                      </span>
                    </div>

                    <div className="h-1.5 rounded-full bg-white/15 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          nightOwlUnlocked ? 'bg-emerald-400' : 'bg-[#F26522]'
                        }`}
                        style={{ width: `${nightOwlProgress}%` }}
                      />
                    </div>

                    {nightOwlUnlocked && (
                      <div className="pt-1 space-y-1.5">
                        <p className="text-[11px] text-[#DEC4AD]">
                          Pick your free item:
                        </p>
                        <div
                          className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-white/10"
                          role="group"
                          aria-label="Choose free Night Owl upgrade"
                        >
                          {NIGHT_OWL_UPGRADES.map((opt) => {
                            const selected = opt.id === nightOwlUpgradeId;
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => onSelectNightOwlUpgrade(opt.id)}
                                className={`py-1.5 px-2 rounded-lg text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                                  selected
                                    ? 'bg-[#F26522] text-white shadow-xs'
                                    : 'text-[#E7D8C9] hover:text-white'
                                }`}
                              >
                                {opt.shortLabel}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Cart Items */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#6E6E73]">
                    Items ({cart.reduce((s, i) => s + i.quantity, 0)})
                  </span>
                  <button
                    type="button"
                    onClick={onClearCart}
                    className="inline-flex items-center gap-1 text-xs text-[#6E6E73] hover:text-[#1D1D1F] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Clear</span>
                  </button>
                </div>

                {cart.map((item) => (
                  <div
                    key={`${item.id}-${item.isAutoFreeUpgrade ? 'free' : item.isContextualUpsell ? 'up' : 'std'}`}
                    className={`rounded-[18px] p-3 border flex items-center gap-3 ${
                      item.isAutoFreeUpgrade
                        ? 'bg-emerald-50/80 border-emerald-200'
                        : 'bg-[#F5F5F7] border-black/[0.04]'
                    }`}
                  >
                    <FoodImage
                      src={item.image}
                      alt={item.name}
                      className="w-14 h-14 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold truncate">{item.name}</p>
                      {item.note && (
                        <p className="text-[11px] text-[#6E6E73] truncate">{item.note}</p>
                      )}
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-xs font-bold tabular-nums">
                          {item.price === 0
                            ? 'FREE'
                            : `RM ${(item.price * item.quantity).toFixed(2)}`}
                        </span>
                        {item.originalPrice && item.originalPrice > item.price && (
                          <span className="text-[11px] line-through text-[#86868B] tabular-nums">
                            RM {item.originalPrice.toFixed(2)}
                          </span>
                        )}
                      </div>
                    </div>

                    {!item.isAutoFreeUpgrade && (
                      <div className="inline-flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label={`Remove one ${item.name}`}
                          className="w-8 h-8 rounded-full bg-white border border-black/[0.08] hover:bg-[#EFEFF4] flex items-center justify-center cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-5 text-center text-xs font-bold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label={`Add one ${item.name}`}
                          className="w-8 h-8 rounded-full bg-[#F26522] hover:bg-[#D95314] text-white flex items-center justify-center cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Rooty AI Checkout Suggestion (Apple Intelligence–style luminous rim) */}
              {showSuggestion && upsellTarget && (
                <div className="anw-ai-ring rounded-[20px]">
                  <div className="rounded-[18.5px] p-4 bg-[#FFFBF8] space-y-3">
                    <p className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#F26522]">
                      <RootyAiMark className="w-3.5 h-3.5" />
                      <span>Rooty AI Suggestion · {preset.weather}</span>
                    </p>
                    <div className="flex items-center gap-3">
                      <FoodImage
                        src={upsellTarget.image}
                        alt={upsellTarget.name}
                        className="w-12 h-12 rounded-xl object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-extrabold leading-snug">
                          {preset.upsellHeadline}
                        </p>
                        <p className="text-[11px] text-[#6E6E73] mt-0.5">
                          {preset.upsellSubtext}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onAddItem(upsellTarget, preset.upsellPrice, true)}
                      className="w-full py-2.5 min-h-[40px] rounded-full bg-[#4E2A14] hover:bg-[#3A1E0E] text-white text-xs font-bold transition-colors cursor-pointer tabular-nums"
                    >
                      Add {upsellTarget.name} · +RM {preset.upsellPrice.toFixed(2)}
                    </button>
                  </div>
                </div>
              )}

              {/* Saved Payment Method */}
              <div className="space-y-2">
                <p className="text-xs font-bold text-[#6E6E73] flex items-center gap-1.5">
                  <CreditCard className="w-3.5 h-3.5 text-[#F26522]" />
                  <span>Payment Method</span>
                </p>
                <div className="space-y-1.5">
                  {PAYMENT_METHODS.map((pm) => {
                    const active = selectedPayment === pm.id;
                    return (
                      <button
                        key={pm.id}
                        type="button"
                        onClick={() => setSelectedPayment(pm.id)}
                        className={`w-full px-4 py-3 rounded-[16px] border text-left flex items-center justify-between transition-colors cursor-pointer ${
                          active
                            ? 'border-[#F26522] bg-[#FFF8F3]'
                            : 'border-black/[0.07] bg-white hover:bg-[#F5F5F7]'
                        }`}
                      >
                        <div>
                          <p className="text-xs font-bold">{pm.label}</p>
                          <p className="text-[11px] text-[#6E6E73]">{pm.detail}</p>
                        </div>
                        <span
                          className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                            active ? 'border-[#F26522]' : 'border-[#D2D2D7]'
                          }`}
                        >
                          {active && <span className="w-2 h-2 rounded-full bg-[#F26522]" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="pt-3 border-t border-black/[0.06] space-y-1.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#6E6E73]">Subtotal</span>
                  <span className="font-semibold tabular-nums">RM {paidSubtotal.toFixed(2)}</span>
                </div>
                {loyaltyDiscount > 0 && (
                  <div className="flex justify-between text-emerald-700 text-xs font-semibold">
                    <span>RootyPoints Reward</span>
                    <span className="tabular-nums">-RM {loyaltyDiscount.toFixed(2)}</span>
                  </div>
                )}
                {orderMode === 'Delivery' && (
                  <div className="flex justify-between text-xs">
                    <span className="text-[#6E6E73]">Delivery Fee</span>
                    <span className="tabular-nums font-semibold">
                      {deliveryFee === 0 ? 'FREE' : `RM ${deliveryFee.toFixed(2)}`}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-base font-extrabold pt-2">
                  <span>Total</span>
                  <span className="tabular-nums">RM {finalTotal.toFixed(2)}</span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Sticky Bottom Pay Button */}
        {!confirmed && cart.length > 0 && (
          <div className="px-6 py-4 border-t border-black/[0.06] bg-[#F5F5F7]/85 backdrop-blur-md space-y-1.5">
            <button
              type="button"
              onClick={handlePlaceOrder}
              className="w-full py-3.5 min-h-[48px] rounded-full bg-[#F26522] hover:bg-[#D95314] text-white font-bold text-sm transition-colors cursor-pointer shadow-sm tabular-nums"
            >
              Confirm &amp; Pay RM {finalTotal.toFixed(2)}
            </button>
            <p className="text-[11px] text-center text-[#6E6E73]">
              You&apos;ll earn +{pointsToEarn} RootyPoints with this order
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
