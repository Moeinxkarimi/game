import React, { useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../data/moeinData';
import { SafeImage } from './SafeImage';

export function CartDrawer() {
  const {
    cart,
    cartTotal,
    isCartOpen,
    closeCart,
    updateCartQty,
    checkoutCart,
    navigate,
  } = useApp();
  const [lastOrderId, setLastOrderId] = useState<string | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isCartOpen) return;
    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeCart();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      if (previouslyFocused?.isConnected) previouslyFocused.focus();
    };
  }, [isCartOpen, closeCart]);

  const entries = Object.entries(cart);

  const handleCheckout = () => {
    const orderId = checkoutCart();
    if (orderId) {
      setLastOrderId(orderId);
    }
  };

  const handleClose = () => {
    setLastOrderId(null);
    closeCart();
  };

  return (
    <>
      <div
        onClick={handleClose}
        aria-hidden="true"
        className={`fixed inset-0 z-80 bg-[#111111]/45 transition-opacity duration-200 ${
          isCartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="سبد خرید"
        aria-hidden={!isCartOpen}
        inert={!isCartOpen}
        tabIndex={-1}
        onKeyDown={(event) => {
          if (event.key !== 'Tab') return;
          const focusable = event.currentTarget.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
          );
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          if (!first || !last) return;
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }}
        className={`fixed top-0 left-0 bottom-0 z-90 w-screen max-w-[390px] md:max-w-[420px] bg-white shadow-[12px_0_40px_rgba(0,0,0,0.18)] flex flex-col transition-transform duration-300 ease-out ${
          isCartOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="px-4 md:px-6 py-[18px] md:py-[22px] border-b border-[var(--border)] flex items-center justify-between">
          <h3 className="text-[17px] md:text-lg font-extrabold text-[var(--ink)]">
            سبد خرید شما
          </h3>
          <button
            type="button"
            onClick={handleClose}
            ref={closeButtonRef}
            aria-label="بستن"
            className="w-[34px] h-[34px] rounded-full border border-[var(--border)] bg-white text-lg cursor-pointer grid place-items-center text-[var(--ink)] hover:border-[var(--ink)] transition-colors"
          >
            ×
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 md:p-6 flex flex-col gap-3.5 md:gap-4">
          {entries.length === 0 ? (
            <p className="text-[var(--muted2)] text-sm">
              سبد خرید شما هنوز خالی است.
            </p>
          ) : (
            entries.map(([id, qty]) => {
              const p = PRODUCTS.find((item) => item.id === id);
              if (!p) return null;
              return (
                <div
                  key={id}
                  className="flex gap-3 md:gap-3.5 items-center pb-3.5 md:pb-4 border-b border-[var(--border)]"
                >
                  <SafeImage
                    src={p.img}
                    alt={p.title}
                    className="w-14 h-[46px] md:w-16 md:h-[52px] object-cover rounded-lg bg-[#f3f5fa] shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-[13.5px] md:text-sm font-bold text-[var(--ink)] mb-1 truncate">
                      {p.title}
                    </div>
                    <div className="text-xs md:text-[13px] text-[var(--cobalt)] font-semibold tabular-nums">
                      {(p.price * qty).toLocaleString('fa-IR')} تومان
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-2 border border-[var(--border)] rounded-full py-[3px] px-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => updateCartQty(id, -1)}
                      aria-label="کاهش تعداد"
                      className="border-0 bg-transparent text-[15px] font-bold cursor-pointer px-1 text-[var(--ink)]"
                    >
                      −
                    </button>
                    <span className="text-sm font-semibold tabular-nums" aria-live="polite">
                      {qty.toLocaleString('fa-IR')}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateCartQty(id, 1)}
                      aria-label="افزایش تعداد"
                      disabled={qty >= 99}
                      className="border-0 bg-transparent text-[15px] font-bold cursor-pointer px-1 text-[var(--ink)] disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      +
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="p-4 md:px-6 md:py-5 border-t border-[var(--border)] bg-[var(--surface)]">
          <div className="flex justify-between items-center mb-3.5 md:mb-4 text-[14.5px] md:text-[15px] font-bold text-[var(--ink)]">
            <span>جمع کل</span>
            <span className="tabular-nums">
              {cartTotal.toLocaleString('fa-IR')} تومان
            </span>
          </div>

          <button
            type="button"
            onClick={handleCheckout}
            disabled={entries.length === 0}
            className="w-full inline-flex items-center justify-center h-10 px-5 rounded-full border-[1.5px] border-[var(--cobalt)] bg-[var(--cobalt)] text-white text-[13px] font-semibold cursor-pointer transition-colors hover:bg-[var(--cobalt-dark)] hover:border-[var(--cobalt-dark)] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            ثبت سفارش آزمایشی
          </button>

          <p className="mt-2 text-[10.5px] leading-5 text-[var(--muted2)] text-center">
            این نسخه آزمایشی است؛ سفارش فقط در همین مرورگر ذخیره می‌شود و پرداخت یا ارسال واقعی انجام نمی‌شود.
          </p>

          {lastOrderId && (
            <div className="mt-2.5 md:mt-3 p-2.5 md:p-3 rounded-[10px] bg-[#2f63ff]/10 text-[var(--cobalt-dark)] text-xs md:text-[13px] font-semibold text-center space-y-2">
              <p>
                پیش‌نویس سفارش آزمایشی با کد{' '}
                <span className="font-mono-code" dir="ltr">
                  {lastOrderId}
                </span>{' '}
                در این مرورگر ذخیره شد.
              </p>
              <button
                type="button"
                onClick={() => {
                  setLastOrderId(null);
                  navigate('account');
                }}
                className="underline font-bold cursor-pointer bg-transparent border-0 text-[var(--cobalt-dark)]"
              >
                مشاهده در پنل حساب کاربری
              </button>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
