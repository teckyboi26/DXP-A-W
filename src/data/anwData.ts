export type PageId = 'home' | 'menu' | 'vouchers' | 'orders' | 'account';

export type OrderMode = 'Delivery' | 'Self-Pickup' | 'Dine-In';

export type TimePresetId =
  | 'lunch_hot'
  | 'lunch_rain'
  | 'afternoon_hot'
  | 'night_owl'
  | 'weekend_family';

export type MenuCategory =
  | 'Coneys'
  | 'Burgers & Sandwiches'
  | 'Aroma Chicken'
  | 'Waffles & Desserts'
  | 'Sides & Loaded Fries'
  | 'RB & Beverages';

export const MENU_CATEGORIES: MenuCategory[] = [
  'Coneys',
  'Burgers & Sandwiches',
  'Aroma Chicken',
  'Waffles & Desserts',
  'Sides & Loaded Fries',
  'RB & Beverages',
];

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  comboPrice?: number;
  description: string;
  image: string;
  tag?: string;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  quantity: number;
  image: string;
  note?: string;
  isAutoFreeUpgrade?: boolean;
  isContextualUpsell?: boolean;
}

export interface PastOrder {
  id: string;
  date: string;
  outlet: string;
  mode: OrderMode;
  status: 'Preparing' | 'On the Way' | 'Completed';
  items: { name: string; quantity: number; price: number }[];
  total: number;
  pointsEarned: number;
  splitCode?: string;
}

export interface Outlet {
  id: string;
  name: string;
  address: string;
  distance: string;
  hours: string;
}

export type NightOwlUpgradeId = 'float' | 'coney' | 'fries';

export interface NightOwlUpgradeOption {
  id: NightOwlUpgradeId;
  shortLabel: string;
  cartName: string;
  originalPrice: number;
  image: string;
}

export interface TimeWeatherPreset {
  id: TimePresetId;
  shortLabel: string;
  videoChapterTitle: string;
  videoNarrationHint: string;
  segment: 'Working Adult' | 'Student' | 'Late-Night Buyer' | 'Family';
  dayTime: string;
  weather: string;
  isNightOwl: boolean;
  isAfternoonDrop: boolean;
  defaultMode: OrderMode;
  usualItemId: string;
  usualQty: number;
  usualLabel: string;
  upsellItemId: string;
  upsellPrice: number;
  upsellHeadline: string;
  upsellSubtext: string;
  aiReasonSummary: string;
  aiRuleName: string;
  commercialGoal: string;
}

export const IMAGES = {
  rbFloat: '/src/assets/images/anw_rb_float_1797661642515.jpg',
  mozzaCombo: '/src/assets/images/anw_mozza_combo_1797661645681.jpg',
  coneyDog: '/src/assets/images/anw_coney_dog_1797661647668.jpg',
  belgianWaffle: '/src/assets/images/anw_belgian_waffle_1797661645377.jpg',
  waffleButter: '/src/assets/images/anw_waffle_butter_1797680150456.jpg',
  waffleDouble: '/src/assets/images/anw_waffle_double_1797680149344.jpg',
  curlyFries: '/src/assets/images/anw_curly_fries_1797661649500.jpg',
  aromaChicken: '/src/assets/images/anw_aroma_chicken_1797665110272.jpg',
  loadedConeyFries: '/src/assets/images/anw_loaded_coney_fries_1797665111359.jpg',
} as const;

