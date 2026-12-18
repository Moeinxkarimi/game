import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  INITIAL_ADDRESSES,
  INITIAL_ORDERS,
  INITIAL_PROFILE,
  INITIAL_TOURNAMENTS,
  PRODUCTS,
} from '../data/moeinData';
import type {
  AddressItem,
  OrderItem,
  PageRoute,
  TournamentItem,
  UserProfile,
} from '../types';

interface AppContextValue {
  activePage: PageRoute;
  navigate: (page: PageRoute, sectionId?: string) => void;
  cart: Record<string, number>;
  cartCount: number;
  cartTotal: number;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (productId: string) => void;
  updateCartQty: (productId: string, delta: 1 | -1) => void;
  checkoutCart: () => string | null;
  orders: OrderItem[];
  profile: UserProfile;
  updateProfile: (next: UserProfile) => void;
  clubPoints: number;
  addresses: AddressItem[];
  setDefaultAddress: (id: string) => void;
  tournaments: TournamentItem[];
  registerTournamentFromContact: (data: {
    topic: string;
    name: string;
    contact: string;
    game: string;
    notes: string;
  }) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const STORAGE_KEY = 'moein_gaming_state_v1';

interface PersistedState {
  cart?: Record<string, number>;
  orders?: OrderItem[];
  profile?: UserProfile;
  addresses?: AddressItem[];
  tournaments?: TournamentItem[];
  clubPoints?: number;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function hasStringFields(
  value: Record<string, unknown>,
  fields: string[],
): boolean {
  return fields.every((field) => typeof value[field] === 'string');
}

function isOrderItem(value: unknown): value is OrderItem {
  if (!isRecord(value) || !hasStringFields(value, [
    'id', 'date', 'statusLabel', 'productTitle', 'productMeta', 'productImg', 'actionLabel',
  ])) return false;
  if (value.status !== 'shipping' && value.status !== 'done') return false;
  if (typeof value.price !== 'number' || !Number.isFinite(value.price) || value.price < 0) return false;
  if (value.defaultOpen !== undefined && typeof value.defaultOpen !== 'boolean') return false;
  return Array.isArray(value.timeline) && value.timeline.every((step) =>
    isRecord(step) &&
    hasStringFields(step, ['title', 'time']) &&
    typeof step.done === 'boolean'
  );
}

function isAddressItem(value: unknown): value is AddressItem {
  return isRecord(value) &&
    hasStringFields(value, ['id', 'title', 'details', 'postalAndPhone']) &&
    typeof value.isDefault === 'boolean';
}

function isTournamentItem(value: unknown): value is TournamentItem {
  return isRecord(value) &&
    hasStringFields(value, ['id', 'code', 'startDate', 'statusLabel', 'title', 'meta', 'prize']);
}

function isUserProfile(value: unknown): value is UserProfile {
  return isRecord(value) &&
    hasStringFields(value, ['fullName', 'gamerTag', 'email', 'phone', 'discordId']);
}

function readPersisted(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};

    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) return {};

    const validProductIds = new Set(PRODUCTS.map((product) => product.id));
    const cart: Record<string, number> = {};
    if (isRecord(parsed.cart)) {
      for (const [id, quantity] of Object.entries(parsed.cart)) {
        if (
          validProductIds.has(id) &&
          typeof quantity === 'number' &&
          Number.isSafeInteger(quantity) &&
          quantity > 0 &&
          quantity <= 99
        ) {
          cart[id] = quantity;
        }
      }
    }

    const profile = isUserProfile(parsed.profile) ? parsed.profile : undefined;

