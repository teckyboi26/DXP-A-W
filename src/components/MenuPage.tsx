import { useMemo, useState } from 'react';
import { Minus, Plus, Search } from 'lucide-react';
import {
  CartItem,
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategory,
  MenuItem,
  Outlet,
  TimeWeatherPreset,
} from '../data/anwData';
import { AnwLogo } from './AnwLogo';
import { FoodImage } from './FoodImage';

interface MenuPageProps {
  preset: TimeWeatherPreset;
  outlet: Outlet;
  cart: CartItem[];
  onAddItem: (item: MenuItem, customPrice?: number, isContextualUpsell?: boolean, customLabel?: string) => void;
  onUpdateQty: (id: string, delta: number) => void;
}

export function MenuPage({
  preset,
  outlet,
  cart,
  onAddItem,
  onUpdateQty,
}: MenuPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | MenuCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [comboSelection, setComboSelection] = useState<Record<string, boolean>>({});

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch =
        searchQuery.trim() === '' ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const groupedCategories = useMemo(() => {
    const activeCats =
      selectedCategory === 'All' ? MENU_CATEGORIES : [selectedCategory];
    return activeCats
      .map((cat) => ({
        category: cat,
        items: filteredItems.filter((item) => item.category === cat),
      }))
      .filter((group) => group.items.length > 0);
  }, [selectedCategory, filteredItems]);

  const getItemQuantity = (id: string) =>
    cart
      .filter((c) => c.id === id && !c.isAutoFreeUpgrade)
      .reduce((sum, c) => sum + c.quantity, 0);

  const countByCategory = (cat: MenuCategory) =>
    MENU_ITEMS.filter((m) => m.category === cat).length;

  return (
    <div className="bg-[#F5F5F7] text-[#1D1D1F] min-h-screen">
      {/* A&W Malaysia Website-Style Menu Header Strip */}
      <div className="bg-[#4E2A14] text-white border-b border-[#3A1E0E]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <AnwLogo size="lg" />
            <div className="space-y-0.5">
              <p className="text-xs font-bold text-[#F5A623]">
                A&amp;W Malaysia · 100% Halal-Certified
              </p>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Our Menu
              </h1>
              <p className="text-xs text-[#E4CCB7]">
                {outlet.name} · Freshly brewed RB, Coneys, Aroma Chicken &amp; Waffles
              </p>
            </div>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#6E6E73] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Coney, Mozza, Aroma Chicken..."
              className="w-full pl-10 pr-4 py-2.5 min-h-[42px] rounded-full text-sm bg-white text-[#1D1D1F] placeholder:text-[#86868B] focus:outline-none focus:ring-2 focus:ring-[#F5A623]"
            />
          </div>
        </div>
      </div>

      {/* Main Layout: Authentic A&W Website Left Category Sidebar + Sectioned Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Sidebar / Mobile Horizontal Strip */}
          <aside className="lg:col-span-3 lg:sticky lg:top-22">
            <nav
              aria-label="A&W Menu categories"
              className="flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0"
            >
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className={`flex items-center justify-between px-4 py-2.5 min-h-[42px] rounded-2xl text-sm font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === 'All'
                    ? 'bg-[#F26522] text-white shadow-xs'
                    : 'bg-white border border-black/[0.06] text-[#1D1D1F] hover:bg-[#EFEFF4]'
                }`}
              >
                <span>All Menu</span>
                <span
                  className={`text-xs ml-2 tabular-nums ${
                    selectedCategory === 'All' ? 'text-white/90' : 'text-[#86868B]'
                  }`}
                >
                  {MENU_ITEMS.length}
                </span>
              </button>

              {MENU_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`flex items-center justify-between px-4 py-2.5 min-h-[42px] rounded-2xl text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#F26522] text-white font-bold shadow-xs'
                        : 'bg-white border border-black/[0.06] text-[#1D1D1F] hover:bg-[#EFEFF4]'
                    }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`text-xs ml-2 tabular-nums ${
                        active ? 'text-white/90' : 'text-[#86868B]'
                      }`}
                    >
                      {countByCategory(category)}
                    </span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Right Sectioned Menu Catalog */}
          <div className="lg:col-span-9 space-y-10">
            {groupedCategories.length === 0 ? (
              <div className="apple-card rounded-[24px] p-10 text-center">
                <p className="text-sm font-bold">
                  No menu items found for &ldquo;{searchQuery}&rdquo;
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                  }}
                  className="mt-2 text-xs font-bold text-[#F26522] hover:underline cursor-pointer"
                >
                  Show full A&amp;W menu
                </button>
              </div>
            ) : (
              groupedCategories.map((group) => (
                <section key={group.category} className="space-y-4">
                  <div className="flex items-baseline justify-between border-b border-black/[0.08] pb-2.5">
                    <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#1D1D1F]">
                      {group.category}
                    </h2>
                    <span className="text-xs text-[#86868B] tabular-nums">
                      {group.items.length} items
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                    {group.items.map((item) => {
                      const isComboSelected = Boolean(comboSelection[item.id]);
                      const activePrice =
                        isComboSelected && item.comboPrice ? item.comboPrice : item.price;
                      const cartItemId =
                        isComboSelected && item.comboPrice ? `${item.id}-combo` : item.id;
                      const qty = getItemQuantity(cartItemId);
                      const lockedAfternoon =
                        item.id === 'afternoon-duo' && !preset.isAfternoonDrop;

                      return (
                        <article
                          key={item.id}
                          className="apple-card rounded-[22px] overflow-hidden flex flex-col hover:-translate-y-0.5 transition-transform duration-150"
                        >
                          <div className="aspect-[4/3] w-full bg-[#EFEFF4] overflow-hidden">
                            <FoodImage
                              src={item.image}
                              alt={item.name}
                              className={`w-full h-full object-cover ${
                                lockedAfternoon ? 'opacity-60' : ''
                              }`}
                            />
                          </div>

                          <div className="p-4 flex-1 flex flex-col justify-between gap-3.5">
                            <div className="space-y-1">
                              {item.tag && (
                                <p className="text-[11px] font-bold text-[#F26522]">
                                  {item.tag}
                                </p>
                              )}
                              <h3 className="text-base font-extrabold leading-snug">{item.name}</h3>
                              <p className="text-xs text-[#6E6E73] leading-relaxed line-clamp-2">
                                {item.description}
                              </p>
                            </div>

                            <div className="space-y-3">
                              {/* Authentic A&W Ala Carte vs Combo Toggle */}
                              {item.comboPrice && (
                                <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#EFEFF4] text-[11px]">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setComboSelection((prev) => ({ ...prev, [item.id]: false }))
                                    }
                                    className={`py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                                      !isComboSelected
                                        ? 'bg-white text-[#1D1D1F] shadow-2xs'
                                        : 'text-[#6E6E73]'
                                    }`}
                                  >
                                    À la Carte
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setComboSelection((prev) => ({ ...prev, [item.id]: true }))
                                    }
                                    className={`py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                                      isComboSelected
                                        ? 'bg-white text-[#F26522] shadow-2xs'
                                        : 'text-[#6E6E73]'
                                    }`}
                                  >
                                    Combo + RB
                                  </button>
                                </div>
                              )}

                              <div className="flex items-center justify-between pt-2.5 border-t border-black/[0.06]">
                                <span className="text-sm font-bold tabular-nums">
                                  RM {activePrice.toFixed(2)}
                                </span>

                                {lockedAfternoon ? (
                                  <span className="text-[11px] font-medium text-[#86868B]">
                                    3 PM – 5 PM Only
                                  </span>
                                ) : qty > 0 ? (
                                  <div className="inline-flex items-center gap-2">
                                    <button
                                      type="button"
                                      onClick={() => onUpdateQty(cartItemId, -1)}
                                      aria-label={`Remove one ${item.name}`}
                                      className="w-8 h-8 rounded-full border border-black/[0.09] hover:bg-[#F5F5F7] flex items-center justify-center cursor-pointer"
                                    >
                                      <Minus className="w-3.5 h-3.5" />
                                    </button>
                                    <span className="w-5 text-center text-xs font-bold tabular-nums">
                                      {qty}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => onUpdateQty(cartItemId, 1)}
                                      aria-label={`Add one ${item.name}`}
                                      className="w-8 h-8 rounded-full bg-[#F26522] hover:bg-[#D95314] text-white flex items-center justify-center cursor-pointer"
                                    >
                                      <Plus className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      onAddItem(
                                        {
                                          ...item,
                                          id: cartItemId,
                                          name:
                                            isComboSelected && item.comboPrice
                                              ? `${item.name} Combo`
                                              : item.name,
                                        },
                                        activePrice,
                                        false
                                      )
                                    }
                                    className="inline-flex items-center gap-1 px-3.5 py-2 min-h-[36px] rounded-full bg-[#F26522] hover:bg-[#D95314] text-white text-xs font-bold transition-colors cursor-pointer"
                                  >
                                    <Plus className="w-3.5 h-3.5" />
                                    <span>Add</span>
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </section>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
