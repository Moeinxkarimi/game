import React, { useEffect, useMemo, useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import { useApp } from '../context/AppContext';

type AccountTab = 'orders' | 'profile' | 'addresses' | 'tournaments';
type OrderFilter = 'all' | 'shipping' | 'done' | 'draft';

export function AccountPage() {
  const {
    orders,
    profile,
    updateProfile,
    clubPoints,
    addresses,
    setDefaultAddress,
    tournaments,
  } = useApp();

  const [activeTab, setActiveTab] = useState<AccountTab>('orders');
  const [orderFilter, setOrderFilter] = useState<OrderFilter>('all');
  const [openTimelines, setOpenTimelines] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    orders.forEach((o) => {
      if (o.defaultOpen) initial[o.id] = true;
    });
    return initial;
  });

  const [formState, setFormState] = useState(profile);
  const [profileSaved, setProfileSaved] = useState(false);
  const [profileError, setProfileError] = useState('');

  useEffect(() => {
    if (!profileSaved) return;
    const timeoutId = window.setTimeout(() => setProfileSaved(false), 3500);
    return () => window.clearTimeout(timeoutId);
  }, [profileSaved]);

  useEffect(() => {
    setFormState(profile);
  }, [profile]);

  useEffect(() => {
    setOpenTimelines((previous) => {
      const next = { ...previous };
      orders.forEach((order) => {
        if (order.defaultOpen && next[order.id] === undefined) {
          next[order.id] = true;
        }
      });
      return next;
    });
  }, [orders]);

  const filteredOrders = useMemo(() => {
    if (orderFilter === 'all') return orders;
    return orders.filter((o) => o.status === orderFilter);
  }, [orders, orderFilter]);

  const toggleTimeline = (id: string) => {
    setOpenTimelines((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    const nextProfile = {
      ...formState,
      fullName: formState.fullName.trim(),
      gamerTag: formState.gamerTag.trim(),
      email: formState.email.trim(),
      phone: formState.phone.trim(),
      discordId: formState.discordId.trim(),
    };
    if (!nextProfile.fullName || !nextProfile.gamerTag) {
      setProfileError('نام و گیمرتگ نمی‌توانند خالی باشند.');
      setProfileSaved(false);
      return;
    }
    updateProfile(nextProfile);
    setFormState(nextProfile);
    setProfileError('');
    setProfileSaved(true);
  };

  const avatarInitial = profile.fullName.trim().charAt(0) || 'م';

  return (
    <main
      id="account"
      className="max-w-[1312px] mx-auto px-4 md:px-10 py-5 pb-12 md:py-10 md:pb-20"
    >
      {/* PROFILE BANNER */}
      <section className="bg-[#111] text-white rounded-[16px] md:rounded-[18px] p-[18px_18px] md:py-[30px] md:px-[34px] flex flex-col md:flex-row md:items-center justify-between gap-[18px] md:gap-7 mb-5 md:mb-8">
        <div className="flex items-center gap-3.5 md:gap-5">
          <div className="w-[54px] h-[54px] md:w-[68px] md:h-[68px] rounded-full bg-gradient-to-br from-[var(--cobalt)] to-[#5a80ff] grid place-items-center font-disp text-2xl md:text-[28px] text-white shrink-0 border-2 border-white/22">
            {avatarInitial}
          </div>
          <div>
            <h1 className="text-lg md:text-[22px] font-extrabold mb-1 flex items-center gap-2 md:gap-2.5 flex-wrap">
              <span>{profile.fullName}</span>
              <span className="px-2 md:px-2.5 py-[2px] md:py-[3px] rounded-full bg-[var(--cobalt)] text-white text-[10.5px] md:text-[11px] font-semibold">
                عضو ویژه کلاب
              </span>
            </h1>
            <p
              dir="ltr"
              className="font-mono-code text-[11.5px] md:text-[13px] text-white/70 text-right break-words"
            >
              @{profile.gamerTag} · discord: {profile.discordId}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 md:flex gap-2.5 md:gap-[18px]">
          <div className="bg-white/6 border border-white/12 rounded-xl md:rounded-[14px] py-2.5 px-2 md:py-3.5 md:px-5 text-center md:text-right md:min-w-[140px]">
            <div className="font-disp text-[22px] md:text-[28px] leading-[1.1] text-white tabular-nums">
              {orders.length.toLocaleString('fa-IR')}
            </div>
            <div className="text-[11px] md:text-xs text-white/68 mt-[3px] md:mt-1">
              سفارش و پیش‌نویس
            </div>
          </div>

          <div className="bg-white/6 border border-white/12 rounded-xl md:rounded-[14px] py-2.5 px-2 md:py-3.5 md:px-5 text-center md:text-right md:min-w-[140px]">
            <div className="font-disp text-[22px] md:text-[28px] leading-[1.1] text-white tabular-nums">
              {clubPoints.toLocaleString('fa-IR')}
            </div>
            <div className="text-[11px] md:text-xs text-white/68 mt-[3px] md:mt-1">
              امتیاز کلاب معین
            </div>
          </div>

          <div className="bg-white/6 border border-white/12 rounded-xl md:rounded-[14px] py-2.5 px-2 md:py-3.5 md:px-5 text-center md:text-right md:min-w-[140px]">
            <div className="font-disp text-[22px] md:text-[28px] leading-[1.1] text-white tabular-nums">
              {tournaments.length.toLocaleString('fa-IR')}
            </div>
            <div className="text-[11px] md:text-xs text-white/68 mt-[3px] md:mt-1">
              تورنمنت و درخواست
            </div>
          </div>
        </div>
      </section>

      <p role="note" className="mb-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs md:text-sm leading-6 text-amber-900">
        اطلاعات اولیه این پنل نمونه نمایشی است؛ تغییرات حساب و پیش‌نویس‌ها فقط در مرورگر ذخیره می‌شوند و هنوز به حساب کاربری یا سامانه سفارش واقعی متصل نیستند.
      </p>

      {/* DASHBOARD GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-[270px_1fr] gap-5 md:gap-8 items-start">
        <aside
          aria-label="بخش‌های پنل"
          className="bg-[var(--surface)] border border-[var(--border)] rounded-[14px] md:rounded-2xl p-2 md:p-3.5 flex lg:flex-col gap-1.5 md:gap-1 overflow-x-auto no-scrollbar lg:sticky lg:top-[92px]"
        >
          <button
            type="button"
            onClick={() => setActiveTab('orders')}
            aria-pressed={activeTab === 'orders'}
            className={`flex-none lg:w-full inline-flex lg:flex items-center justify-between gap-2 px-3.5 py-[9px] md:px-4 md:py-[13px] rounded-[10px] md:rounded-[11px] border-0 text-[13px] md:text-sm font-semibold cursor-pointer text-right transition-colors whitespace-nowrap ${
              activeTab === 'orders'
                ? 'bg-[var(--ink)] text-white'
                : 'bg-transparent text-[var(--muted)] hover:bg-white hover:text-[var(--ink)]'
            }`}
          >
            <span>سفارش‌های من</span>
            <span className="font-mono-code text-[10.5px] md:text-[11px] px-[7px] md:px-2 py-0.5 rounded-full bg-[var(--cobalt)] text-white tabular-nums">
              {orders.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('profile')}
            aria-pressed={activeTab === 'profile'}
            className={`flex-none lg:w-full inline-flex lg:flex items-center justify-between px-3.5 py-[9px] md:px-4 md:py-[13px] rounded-[10px] md:rounded-[11px] border-0 text-[13px] md:text-sm font-semibold cursor-pointer text-right transition-colors whitespace-nowrap ${
              activeTab === 'profile'
                ? 'bg-[var(--ink)] text-white'
                : 'bg-transparent text-[var(--muted)] hover:bg-white hover:text-[var(--ink)]'
            }`}
          >
            <span>اطلاعات پروفایل</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('addresses')}
            aria-pressed={activeTab === 'addresses'}
            className={`flex-none lg:w-full inline-flex lg:flex items-center justify-between px-3.5 py-[9px] md:px-4 md:py-[13px] rounded-[10px] md:rounded-[11px] border-0 text-[13px] md:text-sm font-semibold cursor-pointer text-right transition-colors whitespace-nowrap ${
              activeTab === 'addresses'
                ? 'bg-[var(--ink)] text-white'
                : 'bg-transparent text-[var(--muted)] hover:bg-white hover:text-[var(--ink)]'
            }`}
          >
            <span>آدرس‌های ارسال</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('tournaments')}
            aria-pressed={activeTab === 'tournaments'}
            className={`flex-none lg:w-full inline-flex lg:flex items-center justify-between px-3.5 py-[9px] md:px-4 md:py-[13px] rounded-[10px] md:rounded-[11px] border-0 text-[13px] md:text-sm font-semibold cursor-pointer text-right transition-colors whitespace-nowrap ${
              activeTab === 'tournaments'
                ? 'bg-[var(--ink)] text-white'
                : 'bg-transparent text-[var(--muted)] hover:bg-white hover:text-[var(--ink)]'
            }`}
          >
            <span>تورنمنت‌ها و سرور</span>
          </button>
        </aside>

        <div>
          {/* ORDERS PANEL */}
          {activeTab === 'orders' && (
            <section>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 mb-4 md:mb-[22px]">
                <h2 className="font-disp text-[28px] md:text-[32px] text-[var(--ink)]">
                  سفارش‌های من
                </h2>
                <div className="flex gap-2 flex-wrap">
                  {(
                    [
                      { key: 'all', label: 'همه' },
                      { key: 'shipping', label: 'در حال ارسال' },
                      { key: 'done', label: 'تحویل‌شده' },
                      { key: 'draft', label: 'پیش‌نویس آزمایشی' },
                    ] as const
                  ).map((f) => {
                    const active = orderFilter === f.key;
                    return (
                      <button
                        key={f.key}
                        type="button"
                        onClick={() => setOrderFilter(f.key)}
                        className={`border rounded-full px-[13px] py-1.5 md:px-[15px] md:py-[7px] text-xs md:text-[12.5px] font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                          active
                            ? 'border-[var(--cobalt)] bg-[var(--cobalt)] text-white'
                            : 'border-[var(--border)] bg-white text-[var(--muted)] hover:border-[var(--cobalt)] hover:bg-[var(--cobalt)] hover:text-white'
                        }`}
                      >
                        {f.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-3.5 md:gap-[18px]">
                {filteredOrders.length === 0 && (
                  <p className="rounded-xl border border-dashed border-[var(--border)] p-6 text-center text-sm text-[var(--muted2)]">
                    سفارشی در این دسته وجود ندارد.
                  </p>
                )}
                {filteredOrders.map((order) => {
                  const isOpen = Boolean(openTimelines[order.id]);
                  const timelineId = `timeline-${order.id.replace(/[^a-zA-Z0-9_-]/g, '')}`;
                  return (
                    <article
                      key={order.id}
                      className="bg-white border border-[var(--border)] rounded-2xl p-4 md:py-[22px] md:px-6 transition-colors hover:border-[#c4cde4]"
                    >
                      <div className="flex items-center justify-between gap-2 md:gap-3.5 flex-wrap pb-3 md:pb-4 border-b border-[var(--border)] mb-3.5 md:mb-[18px]">
                        <div className="flex items-center gap-2.5 md:gap-3.5 flex-wrap">
                          <span
                            dir="ltr"
                            className="font-mono-code text-[13px] md:text-sm font-medium text-[var(--ink)]"
                          >
                            {order.id}
                          </span>
                          <span className="text-xs md:text-[13px] text-[var(--muted2)]">
                            {order.date}
                          </span>
                        </div>
                        <span
                          className={`px-2.5 md:px-3 py-1 md:py-[5px] rounded-full text-[11px] md:text-xs font-bold ${
                            order.status === 'shipping'
                              ? 'bg-[#2f63ff]/10 text-[var(--cobalt-dark)]'
                              : order.status === 'done'
                                ? 'bg-[#0f9d58]/12 text-[#0a733f]'
                                : 'bg-amber-50 text-amber-800'
                          }`}
                        >
                          {order.statusLabel}
                        </span>
                      </div>

                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3.5 md:gap-5">
                        <div className="flex items-center gap-3 md:gap-4">
                          <SafeImage
                            src={order.productImg}
                            alt={order.productTitle}
                            className="w-16 h-[52px] md:w-[76px] md:h-[60px] object-cover rounded-[10px] bg-[#f3f5fa] border border-[var(--border)] shrink-0"
                          />
                          <div>
                            <h3 className="text-[14.5px] md:text-base font-extrabold leading-[1.35] mb-[3px] md:mb-1 text-[var(--ink)]">
                              {order.productTitle}
                            </h3>
                            <p className="text-xs md:text-[13px] text-[var(--muted2)]">
                              {order.productMeta}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between md:justify-end gap-3 md:gap-[18px] pt-2.5 md:pt-0 border-t md:border-t-0 border-[var(--surface)]">
                          <div className="text-[15px] md:text-base font-extrabold text-[var(--ink)] tabular-nums">
                            {order.price.toLocaleString('fa-IR')} تومان
                          </div>
                          <button
                            type="button"
                            onClick={() => toggleTimeline(order.id)}
                            aria-expanded={isOpen}
                            aria-controls={timelineId}
                            className="h-[34px] md:h-9 px-3.5 md:px-4 rounded-full border-[1.5px] border-[var(--border)] bg-white text-[var(--ink)] text-xs md:text-[12.5px] font-semibold cursor-pointer transition-colors hover:border-[var(--cobalt)] hover:text-[var(--cobalt)] whitespace-nowrap"
                          >
                            {order.actionLabel}
                          </button>
                        </div>
                      </div>

                      {isOpen && (
                        <div id={timelineId} className="mt-3.5 md:mt-[18px] pt-3.5 md:pt-[18px] border-t border-dashed border-[var(--line)] grid grid-cols-2 lg:grid-cols-4 gap-2 md:gap-3">
                          {order.timeline.map((step) => (
                            <div
                              key={step.title}
                              className={`bg-[var(--surface)] rounded-[10px] py-2.5 px-3 md:py-3 md:px-3.5 text-xs md:text-[12.5px] ${
                                step.done ? 'border-r-[3px] border-r-[var(--cobalt)]' : ''
                              }`}
                            >
                              <strong className="block text-[12.5px] md:text-[13px] mb-0.5 md:mb-[3px] text-[var(--ink)]">
                                {step.title}
                              </strong>
                              <span className="text-[var(--muted2)] text-[11px] md:text-[11.5px]">
                                {step.time}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* PROFILE PANEL */}
          {activeTab === 'profile' && (
            <section>
              <div className="mb-4 md:mb-[22px]">
                <h2 className="font-disp text-[28px] md:text-[32px] text-[var(--ink)]">
                  اطلاعات پروفایل
                </h2>
              </div>

              <form
                onSubmit={handleProfileSave}
                className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-[18px] md:p-7"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 md:gap-[18px] mb-3.5 md:mb-[18px]">
                  <div className="flex flex-col gap-1.5 md:gap-2">
                    <label className="text-[12.5px] md:text-[13px] font-semibold text-[var(--ink)]">
                      نام و نام خانوادگی
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={80}
                      value={formState.fullName}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, fullName: e.target.value }))
                      }
                      className="w-full bg-white border border-[#d4d8e4] rounded-[10px] px-3 md:px-3.5 py-2.5 md:py-[11px] text-[13.5px] md:text-sm text-[var(--ink)] outline-none focus:border-[var(--cobalt)] focus:ring-3 focus:ring-[#2f63ff]/12"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5 md:gap-2">
                    <label className="text-[12.5px] md:text-[13px] font-semibold text-[var(--ink)]">
                      گیمرتگ اختصاصی
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={40}
                      value={formState.gamerTag}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, gamerTag: e.target.value }))
                      }
                      className="w-full bg-white border border-[#d4d8e4] rounded-[10px] px-3 md:px-3.5 py-2.5 md:py-[11px] text-[13.5px] md:text-sm text-[var(--ink)] font-mono-code outline-none focus:border-[var(--cobalt)] focus:ring-3 focus:ring-[#2f63ff]/12"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 md:gap-[18px] mb-3.5 md:mb-[18px]">
                  <div className="flex flex-col gap-1.5 md:gap-2">
                    <label className="text-[12.5px] md:text-[13px] font-semibold text-[var(--ink)]">
                      ایمیل
                    </label>
                    <input
                      type="email"
                      maxLength={254}
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, email: e.target.value }))
                      }
                      className="w-full bg-white border border-[#d4d8e4] rounded-[10px] px-3 md:px-3.5 py-2.5 md:py-[11px] text-[13.5px] md:text-sm text-[var(--ink)] font-mono-code outline-none focus:border-[var(--cobalt)] focus:ring-3 focus:ring-[#2f63ff]/12"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5 md:gap-2">
                    <label className="text-[12.5px] md:text-[13px] font-semibold text-[var(--ink)]">
                      شماره موبایل
                    </label>
                    <input
                      type="tel"
                      maxLength={24}
                      value={formState.phone}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, phone: e.target.value }))
                      }
                      className="w-full bg-white border border-[#d4d8e4] rounded-[10px] px-3 md:px-3.5 py-2.5 md:py-[11px] text-[13.5px] md:text-sm text-[var(--ink)] font-mono-code outline-none focus:border-[var(--cobalt)] focus:ring-3 focus:ring-[#2f63ff]/12"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5 md:gap-2 mb-4 md:mb-[18px]">
                  <label className="text-[12.5px] md:text-[13px] font-semibold text-[var(--ink)]">
                    آیدی دیسکورد
                  </label>
                  <input
                    type="text"
                    maxLength={50}
                    value={formState.discordId}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, discordId: e.target.value }))
                    }
                    className="w-full bg-white border border-[#d4d8e4] rounded-[10px] px-3 md:px-3.5 py-2.5 md:py-[11px] text-[13.5px] md:text-sm text-[var(--ink)] font-mono-code outline-none focus:border-[var(--cobalt)] focus:ring-3 focus:ring-[#2f63ff]/12"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full md:w-auto inline-flex items-center justify-center h-10 md:h-[42px] px-5 md:px-6 rounded-full border-[1.5px] border-[var(--cobalt)] bg-[var(--cobalt)] text-white text-[13px] md:text-[13.5px] font-semibold cursor-pointer transition-colors hover:bg-[var(--cobalt-dark)] hover:border-[var(--cobalt-dark)] whitespace-nowrap"
                >
                  ذخیره تغییرات
                </button>

                {profileError && (
                  <div role="alert" className="mt-3 md:mt-3.5 px-3 md:px-4 py-2.5 md:py-3 rounded-[10px] bg-red-50 text-red-700 text-[12.5px] md:text-[13.5px] font-semibold">
                    {profileError}
                  </div>
                )}

                {profileSaved && (
                  <div role="status" className="mt-3 md:mt-3.5 px-3 md:px-4 py-2.5 md:py-3 rounded-[10px] bg-[#2f63ff]/8 text-[var(--cobalt-dark)] text-[12.5px] md:text-[13.5px] font-semibold text-center md:text-right">
                    اطلاعات حساب کاربری با موفقیت به‌روزرسانی شد.
                  </div>
                )}
              </form>
            </section>
          )}

          {/* ADDRESSES PANEL */}
          {activeTab === 'addresses' && (
            <section>
              <div className="mb-4 md:mb-[22px]">
                <h2 className="font-disp text-[28px] md:text-[32px] text-[var(--ink)]">
                  آدرس‌های ارسال
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-[18px]">
                {addresses.length === 0 && (
                  <p className="rounded-xl border border-dashed border-[var(--border)] p-6 text-center text-sm text-[var(--muted2)]">
                    هنوز نشانی‌ای برای ارسال ذخیره نشده است.
                  </p>
                )}
                {addresses.map((addr) => (
                  <button
                    key={addr.id}
                    type="button"
                    onClick={() => setDefaultAddress(addr.id)}
                    aria-pressed={addr.isDefault}
                    className={`text-right bg-white rounded-[14px] p-4 md:p-5 border cursor-pointer transition-all ${
                      addr.isDefault
                        ? 'border-[var(--cobalt)] shadow-[0_0_0_1px_var(--cobalt)]'
                        : 'border-[var(--border)] hover:border-[#c4cde4]'
                    }`}
                  >
                    <div className="flex justify-between items-center mb-2 md:mb-2.5 gap-2">
                      <strong className="text-[14.5px] md:text-[15px] text-[var(--ink)]">
                        {addr.title}
                      </strong>
                      {addr.isDefault && (
                        <span className="text-[10.5px] md:text-[11px] font-bold px-[9px] md:px-2.5 py-[3px] rounded-full bg-[#2f63ff]/10 text-[var(--cobalt)]">
                          پیش‌فرض
                        </span>
                      )}
                    </div>
                    <p className="text-[13px] md:text-[13.5px] leading-[1.7] text-[var(--muted)]">
                      {addr.details}
                      <br />
                      {addr.postalAndPhone}
                    </p>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* TOURNAMENTS PANEL */}
          {activeTab === 'tournaments' && (
            <section>
              <div className="mb-4 md:mb-[22px]">
                <h2 className="font-disp text-[28px] md:text-[32px] text-[var(--ink)]">
                  تورنمنت‌ها و سرورهای من
                </h2>
              </div>

              <div className="flex flex-col gap-3.5 md:gap-[18px]">
                {tournaments.length === 0 && (
                  <p className="rounded-xl border border-dashed border-[var(--border)] p-6 text-center text-sm text-[var(--muted2)]">
                    هنوز در هیچ تورنمنتی ثبت‌نام نکرده‌اید.
                  </p>
                )}
                {tournaments.map((t) => (
                  <article
                    key={t.id}
                    className="bg-white border border-[var(--border)] rounded-2xl p-4 md:py-[22px] md:px-6"
                  >
                    <div className="flex items-center justify-between gap-2 md:gap-3.5 flex-wrap pb-3 md:pb-4 border-b border-[var(--border)] mb-3.5 md:mb-[18px]">
                      <div className="flex items-center gap-2.5 md:gap-3.5 flex-wrap">
                        <span
                          dir="ltr"
                          className="font-mono-code text-[13px] md:text-sm font-medium text-[var(--ink)]"
                        >
                          {t.code}
                        </span>
                        <span className="text-xs md:text-[13px] text-[var(--muted2)]">
                          {t.startDate}
                        </span>
                      </div>
                      <span className={`px-2.5 md:px-3 py-1 md:py-[5px] rounded-full text-[11px] md:text-xs font-bold ${
                        t.statusLabel.includes('پیش‌نویس محلی')
                          ? 'bg-amber-50 text-amber-800'
                          : 'bg-[#2f63ff]/10 text-[var(--cobalt-dark)]'
                      }`}>
                        {t.statusLabel}
                      </span>
                    </div>

                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-5">
                      <div>
                        <h3 className="text-[14.5px] md:text-base font-extrabold mb-1 text-[var(--ink)]">
                          {t.title}
                        </h3>
                        <p className="text-xs md:text-[13px] text-[var(--muted2)]">
                          {t.meta}
                        </p>
                      </div>
                      <div className="text-[15px] md:text-base font-extrabold text-[var(--ink)] whitespace-nowrap">
                        {t.prize}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}
