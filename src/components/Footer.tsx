import React from 'react';
import { useApp } from '../context/AppContext';

export function Footer() {
  const { activePage } = useApp();

  const year = new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
    year: 'numeric',
  }).format(new Date());

  const brand =
    activePage === 'ads' ? 'MOEIN_X_KARIMI // ADS' : 'MOEIN GAMING';

  const copy =
    activePage === 'store'
      ? `© ${year} معین گیمینگ — فروشگاه رسمی تجهیزات ای‌اسپورت'
      : activePage === 'ads'
        ? `© ${year} معین گیمینگ — بخش تبلیغات رسمی روبیکا'
        : activePage === 'account'
          ? `© ${year} معین گیمینگ — پنل کاربری و پیگیری سفارش‌ها'
          : `© ${year} معین گیمینگ — تمامی حقوق محفوظ است.`;

  return (
    <footer className="bg-[var(--ink)] text-white py-6 md:py-8 px-4 md:px-10">
      <div className="max-w-[1312px] mx-auto flex flex-col md:flex-row justify-between items-center gap-2 md:gap-5 text-center">
        <div
          className="font-mono-code text-xs md:text-[13px] tracking-[0.12em]"
          dir="ltr"
        >
          {brand}
        </div>
        <p className="text-xs md:text-[13px] text-white/60">{copy}</p>
      </div>
    </footer>
  );
}