    return {
      cart,
      orders: Array.isArray(parsed.orders) ? parsed.orders.filter(isOrderItem).slice(0, 100) : undefined,
      profile,
      addresses: Array.isArray(parsed.addresses)
        ? (() => {
            const valid = parsed.addresses.filter(isAddressItem).slice(0, 20);
            if (!valid.length) return undefined;
            const defaultIndex = valid.findIndex((address) => address.isDefault);
            return valid.map((address, index) => ({
              ...address,
              isDefault: defaultIndex === -1 ? index === 0 : index === defaultIndex,
            }));
          })()
        : undefined,
      tournaments: Array.isArray(parsed.tournaments)
        ? parsed.tournaments.filter(isTournamentItem).slice(0, 100)
        : undefined,
      clubPoints: typeof parsed.clubPoints === 'number' &&
        Number.isSafeInteger(parsed.clubPoints) &&
        parsed.clubPoints >= 0 &&
        parsed.clubPoints <= 1_000_000_000
        ? parsed.clubPoints
        : undefined,
    };
  } catch {
    return {};
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const initial = useMemo(() => readPersisted(), []);

  const [activePage, setActivePage] = useState<PageRoute>(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash === 'store' || hash === 'ads' || hash === 'account') {
      return hash;
    }
    return 'home';
  });

  const [cart, setCart] = useState<Record<string, number>>(initial.cart ?? {});
  const [isCartOpen, setIsCartOpen] = useState(false);
  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);
  const [orders, setOrders] = useState<OrderItem[]>(initial.orders ?? INITIAL_ORDERS);
  const [profile, setProfile] = useState<UserProfile>(initial.profile ?? INITIAL_PROFILE);
  const [addresses, setAddresses] = useState<AddressItem[]>(
    initial.addresses ?? INITIAL_ADDRESSES,
  );
  const [tournaments, setTournaments] = useState<TournamentItem[]>(
    initial.tournaments ?? INITIAL_TOURNAMENTS,
  );
  const [clubPoints, setClubPoints] = useState<number>(initial.clubPoints ?? 2400);

  useEffect(() => {
    try {
      const payload: PersistedState = {
        cart,
        orders,
        profile,
        addresses,
        tournaments,
        clubPoints,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [cart, orders, profile, addresses, tournaments, clubPoints]);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'home' || hash === 'store' || hash === 'ads' || hash === 'account') {
        setActivePage(hash);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('popstate', onHashChange);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('popstate', onHashChange);
    };
  }, []);

  const navigate = (page: PageRoute, sectionId?: string) => {
    setActivePage(page);
    setIsCartOpen(false);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const cartCount = useMemo(
    () => Object.values(cart).reduce((sum, qty) => sum + qty, 0),
    [cart],
  );

  const cartTotal = useMemo(
    () =>
      Object.entries(cart).reduce((sum, [id, qty]) => {
        const p = PRODUCTS.find((item) => item.id === id);
        return sum + (p ? p.price * qty : 0);
      }, 0),
    [cart],
  );

  const addToCart = (productId: string) => {
    if (!PRODUCTS.some((product) => product.id === productId)) return;
    setCart((prev) => {
      const current = prev[productId] || 0;
      if (current >= 99) return prev;
      return { ...prev, [productId]: current + 1 };
    });
  };

  const updateCartQty = (productId: string, delta: 1 | -1) => {
    if (!PRODUCTS.some((product) => product.id === productId)) return;
    setCart((prev) => {
      const cur = prev[productId] || 0;
      const next = cur + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[productId];
        return copy;
      }
      if (next > 99) return prev;
      return { ...prev, [productId]: next };
    });
  };

  const checkoutCart = () => {
    const entries = Object.entries(cart);
    if (!entries.length) return null;

    const firstProduct = PRODUCTS.find((p) => p.id === entries[0][0]);
    if (!firstProduct) return null;

    const totalItems = entries.reduce((acc, [, q]) => acc + q, 0);
    const now = new Date();
    const orderNumber = `#MN-${now.getTime().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    const orderDate = new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
      dateStyle: 'long',
    }).format(now);
    const orderTime = new Intl.DateTimeFormat('fa-IR', {
      hour: '2-digit',
      minute: '2-digit',
    }).format(now);
    const summaryTitle =
      entries.length > 1
        ? `${firstProduct.title} و ${(entries.length - 1).toLocaleString('fa-IR')} کالای دیگر`
        : firstProduct.title;

    const newOrder: OrderItem = {
      id: orderNumber,
      date: orderDate,
      status: 'shipping',
      statusLabel: 'پیش‌نویس محلی · پرداخت‌نشده',
      productTitle: summaryTitle,
      productMeta: `تعداد کل: ${totalItems.toLocaleString('fa-IR')} عدد · گارانتی ۱۸ ماهه معین`,
      productImg: firstProduct.img,
      price: cartTotal,
      actionLabel: 'مشاهده جزئیات',
      defaultOpen: true,
      timeline: [
        { title: 'ثبت سفارش آزمایشی', time: orderTime, done: true },
        { title: 'تایید و کنترل کیفی', time: 'در صف بررسی', done: false },
        { title: 'تحویل به پیک معین', time: 'به‌زودی', done: false },
        { title: 'تحویل به مشتری', time: 'در انتظار ارسال', done: false },
      ],
    };

    setOrders((prev) => [newOrder, ...prev]);
    setClubPoints((prev) => prev + Math.max(100, Math.round(cartTotal / 100000)));
    setCart({});
    return orderNumber;
  };

  const updateProfile = (next: UserProfile) => {
    setProfile({
      fullName: next.fullName.trim(),
      gamerTag: next.gamerTag.trim(),
      email: next.email.trim(),
      phone: next.phone.trim(),
      discordId: next.discordId.trim(),
    });
  };

  const setDefaultAddress = (id: string) => {
    setAddresses((prev) => {
      if (!prev.some((address) => address.id === id)) return prev;
      return prev.map((address) => ({
        ...address,
        isDefault: address.id === id,
      }));
    });
  };

  const registerTournamentFromContact = (data: {
    topic: string;
    name: string;
    contact: string;
    game: string;
    notes: string;
  }) => {
    if (data.topic !== 'ثبت‌نام تورنمنت') return;
    const name = data.name.trim().slice(0, 80);
    const contact = data.contact.trim().slice(0, 120);
    const game = data.game.trim().slice(0, 40);
    const notes = data.notes.trim().slice(0, 500);
    if (!name || !contact || !game) return;

    const item: TournamentItem = {
      id: `req-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      code: `${game.toUpperCase()} // OPEN`,
      startDate: `درخواست: ${new Intl.DateTimeFormat('fa-IR-u-ca-persian', { dateStyle: 'medium' }).format(new Date())}`,
      statusLabel: 'پیش‌نویس محلی · ارسال‌نشده',
      title: `ثبت‌نام ${game} — ${name}`,
      meta: `ارتباط: ${contact}${notes ? ` · ${notes}` : ''}`,
      prize: 'جایزه فصل جدید',
    };
    setTournaments((prev) => [item, ...prev]);
  };

  return (
    <AppContext.Provider
      value={{
        activePage,
        navigate,
        cart,
        cartCount,
        cartTotal,
        isCartOpen,
        openCart,
        closeCart,
        addToCart,
        updateCartQty,
        checkoutCart,
        orders,
        profile,
        updateProfile,
        clubPoints,
        addresses,
        setDefaultAddress,
        tournaments,
        registerTournamentFromContact,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
