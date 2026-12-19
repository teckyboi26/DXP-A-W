import { useEffect, useState } from 'react';
import {
  Home,
  ReceiptText,
  ShoppingBag,
  Ticket,
  User,
  UtensilsCrossed,
} from 'lucide-react';
import {
  CartItem,
  IMAGES,
  INITIAL_ORDERS,
  MENU_ITEMS,
  MenuItem,
  NIGHT_OWL_MIN_SPEND,
  NIGHT_OWL_UPGRADES,
  NightOwlUpgradeId,
  OrderMode,
  OUTLETS,
  Outlet,
  PageId,
  PastOrder,
  TIME_PRESETS,
  TimePresetId,
} from './data/anwData';
import { AnwLogo } from './components/AnwLogo';
import { HomePage } from './components/HomePage';
import { MenuPage } from './components/MenuPage';
import { RewardsPage } from './components/RewardsPage';
import { OrdersPage } from './components/OrdersPage';
import { AccountPage } from './components/AccountPage';
import { CartCheckoutDrawer } from './components/CartCheckoutDrawer';

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'vouchers', label: 'Vouchers' },
  { id: 'orders', label: 'Orders' },
  { id: 'account', label: 'Account' },
];

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [presetId, setPresetId] = useState<TimePresetId>('lunch_hot');
  const [selectedOutlet, setSelectedOutlet] = useState<Outlet>(OUTLETS[0]);
  const [orderMode, setOrderMode] = useState<OrderMode>('Self-Pickup');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<PastOrder[]>(INITIAL_ORDERS);
  const [cartOpen, setCartOpen] = useState(false);
  const [rootyPoints, setRootyPoints] = useState(1240);
  const [autoRedeem, setAutoRedeem] = useState(true);
  const [nightOwlUpgradeId, setNightOwlUpgradeId] = useState<NightOwlUpgradeId>('float');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const preset = TIME_PRESETS.find((p) => p.id === presetId) ?? TIME_PRESETS[0];

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 2400);
    return () => clearTimeout(t);
  }, [toastMessage]);

  const paidSubtotal = cart
    .filter((c) => !c.isAutoFreeUpgrade)
    .reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Auto-attach selected FREE fast-prep Night Owl upgrade when cart >= RM 25 during 10 PM – 2 AM
  useEffect(() => {
    const selectedUpgrade =
      NIGHT_OWL_UPGRADES.find((u) => u.id === nightOwlUpgradeId) ?? NIGHT_OWL_UPGRADES[0];

    setCart((prev) => {
      const paid = prev.filter((c) => !c.isAutoFreeUpgrade);
      const total = paid.reduce((sum, item) => sum + item.price * item.quantity, 0);
      const existingFree = prev.find((c) => c.isAutoFreeUpgrade);
      const expectedId = `night-owl-free-${selectedUpgrade.id}`;

      if (preset.isNightOwl && total >= NIGHT_OWL_MIN_SPEND) {
        if (existingFree && existingFree.id === expectedId) return prev;
        return [
          ...paid,
          {
            id: expectedId,
            name: selectedUpgrade.cartName,
            price: 0,
            originalPrice: selectedUpgrade.originalPrice,
            quantity: 1,
            image: selectedUpgrade.image,
            note: 'Rooty AI · Night Owl Free Item',
            isAutoFreeUpgrade: true,
          },
        ];
      }

      if (existingFree) {
        return paid;
      }
      return prev;
    });
  }, [preset.isNightOwl, paidSubtotal, nightOwlUpgradeId]);

  const handleSelectPreset = (id: TimePresetId) => {
    const next = TIME_PRESETS.find((p) => p.id === id);
    if (!next) return;
    setPresetId(id);
    setOrderMode(next.defaultMode);
  };

  const handleAddItem = (
    item: MenuItem,
    customPrice?: number,
    isContextualUpsell = false
  ) => {
    const unitPrice = customPrice ?? item.price;
    setCart((prev) => {
      const existing = prev.find(
        (c) => c.id === item.id && !c.isAutoFreeUpgrade && c.price === unitPrice
      );
      if (existing) {
        return prev.map((c) =>
          c.id === item.id && !c.isAutoFreeUpgrade && c.price === unitPrice
            ? { ...c, quantity: c.quantity + 1 }
            : c
        );
      }
      return [
        ...prev,
        {
          id: item.id,
          name: item.name,
          price: unitPrice,
          originalPrice:
            customPrice && customPrice < item.price ? item.price : undefined,
          quantity: 1,
          image: item.image,
          isContextualUpsell,
        },
      ];
    });
    setToastMessage(`Added ${item.name} to bag`);
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id !== id || item.isAutoFreeUpgrade) return item;
          return { ...item, quantity: item.quantity + delta };
        })
        .filter((item) => item.isAutoFreeUpgrade || item.quantity > 0)
    );
  };

  const handleOneClickReorder = () => {
    const usualItem = MENU_ITEMS.find((m) => m.id === preset.usualItemId) ?? MENU_ITEMS[0];
    setCart([
      {
        id: usualItem.id,
        name: usualItem.name,
        price: usualItem.price,
        quantity: preset.usualQty,
        image: usualItem.image,
      },
    ]);
    setCartOpen(true);
  };

  const handleQuickAddNightOwlCart = (itemId: string) => {
    const target = MENU_ITEMS.find((m) => m.id === itemId);
    if (!target) return;
    setOrderMode('Delivery');
    setCart([
      {
        id: target.id,
        name: target.name,
        price: target.price,
        quantity: 1,
        image: target.image,
      },
    ]);
    setCartOpen(true);
  };

  const handleClaimFamilyCode = (code: string) => {
    const curly = MENU_ITEMS.find((m) => m.id === 'curly-fries')!;
    setCart((prev) => {
      if (prev.some((c) => c.id === 'family-split-curly')) return prev;
      return [
        ...prev,
        {
          id: 'family-split-curly',
          name: 'Curly Fries',
          price: 0,
          originalPrice: curly.price,
          quantity: 1,
          image: curly.image,
          note: `Receipt Loop ${code}`,
        },
      ];
    });
    setCartOpen(true);
  };

  const handleReorderPastOrder = (order: PastOrder) => {
    const mapped: CartItem[] = order.items.map((item, idx) => {
      const match = MENU_ITEMS.find((m) =>
        item.name.toLowerCase().includes(m.name.toLowerCase().split(' ')[0])
      );
      return {
        id: match?.id ?? `reorder-${idx}`,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: match?.image ?? IMAGES.mozzaCombo,
      };
    });
    setCart(mapped);
    setCartOpen(true);
  };

  const handleCompleteOrder = (newOrder: PastOrder) => {
    setOrders((prev) => [newOrder, ...prev]);
    setRootyPoints((pts) => pts + newOrder.pointsEarned);
    setCart([]);
  };

  const totalItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F7] text-[#1D1D1F] pb-16 md:pb-0">
      {/* Apple-Style Frosted Top Bar */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-black/[0.06]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => setActivePage('home')}
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522] rounded-lg"
          >
            <AnwLogo size="sm" />
            <span className="font-display text-lg font-extrabold tracking-tight text-[#1D1D1F]">
              Malaysia
            </span>
          </button>

          <nav
            className="hidden md:flex items-center gap-7 text-sm font-medium"
            aria-label="Main navigation"
          >
            {NAV_ITEMS.map((nav) => {
              const active = activePage === nav.id;
              return (
                <button
                  key={nav.id}
                  type="button"
                  onClick={() => setActivePage(nav.id)}
                  className={`py-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                    active
                      ? 'border-[#F26522] text-[#F26522] font-bold'
                      : 'border-transparent text-[#6E6E73] hover:text-[#1D1D1F]'
                  }`}
                >
                  {nav.label}
                </button>
              );
            })}
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-full bg-[#F26522] hover:bg-[#D95314] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-xs"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="tabular-nums">
                {totalItemCount > 0
                  ? `Bag (${totalItemCount}) · RM ${paidSubtotal.toFixed(2)}`
                  : 'Bag'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            preset={preset}
            outlet={selectedOutlet}
            onSelectOutlet={setSelectedOutlet}
            orderMode={orderMode}
            onSelectOrderMode={setOrderMode}
            rootyPoints={rootyPoints}
            onOneClickReorder={handleOneClickReorder}
            onQuickAddNightOwlCart={handleQuickAddNightOwlCart}
            onAddItem={handleAddItem}
            onNavigate={setActivePage}
          />
        )}

        {activePage === 'menu' && (
          <MenuPage
            preset={preset}
            outlet={selectedOutlet}
            cart={cart}
            onAddItem={handleAddItem}
            onUpdateQty={handleUpdateQty}
          />
        )}

        {activePage === 'vouchers' && (
          <RewardsPage
            preset={preset}
            rootyPoints={rootyPoints}
            autoRedeem={autoRedeem}
            onToggleAutoRedeem={() => setAutoRedeem((v) => !v)}
            onAddItem={(item) => handleAddItem(item)}
            onClaimFamilyCode={handleClaimFamilyCode}
          />
        )}

        {activePage === 'orders' && (
          <OrdersPage
            orders={orders}
            onReorderPastOrder={handleReorderPastOrder}
          />
        )}

        {activePage === 'account' && (
          <AccountPage
            outlet={selectedOutlet}
            onSelectOutlet={setSelectedOutlet}
            preset={preset}
            onSelectPreset={handleSelectPreset}
            rootyPoints={rootyPoints}
          />
        )}
      </main>

      {/* Quiet Footer with Time & Weather Switcher */}
      <footer className="bg-white/90 border-t border-black/[0.06] py-5 text-xs text-[#6E6E73]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2.5">
            <AnwLogo size="sm" />
            <p>A&amp;W (Malaysia) Sdn Bhd · All items 100% Halal-certified</p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[#86868B] mr-1">Time preview:</span>
            {TIME_PRESETS.map((item) => {
              const active = item.id === preset.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectPreset(item.id)}
                  className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#1D1D1F] text-white'
                      : 'text-[#6E6E73] hover:bg-[#EFEFF4]'
                  }`}
                >
                  {item.shortLabel}
                </button>
              );
            })}
          </div>
        </div>
      </footer>

      {/* Mobile Frosted Bottom Navigation */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/85 backdrop-blur-xl border-t border-black/[0.06] grid grid-cols-5 h-15"
      >
        {[
          { id: 'home' as PageId, label: 'Home', icon: Home },
          { id: 'menu' as PageId, label: 'Menu', icon: UtensilsCrossed },
          { id: 'vouchers' as PageId, label: 'Vouchers', icon: Ticket },
          { id: 'orders' as PageId, label: 'Orders', icon: ReceiptText },
          { id: 'account' as PageId, label: 'Account', icon: User },
        ].map(({ id, label, icon: Icon }) => {
          const active = activePage === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setActivePage(id)}
              className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium cursor-pointer ${
                active ? 'text-[#F26522] font-bold' : 'text-[#6E6E73]'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>

      {/* Slide-Over Checkout Drawer */}
      <CartCheckoutDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        preset={preset}
        outlet={selectedOutlet}
        orderMode={orderMode}
        cart={cart}
        autoRedeem={autoRedeem}
        nightOwlUpgradeId={nightOwlUpgradeId}
        onSelectNightOwlUpgrade={setNightOwlUpgradeId}
        onAddItem={handleAddItem}
        onUpdateQty={handleUpdateQty}
        onClearCart={() => setCart([])}
        onCompleteOrder={handleCompleteOrder}
        onViewOrders={() => setActivePage('orders')}
      />

      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-[#1D1D1F]/92 backdrop-blur-md text-white text-xs font-semibold shadow-lg animate-fade-up whitespace-nowrap"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
