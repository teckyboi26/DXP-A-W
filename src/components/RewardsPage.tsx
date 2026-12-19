import { useState } from 'react';
import { Check, Copy, Gift, Ticket } from 'lucide-react';
import {
  MENU_ITEMS,
  MenuItem,
  TimeWeatherPreset,
} from '../data/anwData';
import { RootyPointsCard } from './RootyPointsCard';
import { RootyAiMark } from './RootyAiMark';

interface RewardsPageProps {
  preset: TimeWeatherPreset;
  rootyPoints: number;
  autoRedeem: boolean;
  onToggleAutoRedeem: () => void;
  onAddItem: (item: MenuItem) => void;
  onClaimFamilyCode: (code: string) => void;
}

export function RewardsPage({
  preset,
  rootyPoints,
  autoRedeem,
  onToggleAutoRedeem,
  onAddItem,
  onClaimFamilyCode,
}: RewardsPageProps) {
  const [familyCode] = useState('ANW-LOOP42');
  const [inputCode, setInputCode] = useState('');
  const [copied, setCopied] = useState(false);
  const [redeemFeedback, setRedeemFeedback] = useState<string | null>(null);

  const afternoonDuo = MENU_ITEMS.find((m) => m.id === 'afternoon-duo')!;
  const rbFloat = MENU_ITEMS.find((m) => m.id === 'rb-float')!;

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(familyCode).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleApplySplitCode = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = inputCode.trim().toUpperCase() || familyCode;
    onClaimFamilyCode(cleaned);
    setRedeemFeedback(`Free Curly Fries added to your bag using code ${cleaned}.`);
    setInputCode('');
  };

  return (
    <div className="bg-[#F5F5F7] text-[#1D1D1F] min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-9 space-y-7">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          RootyPoints &amp; Vouchers
        </h1>

        {/* ZUS-Style RootyPoints Graphic Card */}
        <RootyPointsCard
          rootyPoints={rootyPoints}
          variant="vouchers"
          rightSlot={
            <div className="rounded-2xl bg-black/30 backdrop-blur-md border border-white/12 p-4 flex items-center justify-between gap-4 max-w-sm w-full">
              <div>
                <p className="text-sm font-bold">Auto-Apply Rewards</p>
                <p className="text-xs text-[#F1DEC9] mt-0.5">
                  Automatically redeem RM 2.00 off at checkout
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={autoRedeem}
                onClick={onToggleAutoRedeem}
                aria-label="Toggle auto-apply rewards at checkout"
                className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                  autoRedeem ? 'bg-[#F26522]' : 'bg-white/25'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-xs transition-transform ${
                    autoRedeem ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          }
        />

        {/* Active Vouchers List */}
        <section className="space-y-4">
          <h2 className="text-xl font-extrabold tracking-tight">My Vouchers</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Voucher 1: Rooty AI Afternoon Deal */}
            <div className={preset.isAfternoonDrop ? 'anw-ai-ring rounded-[24px]' : ''}>
              <div
                className={`${
                  preset.isAfternoonDrop ? 'rounded-[22.5px] bg-white' : 'apple-card rounded-[22px]'
                } p-6 h-full flex flex-col justify-between gap-4`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-bold text-[#F26522]">
                      <RootyAiMark className="w-3.5 h-3.5" />
                      <span>Rooty AI · Afternoon Deal · 3 PM – 5 PM</span>
                    </span>
                    <Ticket className="w-4 h-4 text-[#F26522]" />
                  </div>
                  <h3 className="text-base font-extrabold">RB Float &amp; Curly Fries Duo — RM 9.90</h3>
                  <p className="text-xs text-[#6E6E73] leading-relaxed">
                    Available during hot or rainy afternoons (3:00 PM – 5:00 PM) for an RB Float
                    and Curly Fries.
                  </p>
                </div>

                {preset.isAfternoonDrop ? (
                  <button
                    type="button"
                    onClick={() => onAddItem(afternoonDuo)}
                    className="w-full py-2.5 min-h-[42px] rounded-full bg-[#F26522] hover:bg-[#D95314] text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    Use Voucher
                  </button>
                ) : (
                  <p className="text-xs font-semibold text-[#86868B] py-2">
                    Available between 3:00 PM and 5:00 PM
                  </p>
                )}
              </div>
            </div>

            {/* Voucher 2: RB Float with Points */}
            <div className="apple-card rounded-[22px] p-6 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#4E2A14]">RootyPoints Reward</span>
                  <Gift className="w-4 h-4 text-[#F26522]" />
                </div>
                <h3 className="text-base font-extrabold">RB Float</h3>
                <p className="text-xs text-[#6E6E73] leading-relaxed">
                  Redeem on your next Self-Pickup, Dine-In, or Delivery order.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onAddItem(rbFloat)}
                className="w-full py-2.5 min-h-[42px] rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] text-[#1D1D1F] text-xs font-bold transition-colors cursor-pointer"
              >
                Add to Bag
              </button>
            </div>
          </div>
        </section>

        {/* Receipt Loop — Shareable Family Code */}
        <section className="apple-card rounded-[24px] p-6 space-y-5">
          <div className="space-y-1">
            <p className="text-xs font-bold text-[#F26522]">Receipt Loop</p>
            <h2 className="text-xl font-extrabold">Share a Free Side with Family</h2>
            <p className="text-xs text-[#6E6E73] max-w-2xl leading-relaxed">
              Every family box comes with a Receipt Loop code. Share it with family or friends
              to get a free Curly Fries on their next order.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-[#F5F5F7] border border-black/[0.04] p-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs text-[#6E6E73]">Your Receipt Loop Code</p>
                <p className="text-base font-mono font-bold tracking-wider mt-0.5">
                  {familyCode}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[38px] rounded-full bg-white border border-black/[0.08] hover:bg-[#EFEFF4] text-xs font-bold cursor-pointer whitespace-nowrap"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Code'}</span>
              </button>
            </div>

            <form
              onSubmit={handleApplySplitCode}
              className="rounded-2xl bg-[#F5F5F7] border border-black/[0.04] p-4 flex items-center gap-2"
            >
              <label htmlFor="split-code-input" className="sr-only">
                Enter Receipt Loop code
              </label>
              <input
                id="split-code-input"
                type="text"
                value={inputCode}
                onChange={(e) => setInputCode(e.target.value)}
                placeholder="Enter code (e.g. ANW-LOOP42)"
                className="flex-1 min-w-0 px-3.5 py-2 min-h-[38px] rounded-full bg-white border border-black/[0.08] text-xs text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#F26522]"
              />
              <button
                type="submit"
                className="px-4 py-2 min-h-[38px] rounded-full bg-[#4E2A14] hover:bg-[#3A1E0E] text-white text-xs font-bold cursor-pointer whitespace-nowrap"
              >
                Redeem
              </button>
            </form>
          </div>

          {redeemFeedback && (
            <p className="text-xs font-semibold text-emerald-700">{redeemFeedback}</p>
          )}
        </section>
      </div>
    </div>
  );
}
