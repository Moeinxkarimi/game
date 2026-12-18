import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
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
import {
  isOrderItem,
  isTournamentItem,
  isUserProfile,
  isRecord,
  normalizeAddresses,
  sanitizeCart,
  uniqueById,
} from '../utils/validation';
import { resolveLocationHash } from '../utils/navigation';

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

function readPersisted(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};

    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) return {};

    const validProductIds = new Set(PRODUCTS.map((product) => product.id));
    const cart = sanitizeCart(parsed.cart, validProductIds);

    const profile = isUserProfile(parsed.profile) ? parsed.profile : undefined;

    return {
      cart,
      orders: Array.isArray(parsed.orders) ? uniqueById(parsed.orders.slice(0, 100).filter(isOrderItem)) : undefined,
      profile,
      addresses: normalizeAddresses(parsed.addresses),
      tournaments: Array.isArray(parsed.tournaments)
        ? uniqueById(parsed.tournaments.slice(0, 100).filter(isTournamentItem))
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

  const [activePage, setActivePage] = useState<PageRoute>(
    () => resolveLocationHash(window.location.hash).page,
  );

  const [cart, setCart] = useState<Record<string, number>>(initial.cart ?? {});
  const [isCartOpen, setIsCartOpen] = useState(false);
  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);
  const navigationTimer = useRef<number | null>(null);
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
    const onStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY && event.key !== null) return;
      const latest = readPersisted();
      setCart(latest.cart ?? {});
      setOrders(latest.orders ?? INITIAL_ORDERS);
      setProfile(latest.profile ?? INITIAL_PROFILE);
      setAddresses(latest.addresses ?? INITIAL_ADDRESSES);
      setTournaments(latest.tournaments ?? INITIAL_TOURNAMENTS);
      setClubPoints(latest.clubPoints ?? 2400);
    };

    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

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
    let scrollFrame = 0;

    const syncLocation = () => {
      if (navigationTimer.current !== null) {
        window.clearTimeout(navigationTimer.current);
        navigationTimer.current = null;
      }
      const { page, sectionId } = resolveLocationHash(window.location.hash);
      setActivePage(page);
      window.cancelAnimationFrame(scrollFrame);
      scrollFrame = window.requestAnimationFrame(() => {
        if (sectionId) {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'auto', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
      });
    };

    syncLocation();
    window.addEventListener('hashchange', syncLocation);
    window.addEventListener('popstate', syncLocation);
    return () => {
      window.removeEventListener('hashchange', syncLocation);
      window.removeEventListener('popstate', syncLocation);
      window.cancelAnimationFrame(scrollFrame);
      if (navigationTimer.current !== null) window.clearTimeout(navigationTimer.current);
    };
  }, []);

  const navigate = (page: PageRoute, sectionId?: string) => {
    setActivePage(page);
    setIsCartOpen(false);
    const targetHash = sectionId ? `#${sectionId}` : `#${page}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    if (navigationTimer.current !== null) {
      window.clearTimeout(navigationTimer.current);
      navigationTimer.current = null;
    }
    if (sectionId) {
      navigationTimer.current = window.setTimeout(() => {
        navigationTimer.current = null;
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
      status: 'draft',
      statusLabel: 'پیش‌نویس محلی · پرداخت‌نشده',
      productTitle: summaryTitle,
      productMeta: `تعداد کل: ${totalItems.toLocaleString('fa-IR')} عدد · گارانتی ۱۸ ماهه معین`,
      productImg: firstProduct.img,
      price: cartTotal,
      actionLabel: 'مشاهده جزئیات',
      defaultOpen: true,
      timeline: [
        { title: 'ساخت پیش‌نویس آزمایشی', time: orderTime, done: true },
        { title: 'پرداخت آنلاین', time: 'در این نسخه فعال نیست', done: false },
        { title: 'ثبت سفارش واقعی', time: 'نیازمند اتصال بک‌اند و درگاه پرداخت', done: false },
      ],
    };

    setOrders((prev) => [newOrder, ...prev].slice(0, 100));
    setCart({});
    return orderNumber;
  };

  const updateProfile = (next: UserProfile) => {
    setProfile({
      fullName: next.fullName.trim().slice(0, 80),
      gamerTag: next.gamerTag.trim().slice(0, 40),
      email: next.email.trim().slice(0, 254),
      phone: next.phone.trim().slice(0, 24),
      discordId: next.discordId.trim().slice(0, 50),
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
    setTournaments((prev) => {
      const alreadyExists = prev.some(
        (existing) =>
          existing.statusLabel === item.statusLabel &&
          existing.title === item.title &&
          existing.meta === item.meta,
      );
      return alreadyExists ? prev : [item, ...prev].slice(0, 100);
    });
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
