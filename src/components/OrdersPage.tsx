import { Check, Clock, Copy, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { PastOrder } from '../data/anwData';

interface OrdersPageProps {
  orders: PastOrder[];
  onReorderPastOrder: (order: PastOrder) => void;
}

export function OrdersPage({ orders, onReorderPastOrder }: OrdersPageProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopySplit = (code: string, orderId: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopiedId(orderId);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div className="bg-[#F5F5F7] text-[#1D1D1F] min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-9 space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">My Orders</h1>
          <p className="text-xs text-[#6E6E73] mt-0.5">
            Track active orders or reorder your past A&amp;W meals in one tap
          </p>
        </div>

        <div className="space-y-4">
          {orders.map((order) => {
            const isActive = order.status !== 'Completed';
            return (
              <article
                key={order.id}
                className="apple-card rounded-[22px] p-5 sm:p-6 space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-2 pb-3 border-b border-black/[0.06]">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#6E6E73]">
                      <span className="font-bold text-[#1D1D1F] tabular-nums">{order.id}</span>
                      <span aria-hidden="true">·</span>
                      <span>{order.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{order.mode}</span>
                    </div>
                    <p className="text-sm font-extrabold mt-0.5">{order.outlet}</p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-bold ${
                      isActive ? 'text-[#F26522]' : 'text-emerald-700'
                    }`}
                  >
                    {isActive && <Clock className="w-3.5 h-3.5" />}
                    <span>{order.status}</span>
                  </span>
                </div>

                <ul className="space-y-1.5 text-sm">
                  {order.items.map((item, idx) => (
                    <li key={idx} className="flex items-center justify-between gap-4">
                      <span className="text-[#1D1D1F]">
                        {item.quantity}x {item.name}
                      </span>
                      <span className="text-xs font-semibold tabular-nums text-[#6E6E73]">
                        {item.price === 0 ? 'FREE' : `RM ${(item.price * item.quantity).toFixed(2)}`}
                      </span>
                    </li>
                  ))}
                </ul>

                {order.splitCode && (
                  <div className="rounded-2xl bg-[#F5F5F7] border border-black/[0.04] px-4 py-3 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-[11px] text-[#6E6E73]">
                        Receipt Loop · Shareable Code
                      </p>
                      <p className="text-sm font-mono font-bold tracking-wider">
                        {order.splitCode}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopySplit(order.splitCode!, order.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-black/[0.08] text-xs font-bold cursor-pointer"
                    >
                      {copiedId === order.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>{copiedId === order.id ? 'Copied' : 'Copy Code'}</span>
                    </button>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2.5 border-t border-black/[0.06]">
                  <div className="text-xs text-[#6E6E73]">
                    Total{' '}
                    <span className="font-extrabold text-sm text-[#1D1D1F] tabular-nums ml-1">
                      RM {order.total.toFixed(2)}
                    </span>
                    <span className="ml-2 text-[#D48A12] font-bold">
                      +{order.pointsEarned} RootyPoints
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onReorderPastOrder(order)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[38px] rounded-full bg-[#F26522] hover:bg-[#D95314] text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reorder</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
