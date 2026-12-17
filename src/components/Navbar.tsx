import React from 'react';
import { useApp } from '../context/AppContext';
import type { PageRoute } from '../types';

export function Navbar() {
  const { activePage, navigate, cartCount, openCart } = useApp();

  const handleLinkClick = (
    e: React.MouseEvent,
    page: PageRoute,
    sectionId?: string,
  ) => {
    e.preventDefault();
    navigate(page, sectionId);
  };

  const navItems: { page: PageRoute; label: string; mobileLabel: string }[] = [
    { page: 'home', label: 'صفحه اصلی', mobileLabel: 'صفحه اصلی' },
    { page: 'store', label: 'فروشگاه تجهیزات', mobileLabel: 'فروشگاه تجهیزات' },
    { page: 'ads', label: 'تبلیغات و تعرفه', mobileLabel: 'تبلیغات و تعرفه' },
    { page: 'account', label: 'حساب کاربری', mobileLabel: 'حساب کاربری' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/92 backdrop-blur-md border-b border-[var(--border)]">
      <div className="max-w-[1312px] mx-auto px-4 md:px-10 py-3 md:py-4 flex items-center justify-between gap-4 md:gap-6">
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home', 'top')}
          aria-label="Moein Gaming"
          className="inline-flex items-center gap-2 md:gap-2.5 shrink-0"
          dir="ltr"
        >
          <svg
            viewBox="0 0 48 32"
            aria-hidden="true"
            className="w-8 md:w-[38px] h-auto block"
          >
            <path
              fill="#111"
              d="M0 32V0h8.5l8.5 14.5L25.5 0H34v32h-7.5V12.5L17 28h-.1L7.5 12.5V32H0z"
            />
            <path fill="#2f63ff" d="M38 0h10v10H38zM38 14h10v18H38z" />
          </svg>
          <span className="font-mono-code font-medium text-xs md:text-[13px] tracking-[0.14em] text-[var(--ink)] whitespace-nowrap">
            MOEIN
          </span>
        </a>

        <nav aria-label="منوی اصلی" className="hidden md:block">
          <ul className="flex items-center gap-7 list-none">
            {navItems.map((item) => {
              const isActive = activePage === item.page;
              return (
                <li key={item.page}>
                  <a
                    href={`#${item.page}`}
                    onClick={(e) => handleLinkClick(e, item.page)}
                    className={`relative py-1 text-sm whitespace-nowrap transition-colors ${
                      isActive
                        ? 'text-[var(--ink)] font-bold'
                        : 'text-[var(--muted)] font-medium hover:text-[var(--ink)]'
                    }`}
                  >
                    {item.page === 'account' && activePage === 'account'
                      ? 'حساب کاربری و سفارش‌ها'
                      : item.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute right-0 left-0 -bottom-0.5 h-0.5 bg-[var(--cobalt)] rounded-full"
                      />
                    )}
                  </a>
                </li>
              );
            })}
            {activePage === 'home' && (
              <li>
                <a
                  href="#contact"
                  onClick={(e) => handleLinkClick(e, 'home', 'contact')}
                  className="relative py-1 text-sm font-medium text-[var(--muted)] hover:text-[var(--ink)] whitespace-nowrap transition-colors"
                >
                  تماس و ثبت‌نام
                </a>
              </li>
            )}
          </ul>
        </nav>

        <div className="shrink-0">
          {activePage === 'store' ? (
            <button
              type="button"
              onClick={openCart}
              className="inline-flex items-center gap-2.5 h-9 md:h-10 px-3.5 md:px-[18px] rounded-full border-[1.5px] border-[var(--ink)] bg-white text-[var(--ink)] text-xs md:text-[13px] font-semibold cursor-pointer transition-colors hover:bg-[var(--ink)] hover:text-white whitespace-nowrap"
            >
              <span>سبد خرید</span>
              <span className="inline-flex items-center justify-center min-w-[20px] md:min-w-[22px] h-5 md:h-[22px] px-1.5 rounded-full bg-[var(--cobalt)] text-white font-mono-code text-[11px] font-medium tabular-nums">
                {cartCount.toLocaleString('fa-IR')}
              </span>
            </button>
          ) : activePage === 'ads' ? (
            <a
              href="#order-builder"
              onClick={(e) => handleLinkClick(e, 'ads', 'order-builder')}
              className="inline-flex items-center justify-center h-[38px] md:h-[42px] px-4 md:px-[22px] rounded-full border-[1.5px] border-[var(--cobalt)] bg-[var(--cobalt)] text-white text-xs md:text-[13.5px] font-semibold transition-colors hover:bg-[var(--cobalt-dark)] hover:border-[var(--cobalt-dark)] whitespace-nowrap"
            >
              ساخت متن سفارش
            </a>
          ) : activePage === 'account' ? (
            <a
              href="#store"
              onClick={(e) => handleLinkClick(e, 'store')}
              className="inline-flex items-center justify-center h-9 md:h-10 px-3.5 md:px-[18px] rounded-full border-[1.5px] border-[var(--cobalt)] bg-[var(--cobalt)] text-white text-xs md:text-[13px] font-semibold transition-colors hover:bg-[var(--cobalt-dark)] hover:border-[var(--cobalt-dark)] whitespace-nowrap"
            >
              خرید تجهیزات جدید
            </a>
          ) : (
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, 'home', 'contact')}
              className="inline-flex items-center justify-center h-[38px] md:h-[42px] px-4 md:px-[22px] rounded-full border-[1.5px] border-[var(--cobalt)] bg-[var(--cobalt)] text-white text-xs md:text-[13.5px] font-semibold transition-colors hover:bg-[var(--cobalt-dark)] hover:border-[var(--cobalt-dark)] whitespace-nowrap"
            >
              ثبت‌نام تورنمنت
            </a>
          )}
        </div>
      </div>

      {/* Mobile horizontal nav bar matching the Stitch mobile templates */}
      <nav
        aria-label="منوی موبایل"
        className="flex md:hidden gap-2 overflow-x-auto px-4 pt-1 pb-3 no-scrollbar"
      >
        {navItems.map((item) => {
          const isActive = activePage === item.page;
          return (
            <a
              key={item.page}
              href={`#${item.page}`}
              onClick={(e) => handleLinkClick(e, item.page)}
              className={`flex-none text-[12.5px] font-semibold px-3 py-1.5 rounded-full border transition-colors whitespace-nowrap ${
                isActive
                  ? 'bg-[var(--ink)] text-white border-[var(--ink)]'
                  : 'bg-[var(--surface)] text-[var(--muted)] border-[var(--border)]'
              }`}
            >
              {item.mobileLabel}
            </a>
          );
        })}
      </nav>
    </header>
  );
}