export const OUTLETS: Outlet[] = [
  {
    id: 'sierra-fresco',
    name: 'A&W Sierra Fresco',
    address: '16 Sierra, Puchong, Selangor',
    distance: '1.2 km',
    hours: 'Open 24 Hours',
  },
  {
    id: 'pj-lorong-sultan',
    name: 'A&W Petaling Jaya',
    address: '9, Lorong Sultan, 46200 PJ',
    distance: '4.8 km',
    hours: 'Open 24 Hours',
  },
  {
    id: 'sunway-pyramid',
    name: 'A&W Sunway Pyramid',
    address: 'LG2, Bandar Sunway',
    distance: '6.1 km',
    hours: '10:00 AM – 10:00 PM',
  },
  {
    id: 'seksyen7',
    name: 'A&W Seksyen 7',
    address: 'Jalan Plumbum, Shah Alam',
    distance: '9.4 km',
    hours: 'Open 24 Hours',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // 1. Coneys
  {
    id: 'beef-coney',
    name: 'Beef Coney',
    category: 'Coneys',
    price: 10.7,
    comboPrice: 15.9,
    description: 'Steamed golden bun filled with grilled beef sausage, signature savoury beef Coney sauce and diced onions.',
    image: IMAGES.coneyDog,
    tag: 'Signature',
  },
  {
    id: 'chicken-coney',
    name: 'Chicken Coney',
    category: 'Coneys',
    price: 10.7,
    comboPrice: 15.9,
    description: 'Soft steamed bun with savoury chicken sausage topped with rich spiced chicken Coney sauce and onions.',
    image: IMAGES.coneyDog,
  },
  {
    id: 'mozzarella-coney',
    name: 'Mozzarella Beef Coney',
    category: 'Coneys',
    price: 13.9,
    comboPrice: 18.9,
    description: 'Classic Beef Coney finished with a generous layer of warm melted mozzarella cheese.',
    image: IMAGES.coneyDog,
    tag: 'Fan Favourite',
  },

  // 2. Burgers & Sandwiches
  {
    id: 'mozza-combo',
    name: 'Mozza® Burger Combo',
    category: 'Burgers & Sandwiches',
    price: 18.9,
    description: 'Flame-grilled beef patty with melted mozzarella cheese, special Mozza sauce, crisp lettuce, tomato, fries and regular RB.',
    image: IMAGES.mozzaCombo,
    tag: 'Best Seller',
  },
  {
    id: 'mozza-ala-carte',
    name: 'Mozza® Burger',
    category: 'Burgers & Sandwiches',
    price: 13.5,
    comboPrice: 18.9,
    description: 'A&W signature beef burger layered with melted mozzarella, crisp lettuce, fresh tomato and signature Mozza dressing.',
    image: IMAGES.mozzaCombo,
  },
  {
    id: 'double-cheese-burger',
    name: 'Double Cheese Burger',
    category: 'Burgers & Sandwiches',
    price: 14.9,
    comboPrice: 19.9,
    description: 'Two juicy grilled beef patties stacked with double cheddar slices, pickles, onions and tangy burger sauce.',
    image: IMAGES.mozzaCombo,
  },
  {
    id: 'supper-single-set',
    name: 'Mozza & RB Supper Set',
    category: 'Burgers & Sandwiches',
    price: 19.0,
    description: 'Classic Mozza® Burger paired with a chilled regular A&W RB for quick late-night supper orders.',
    image: IMAGES.mozzaCombo,
  },

  // 3. Aroma Chicken
  {
    id: 'aroma-chicken-2pc',
    name: '2-Pc Golden Aroma Chicken & Nasi Aroma',
    category: 'Aroma Chicken',
    price: 19.5,
    description: 'Two pieces of crispy Golden Aroma Chicken served with fragrant buttered Nasi Aroma, coleslaw and regular RB.',
    image: IMAGES.aromaChicken,
    tag: 'Malaysian Favourite',
  },
  {
    id: 'aroma-chicken-3pc',
    name: '3-Pc Golden Aroma Chicken Combo',
    category: 'Aroma Chicken',
    price: 25.9,
    description: 'Three pieces of crispy signature Aroma Chicken paired with Regular Curly Fries and a chilled RB.',
    image: IMAGES.aromaChicken,
  },
  {
    id: 'family-share-box',
    name: 'Aroma & Coney Family Box',
    category: 'Aroma Chicken',
    price: 48.9,
    description: '4-Pc Aroma Chicken, 2 Beef Coneys, 2 Curly Fries, 2 Belgian Waffles and 4 RBs. Includes a Receipt Loop code.',
    image: IMAGES.aromaChicken,
    tag: 'Serves 4',
  },

  // 4. Waffles & Desserts
  {
    id: 'belgian-waffle',
    name: 'Waffle with Ice Cream',
    category: 'Waffles & Desserts',
    price: 9.9,
    description: 'Warm golden Belgian waffle topped with vanilla ice cream and chocolate sauce.',
    image: IMAGES.belgianWaffle,
    tag: 'Freshly Baked',
  },
  {
    id: 'waffle-butter-syrup',
    name: 'Waffle with Butter & Syrup',
    category: 'Waffles & Desserts',
    price: 7.9,
    description: 'Crispy hot A&W waffle served with whipped butter and golden maple syrup.',
    image: IMAGES.waffleButter,
  },
  {
    id: 'waffle-double-scoop',
    name: 'Double Scoop Waffle',
    category: 'Waffles & Desserts',
    price: 12.9,
    description: 'Warm Belgian waffle with vanilla and strawberry ice cream, chocolate fudge and berries.',
    image: IMAGES.waffleDouble,
    tag: 'Sweet Treat',
  },

  // 5. Sides & Loaded Fries
  {
    id: 'curly-fries',
    name: 'Curly Fries',
    category: 'Sides & Loaded Fries',
    price: 6.5,
    description: 'Crispy seasoned spiral-cut potatoes cooked golden brown.',
    image: IMAGES.curlyFries,
    tag: 'Popular',
  },
  {
    id: 'loaded-coney-fries',
    name: 'Loaded Coney Fries',
    category: 'Sides & Loaded Fries',
    price: 11.9,
    description: 'Crispy Curly Fries topped with savoury beef Coney sauce, warm cheese and diced onions.',
    image: IMAGES.loadedConeyFries,
    tag: 'Signature Side',
  },
  {
    id: 'supper-coney-box',
    name: 'Double Coney Supper Box',
    category: 'Sides & Loaded Fries',
    price: 28.0,
    description: '2 Beef Coneys, Loaded Coney Fries and 2 chilled A&W RBs for supper.',
    image: IMAGES.loadedConeyFries,
    tag: 'Supper Pick',
  },

  // 6. RB & Beverages
  {
    id: 'rb-float',
    name: 'RB Float',
    category: 'RB & Beverages',
    price: 7.9,
    description: 'Freshly brewed A&W Root Beer topped with creamy vanilla soft serve.',
    image: IMAGES.rbFloat,
    tag: 'Classic',
  },
  {
    id: 'rb-regular',
    name: 'A&W RB',
    category: 'RB & Beverages',
    price: 5.5,
    description: 'Freshly brewed daily in-store with A&W herbs, spices and smooth cane sugar.',
    image: IMAGES.rbFloat,
  },
  {
    id: 'afternoon-duo',
    name: 'RB Float & Curly Fries Duo',
    category: 'RB & Beverages',
    price: 9.9,
    description: 'Cold RB Float paired with Curly Fries. Available between 3:00 PM and 5:00 PM.',
    image: IMAGES.rbFloat,
    tag: '3 PM – 5 PM',
  },
];

export const INITIAL_ORDERS: PastOrder[] = [
  {
    id: 'AW-8824',
    date: 'Yesterday, 12:34 PM',
    outlet: 'A&W Sierra Fresco',
    mode: 'Self-Pickup',
    status: 'Completed',
    items: [
      { name: 'Mozza® Burger Combo', quantity: 1, price: 18.9 },
      { name: 'RB Float', quantity: 1, price: 3.5 },
    ],
    total: 22.4,
    pointsEarned: 45,
  },
  {
    id: 'AW-8710',
    date: 'Sat, 6:40 PM',
    outlet: 'A&W Petaling Jaya',
    mode: 'Dine-In',
    status: 'Completed',
    items: [{ name: 'Aroma & Coney Family Box', quantity: 1, price: 48.9 }],
    total: 48.9,
    pointsEarned: 98,
    splitCode: 'ANW-LOOP42',
  },
];

export const TIME_PRESETS: TimeWeatherPreset[] = [
  {
    id: 'lunch_hot',
    shortLabel: 'Tue 12:30 PM · 33°C',
    videoChapterTitle: '1. Weekday Lunch (33°C Hot)',
    videoNarrationHint: 'Show quick Reorder + hot-weather RB Float suggestion.',
    segment: 'Working Adult',
    dayTime: 'Tuesday, 12:30 PM',
    weather: '33°C Sunny',
    isNightOwl: false,
    isAfternoonDrop: false,
    defaultMode: 'Self-Pickup',
    usualItemId: 'mozza-combo',
    usualQty: 1,
    usualLabel: 'Mozza® Burger Combo',
    upsellItemId: 'rb-float',
    upsellPrice: 3.5,
    upsellHeadline: 'Hot day — Add an RB Float',
    upsellSubtext: 'Cool down with an RB Float for +RM 3.50.',
    aiReasonSummary: 'Your usual Mozza® lunch · 12:30 PM · 33°C sunny weather',
    aiRuleName: 'Quick Reorder + Hot Weather RB Float',
    commercialGoal: 'Lifts weekday lunch AOV from RM 18.90 → RM 22.40 (+18.5%)',
  },
  {
    id: 'lunch_rain',
    shortLabel: 'Thu 1:00 PM · Rain',
    videoChapterTitle: '2. Rainy Lunch (Heavy Rain)',
    videoNarrationHint: 'Show AI swapping cold drinks for a warm Waffle on rainy days.',
    segment: 'Working Adult',
    dayTime: 'Thursday, 1:00 PM',
    weather: '25°C Heavy Rain',
    isNightOwl: false,
    isAfternoonDrop: false,
    defaultMode: 'Dine-In',
    usualItemId: 'beef-coney',
    usualQty: 2,
    usualLabel: '2x Beef Coney',
    upsellItemId: 'waffle-butter-syrup',
    upsellPrice: 4.5,
    upsellHeadline: 'Rainy day — Add a Warm Waffle',
    upsellSubtext: 'Freshly baked waffle with butter & syrup for +RM 4.50.',
    aiReasonSummary: 'Your usual 2x Beef Coney · 1:00 PM · Rainy afternoon',
    aiRuleName: 'Rainy Weather Warm Waffle Pairing',
    commercialGoal: 'Lifts rainy-day check size from RM 21.40 → RM 25.90 (+21.0%)',
  },
  {
    id: 'afternoon_hot',
    shortLabel: 'Wed 3:45 PM · 35°C',
    videoChapterTitle: '3. Afternoon Deal (3–5 PM)',
    videoNarrationHint: 'Show 3–5 PM hot afternoon deal.',
    segment: 'Student',
    dayTime: 'Wednesday, 3:45 PM',
    weather: '35°C Hot',
    isNightOwl: false,
    isAfternoonDrop: true,
    defaultMode: 'Self-Pickup',
    usualItemId: 'afternoon-duo',
    usualQty: 1,
    usualLabel: 'RB Float & Curly Fries Duo',
    upsellItemId: 'beef-coney',
    upsellPrice: 6.9,
    upsellHeadline: 'Add a Beef Coney',
    upsellSubtext: 'Pair your afternoon duo with a Beef Coney for +RM 6.90.',
    aiReasonSummary: '35°C afternoon heat · Available 3:00 PM – 5:00 PM',
    aiRuleName: 'Afternoon Weather Deal (3 PM – 5 PM)',
    commercialGoal: 'Drives quiet afternoon visits between 3 PM and 5 PM',
  },
  {
    id: 'night_owl',
    shortLabel: 'Fri 10:45 PM · Supper',
    videoChapterTitle: '4. Night Owl Supper (10:45 PM)',
    videoNarrationHint: 'Show RM 25 direct order unlocking a free Night Owl item.',
    segment: 'Late-Night Buyer',
    dayTime: 'Friday, 10:45 PM',
    weather: '27°C Clear Night',
    isNightOwl: true,
    isAfternoonDrop: false,
    defaultMode: 'Delivery',
    usualItemId: 'supper-coney-box',
    usualQty: 1,
    usualLabel: 'Double Coney Supper Box',
    upsellItemId: 'curly-fries',
    upsellPrice: 6.5,
    upsellHeadline: 'Add Curly Fries (+RM 6.50) to unlock your free item',
    upsellSubtext: 'Spend RM 25.00 to pick a free Large RB Float, Beef Coney, or Curly Fries.',
    aiReasonSummary: 'Supper hours (10 PM – 2 AM) · Free item on direct app orders RM 25+',
    aiRuleName: 'Night Owl Direct Offer (RM 25 Min Spend)',
    commercialGoal: 'Shifts supper delivery orders direct to the A&W app',
  },
  {
    id: 'weekend_family',
    shortLabel: 'Sat 6:30 PM · Family',
    videoChapterTitle: '5. Weekend Family Receipt Loop',
    videoNarrationHint: 'Show Receipt Loop code on family orders.',
    segment: 'Family',
    dayTime: 'Saturday, 6:30 PM',
    weather: '29°C Clear Evening',
    isNightOwl: false,
    isAfternoonDrop: false,
    defaultMode: 'Dine-In',
    usualItemId: 'family-share-box',
    usualQty: 1,
    usualLabel: 'Aroma & Coney Family Box',
    upsellItemId: 'waffle-double-scoop',
    upsellPrice: 8.5,
    upsellHeadline: 'Add a Double Scoop Waffle to share',
    upsellSubtext: 'Warm Belgian waffle with two ice cream scoops for +RM 8.50.',
    aiReasonSummary: 'Saturday evening family meal · Includes a shareable Receipt Loop code',
    aiRuleName: 'Family Receipt Loop',
    commercialGoal: 'Encourages repeat family visits through shared receipt codes',
  },
];

export const NIGHT_OWL_UPGRADES: NightOwlUpgradeOption[] = [
  {
    id: 'float',
    shortLabel: 'Large RB Float',
    cartName: 'Large RB Float',
    originalPrice: 7.9,
    image: IMAGES.rbFloat,
  },
  {
    id: 'coney',
    shortLabel: 'Beef Coney',
    cartName: 'Beef Coney',
    originalPrice: 10.7,
    image: IMAGES.coneyDog,
  },
  {
    id: 'fries',
    shortLabel: 'Curly Fries',
    cartName: 'Curly Fries',
    originalPrice: 6.5,
    image: IMAGES.curlyFries,
  },
];

export const NIGHT_OWL_MIN_SPEND = 25.0;
export const UPGRADE_FOOD_COST = 1.8;

export interface LiveAiStatus {
  ruleMatched: string;
  uiAction: string;
  nightOwlUnlocked: boolean;
  gapToMinSpend: number;
  commissionSaved25Pct: number;
  netMarginSaved: number;
  liveAovLiftPct: number;
}

export function computeLiveAiStatus(
  preset: TimeWeatherPreset,
  paidSubtotal: number,
  hasContextualUpsell: boolean
): LiveAiStatus {
  const commissionSaved25Pct = Number((paidSubtotal * 0.25).toFixed(2));
  const nightOwlUnlocked = preset.isNightOwl && paidSubtotal >= NIGHT_OWL_MIN_SPEND;
  const gapToMinSpend = Number(Math.max(0, NIGHT_OWL_MIN_SPEND - paidSubtotal).toFixed(2));
  const netMarginSaved = nightOwlUnlocked
    ? Number(Math.max(0, commissionSaved25Pct - UPGRADE_FOOD_COST).toFixed(2))
    : 0;

  if (preset.isNightOwl) {
    if (paidSubtotal === 0) {
      return {
        ruleMatched: preset.aiRuleName,
        uiAction: 'Display Night Owl Direct Banner on Home to divert 3P delivery buyers.',
        nightOwlUnlocked: false,
        gapToMinSpend: NIGHT_OWL_MIN_SPEND,
        commissionSaved25Pct: 0,
        netMarginSaved: 0,
        liveAovLiftPct: 0,
      };
    }
    if (nightOwlUnlocked) {
      return {
        ruleMatched: 'Night Owl Unlock Triggered (Cart ≥ RM 25.00 · 10 PM – 2 AM)',
        uiAction: 'Auto-added FREE Large RB Float Upgrade (RM 0.00 guest · RM 1.80 food cost).',
        nightOwlUnlocked: true,
        gapToMinSpend: 0,
        commissionSaved25Pct,
        netMarginSaved,
        liveAovLiftPct: hasContextualUpsell ? 34.2 : 0,
      };
    }
    return {
      ruleMatched: 'Night Owl Threshold Nudge (Cart < RM 25.00)',
      uiAction: `Prompting "+RM 6.50 Curly Fries" (RM ${gapToMinSpend.toFixed(2)} short of RM 25 free upgrade).`,
      nightOwlUnlocked: false,
      gapToMinSpend,
      commissionSaved25Pct,
      netMarginSaved: 0,
      liveAovLiftPct: 0,
    };
  }

  const baseOrder = preset.id === 'lunch_hot' ? 18.9 : preset.id === 'lunch_rain' ? 21.4 : 9.9;
  const liveAovLiftPct = hasContextualUpsell
    ? Number(((preset.upsellPrice / baseOrder) * 100).toFixed(1))
    : 0;

  return {
    ruleMatched: preset.aiRuleName,
    uiAction: hasContextualUpsell
      ? `Upsell converted! Added +RM ${preset.upsellPrice.toFixed(2)} (${liveAovLiftPct}% AOV lift).`
      : `Surfacing "${preset.usualLabel}" + 1-tap "${preset.upsellHeadline}" (+RM ${preset.upsellPrice.toFixed(2)}).`,
    nightOwlUnlocked: false,
    gapToMinSpend: 0,
    commissionSaved25Pct: 0,
    netMarginSaved: 0,
    liveAovLiftPct,
  };
}
