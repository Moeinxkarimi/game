import React, { useMemo, useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import { useApp } from '../context/AppContext';
import { IMAGES, PRODUCTS } from '../data/moeinData';
import type { ProductCategory } from '../types';

const CATEGORIES: { key: ProductCategory; label: string }[] = [
  { key: 'all', label: 'همه محصولات' },
  { key: 'keyboard', label: 'کیبورد مکانیکی' },
  { key: 'mouse', label: 'ماوس گیمینگ' },
  { key: 'headset', label: 'هدست و صدا' },
  { key: 'monitor', label: 'مانیتور' },
];

export function StorePage() {
  const { cart, addToCart } = useApp();
  const [activeCat, setActiveCat] = useState<ProductCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'asc' | 'desc'>('featured');

  const filteredProducts = useMemo(() => {
    let list = PRODUCTS.filter((p) => !p.hiddenFromGrid);
    if (activeCat !== 'all') {
      list = list.filter((p) => p.cat === activeCat);
    }
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.spec.toLowerCase().includes(q) ||
          p.desc.toLowerCase().includes(q),
      );
    }
    if (sortBy === 'asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [activeCat, searchQuery, sortBy]);

  const isBundleAdded = Boolean(cart['pro-kit']);

  return (
    <div>
      {/* STORE HERO */}
      <section className="max-w-[1312px] mx-auto px-4 md:px-10 pt-6 pb-6 md:pt-14 md:pb-11 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-5 md:gap-12 items-center">
        <div>
          <p className="text-[13px] md:text-sm font-bold text-[var(--cobalt)] mb-2 md:mb-2.5">
            فروشگاه رسمی تجهیزات معین
          </p>
          <h1 className="font-disp text-[38px] md:text-[clamp(42px,5vw,74px)] leading-[1.08] md:leading-[1.05] text-[var(--ink)] mb-3 md:mb-[18px] text-balance">
            سخت‌افزار آماده رقابت، ساخته‌شده برای پیروزی
          </h1>
          <p className="text-[14.5px] md:text-base leading-[1.75] md:leading-[1.8] text-[var(--muted)] max-w-[540px] mb-4 md:mb-7">
            تمامی تجهیزات گیمینگ فروشگاه معین مستقیماً برای پاسخ‌گویی سریع، تاخیر نزدیک به صفر و دوام در تورنمنت‌های سنگین انتخاب و بررسی شده‌اند.
          </p>

          <div className="flex flex-col md:flex-row md:flex-wrap gap-2.5 md:gap-5 pt-3.5 md:pt-5 border-t border-[var(--line)]">
            <div className="flex items-center gap-2 text-[12.5px] md:text-[13px] font-medium text-[var(--ink)]">
              <span className="w-[7px] h-[7px] md:w-2 md:h-2 rounded-full bg-[var(--cobalt)] shrink-0" />
              <span>ارسال فوری تهران و سراسر کشور</span>
            </div>
            <div className="flex items-center gap-2 text-[12.5px] md:text-[13px] font-medium text-[var(--ink)]">
              <span className="w-[7px] h-[7px] md:w-2 md:h-2 rounded-full bg-[var(--cobalt)] shrink-0" />
              <span>۱۸ ماه گارانتی تعویض معین</span>
            </div>
            <div className="flex items-center gap-2 text-[12.5px] md:text-[13px] font-medium text-[var(--ink)]">
              <span className="w-[7px] h-[7px] md:w-2 md:h-2 rounded-full bg-[var(--cobalt)] shrink-0" />
              <span>تضمین اصالت کالا</span>
            </div>
          </div>
        </div>

        <article className="relative bg-[#111] text-white rounded-[16px] md:rounded-[18px] overflow-hidden p-5 md:p-7 flex flex-col justify-between min-h-[260px] md:min-h-[320px] border border-[#222]">
          <SafeImage
            src={IMAGES.gamingStudio}
            alt="پکیج تجهیزات کامل گیمینگ معین"
            className="absolute inset-0 w-full h-full object-cover opacity-38 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, rgba(17,17,17,0.35) 0%, rgba(17,17,17,0.92) 70%, #111 100%)',
            }}
          />

          <div className="relative z-10 flex justify-between items-center gap-2 md:gap-3">
            <span className="inline-flex items-center px-2.5 md:px-3 py-1 md:py-1.5 rounded-full bg-[var(--cobalt)] text-white text-[11px] md:text-xs font-semibold">
              پیشنهاد ویژه تورنمنت
            </span>
            <span className="font-mono-code text-[10.5px] md:text-[11px] text-white/70 tracking-[0.06em] md:tracking-[0.08em]">
              PRO-KIT // 2026
            </span>
          </div>

          <div className="relative z-10 mt-7 md:mt-12">
            <h2 className="font-disp text-[26px] md:text-[32px] leading-[1.15] mb-1.5 md:mb-2">
              پکیج کامل رقابت معین
            </h2>
            <p className="text-[13px] md:text-[13.5px] leading-[1.7] text-white/78 mb-4 md:mb-5">
              ترکیب کیبورد مکانیکی ۶۵٪، ماوس فوق‌سبک ۳۹ گرمی و هدست بی‌سیم تاخیرصفر با ۱۵٪ تخفیف پکیج.
            </p>
            <div className="flex items-center justify-between gap-3 md:gap-4 flex-wrap">
              <div className="text-base md:text-lg font-extrabold text-white tabular-nums">
                <small className="block text-[11.5px] md:text-xs font-normal text-white/60 line-through">
                  ۲۹,۸۰۰,۰۰۰ تومان
                </small>
                ۲۵,۳۰۰,۰۰۰ تومان
              </div>
              <button
                type="button"
                onClick={() => addToCart('pro-kit')}
                disabled={cart['pro-kit'] >= 99}
                className="inline-flex disabled:opacity-50 disabled:cursor-not-allowed items-center justify-center h-[38px] md:h-10 px-[18px] md:px-5 rounded-full border-[1.5px] border-[var(--cobalt)] bg-[var(--cobalt)] text-white text-[12.5px] md:text-[13px] font-semibold cursor-pointer transition-colors hover:bg-[var(--cobalt-dark)] hover:border-[var(--cobalt-dark)] whitespace-nowrap"
              >
                {isBundleAdded ? 'در سبد خرید ✓' : 'افزودن پکیج به سبد'}
              </button>
            </div>
          </div>
        </article>
      </section>

      <div role="note" className="max-w-[1312px] mx-auto px-4 md:px-10">
        <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs md:text-sm leading-6 text-amber-900">
          این فروشگاه در حال حاضر پیش‌نمایش است؛ قیمت و موجودی محصولات نمونه‌اند و پرداخت یا ارسال آنلاین هنوز فعال نیست.
        </p>
      </div>

      {/* CONTROLS */}
      <section id="catalog" className="max-w-[1312px] mx-auto px-4 md:px-10 pt-0 pb-5 md:pt-3 md:pb-7">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 p-3.5 md:px-5 md:py-[18px] bg-[var(--surface)] border border-[var(--border)] rounded-[14px]">
          <div className="flex items-center gap-2 overflow-x-auto md:flex-wrap no-scrollbar pb-0.5 md:pb-0">
            {CATEGORIES.map((cat) => {
              const active = activeCat === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setActiveCat(cat.key)}
                  aria-pressed={active}
                  className={`flex-none border rounded-full px-3.5 md:px-4 py-[7px] md:py-2 text-[12.5px] md:text-[13px] font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                    active
                      ? 'border-[var(--cobalt)] bg-[var(--cobalt)] text-white'
                      : 'border-[var(--border)] bg-white text-[var(--muted)] hover:border-[var(--cobalt)] hover:bg-[var(--cobalt)] hover:text-white'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-[1fr_auto] md:flex items-center gap-2 md:gap-2.5">
            <input
              type="search"
              aria-label="جستجو در تجهیزات"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="جستجو در تجهیزات..."
              className="h-[38px] min-w-0 md:min-w-[220px] w-full px-3 md:px-3.5 rounded-[10px] border border-[#d4d8e4] bg-white text-[13px] text-[var(--ink)] outline-none focus:border-[var(--cobalt)] focus:ring-3 focus:ring-[#2f63ff]/12"
            />
            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as 'featured' | 'asc' | 'desc')
              }
              aria-label="مرتب‌سازی"
              className="h-[38px] px-2.5 md:px-3 rounded-[10px] border border-[#d4d8e4] bg-white text-[12.5px] md:text-[13px] text-[var(--ink)] outline-none cursor-pointer"
            >
              <option value="featured">پیشنهاد معین</option>
              <option value="asc">ارزان‌ترین</option>
              <option value="desc">گران‌ترین</option>
            </select>
          </div>
        </div>
      </section>

      {/* PRODUCT GRID */}
      <main className="max-w-[1312px] mx-auto px-4 md:px-10 pb-12 md:pb-[88px]">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {filteredProducts.map((p) => {
              const inCart = Boolean(cart[p.id]);
              return (
                <article
                  key={p.id}
                  className="group bg-white border border-[var(--border)] rounded-2xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-[3px] hover:border-[#c4cde4] hover:shadow-[0_14px_30px_rgba(17,17,17,0.06)]"
                >
                  <div className="relative aspect-[16/10] md:aspect-[4/3] bg-[#f3f5fa] overflow-hidden">
                    <SafeImage
                      src={p.img}
                      alt={p.title}
                      className="w-full h-full object-cover block transition-transform duration-400 group-hover:scale-[1.04]"
                    />
                    <span
                      className={`absolute top-3 md:top-3.5 right-3 md:right-3.5 px-2.5 md:px-[11px] py-1 md:py-[5px] rounded-full text-[11px] font-semibold text-white backdrop-blur-md ${
                        p.tagCobalt ? 'bg-[var(--cobalt)]' : 'bg-[#111111]/84'
                      }`}
                    >
                      {p.tag}
                    </span>
                  </div>

                  <div className="px-[18px] pt-4 pb-[18px] md:px-[22px] md:pt-5 md:pb-[22px] flex flex-col flex-1">
                    <div
                      className="font-mono-code text-[10.5px] md:text-[11px] text-[var(--cobalt)] tracking-[0.04em] mb-1.5 text-right"
                      dir="ltr"
                    >
                      {p.spec}
                    </div>
                    <h2 className="text-[16.5px] md:text-lg font-extrabold text-[var(--ink)] leading-[1.35] mb-1.5 md:mb-2">
                      {p.title}
                    </h2>
                    <p className="text-[13px] md:text-[13.5px] leading-[1.7] text-[var(--muted2)] mb-3.5 md:mb-5 flex-1">
                      {p.desc}
                    </p>

                    <div className="flex items-center justify-between gap-2.5 md:gap-3 pt-3 md:pt-4 border-t border-[var(--border)]">
                      <div className="text-base md:text-[17px] font-extrabold text-[var(--ink)] tabular-nums">
                        {p.price.toLocaleString('fa-IR')}
                        <span className="text-[11.5px] md:text-xs font-medium text-[var(--muted2)] mr-1">
                          تومان
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => addToCart(p.id)}
                        disabled={cart[p.id] >= 99}
                        aria-label={cart[p.id] >= 99 ? 'حداکثر تعداد در سبد خرید' : `افزودن ${p.title} به سبد خرید`}
                        className={`h-9 disabled:opacity-50 disabled:cursor-not-allowed md:h-[38px] px-3.5 md:px-4 rounded-full border-[1.5px] border-[var(--cobalt)] text-xs md:text-[12.5px] font-bold cursor-pointer transition-colors whitespace-nowrap ${
                          inCart
                            ? 'bg-[var(--cobalt)] text-white'
                            : 'bg-transparent text-[var(--cobalt)] hover:bg-[var(--cobalt)] hover:text-white'
                        }`}
                      >
                        {inCart ? 'در سبد خرید ✓' : 'افزودن به سبد'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-10 md:py-16 px-4 text-[var(--muted2)] text-sm md:text-[15px]">
            محصولی با این فیلتر پیدا نشد. فیلترها را تغییر دهید.
          </div>
        )}
      </main>
    </div>
  );
}
