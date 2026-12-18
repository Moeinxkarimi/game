import React, { useEffect, useMemo, useState } from 'react';
import { AD_PLANS } from '../data/moeinData';
import { copyTextToClipboard } from '../utils/clipboard';

export function AdsPage() {
  const [selectedPlanPrice, setSelectedPlanPrice] = useState<number>(100000);
  const [brand, setBrand] = useState('');
  const [sender, setSender] = useState('');
  const [linksCount, setLinksCount] = useState<string>('1');
  const [publishTime, setPublishTime] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const [isCopying, setIsCopying] = useState(false);

  useEffect(() => {
    if (!copied && !copyFailed) return;
    const timeoutId = window.setTimeout(() => {
      setCopied(false);
      setCopyFailed(false);
    }, 3500);
    return () => window.clearTimeout(timeoutId);
  }, [copied, copyFailed]);

  const activePlan = useMemo(
    () => AD_PLANS.find((p) => p.price === selectedPlanPrice) ?? AD_PLANS[3],
    [selectedPlanPrice],
  );

  const parsedLinks = Number(linksCount);
  const numericLinks = Number.isFinite(parsedLinks)
    ? Math.max(0, Math.min(20, Math.trunc(parsedLinks)))
    : 0;
  const linksPrice = numericLinks * 20000;
  const totalPrice = activePlan.price + linksPrice;

  const orderText = useMemo(() => {
    const cleanBrand = brand.trim() || '—';
    const cleanSender = sender.trim() || '—';
    const cleanTime = publishTime.trim() || 'در اولین زمان آزاد';
    const cleanNotes = notes.trim() || 'ندارد';

    return [
      'سلام، درخواست ثبت تبلیغ در چنل Moein_x_karimi رو دارم:',
      `• نام برند/چنل: ${cleanBrand}`,
      `• آیدی سفارش‌دهنده: ${cleanSender}`,
      `• پکیج انتخابی: ${activePlan.label} (${activePlan.price.toLocaleString('fa-IR')} تومان)`,
      `• تعداد لینک روبیکا در بنر: ${numericLinks.toLocaleString('fa-IR')} عدد (${linksPrice.toLocaleString('fa-IR')} تومان)`,
      `• زمان پیشنهادی: ${cleanTime}`,
      `• مبلغ کل: ${totalPrice.toLocaleString('fa-IR')} تومان`,
      `• توضیحات/لینک بنر: ${cleanNotes}`,
    ].join('\n');
  }, [brand, sender, activePlan, numericLinks, linksPrice, publishTime, totalPrice, notes]);

  const handleCopy = async () => {
    if (isCopying) return;
    setIsCopying(true);
    setCopied(false);
    setCopyFailed(false);
    try {
      const success = await copyTextToClipboard(orderText);
      setCopied(success);
      setCopyFailed(!success);
    } catch {
      setCopied(false);
      setCopyFailed(true);
    } finally {
      setIsCopying(false);
    }
  };

  return (
    <div>
      {/* ADS HERO */}
      <section className="max-w-[1312px] mx-auto px-4 md:px-10 pt-6 pb-5 md:pt-[52px] md:pb-9 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] items-center gap-[18px] md:gap-8">
        <div>
          <div className="inline-flex items-center gap-1.5 md:gap-2 px-3 md:px-3.5 py-[5px] md:py-1.5 rounded-full bg-[#2f63ff]/8 text-[#1740c4] md:text-[var(--cobalt)] text-xs md:text-[13px] font-bold mb-2.5 md:mb-3.5">
            تعرفه رسمی تبلیغات چنل روبیکا
          </div>
          <h1 className="font-disp text-[36px] md:text-[clamp(40px,4.8vw,68px)] leading-[1.08] md:leading-[1.06] text-[var(--ink)] mb-2.5 md:mb-3.5 text-balance">
            تبلیغات پربازده در چنل{' '}
            <b className="font-normal text-[var(--cobalt)]">Moein_x_karimi</b>
          </h1>
          <p className="text-sm md:text-base leading-[1.75] md:leading-[1.8] text-[var(--muted)] max-w-[580px]">
            پکیج مورد نظر خود را انتخاب کنید، تعداد لینک‌های روبیکای بنر را مشخص کنید و متن آماده سفارش را با یک کلیک کپی کرده و برای ادمین تبلیغات ارسال کنید.
          </p>
        </div>

        <div className="bg-[#111] text-white rounded-[14px] md:rounded-2xl py-4 px-[18px] md:py-6 md:px-7 min-w-0 flex flex-col gap-1.5 md:gap-2.5">
          <span className="text-[11.5px] md:text-xs text-white/65">
            آدرس رسمی چنل در روبیکا:
          </span>
          <a
            href="https://rubika.ir/Moein_x_karimi"
            target="_blank"
            rel="noopener noreferrer"
            dir="ltr"
            className="font-mono-code text-[12.5px] md:text-[13.5px] text-[#82a2ff] text-right break-all hover:underline"
          >
            https://rubika.ir/Moein_x_karimi
          </a>
          <span className="text-[11.5px] md:text-xs text-white/65 mt-1 md:mt-1.5">
            ارتباط مستقیم با ادمین تبلیغات:
          </span>
          <a
            href="https://rubika.ir/Moeinx_ads"
            target="_blank"
            rel="noopener noreferrer"
            dir="ltr"
            className="font-mono-code text-[12.5px] md:text-[13.5px] text-[#82a2ff] text-right break-all hover:underline"
          >
            https://rubika.ir/Moeinx_ads
          </a>
        </div>
      </section>

      {/* PRICING & BUILDER */}
      <main id="pricing" className="max-w-[1312px] mx-auto px-4 md:px-10 pt-2 pb-12 md:pt-3 md:pb-[88px]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-1 md:gap-4 mb-3.5 md:mb-[22px]">
          <h2 className="font-disp text-[26px] md:text-[32px] text-[var(--ink)]">
            لیست قیمت تبلیغات
          </h2>
          <span className="text-[12.5px] md:text-[13.5px] text-[var(--muted2)]">
            برای انتخاب در فرم سفارش، روی هر پلن کلیک کنید
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-2.5 md:gap-[18px] mb-4 md:mb-6">
          {AD_PLANS.map((plan) => {
            const isSelected = selectedPlanPrice === plan.price;
            return (
              <article
                key={plan.id}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                onClick={() => setSelectedPlanPrice(plan.price)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setSelectedPlanPrice(plan.price);
                  }
                }}
                className={`rounded-[14px] md:rounded-2xl p-3.5 md:p-6 border-[1.5px] cursor-pointer transition-all duration-200 flex flex-col gap-1.5 md:gap-2.5 ${
                  plan.vip
                    ? `bg-[#111] text-white ${
                        isSelected
                          ? 'border-[var(--cobalt)] shadow-[0_0_0_3px_rgba(47,99,255,0.35)]'
                          : 'border-[#111] hover:border-[#9fb6ff] hover:-translate-y-0.5'
                      }`
                    : isSelected
                      ? 'bg-[#f9fbff] border-[var(--cobalt)] shadow-[0_0_0_2px_rgba(47,99,255,0.18)]'
                      : 'bg-white border-[var(--border)] hover:border-[#9fb6ff] hover:-translate-y-0.5'
                }`}
              >
                <div className="flex items-center justify-between gap-1.5 md:gap-2.5">
                  <span className="text-[14.5px] md:text-lg font-extrabold">
                    {plan.durationTitle}
                  </span>
                  <span
                    className={`text-[10px] md:text-[11px] font-bold px-[7px] md:px-2.5 py-[3px] md:py-1 rounded-full whitespace-nowrap ${
                      plan.vip
                        ? 'bg-[var(--cobalt)] text-white'
                        : 'bg-[#2f63ff]/10 text-[#1740c4] md:text-[var(--cobalt)]'
                    }`}
                  >
                    {plan.tag}
                  </span>
                </div>

                <div
                  className={`font-disp text-[26px] md:text-[38px] leading-[1.1] tabular-nums ${
                    plan.vip ? 'text-[#82a2ff]' : 'text-[var(--cobalt)]'
                  }`}
                >
                  {plan.price.toLocaleString('fa-IR')}{' '}
                  <span
                    className={`font-sans text-[11px] md:text-[13px] font-semibold mr-0.5 md:mr-1 ${
                      plan.vip ? 'text-white/70' : 'text-[var(--muted2)]'
                    }`}
                  >
                    تومان
                  </span>
                </div>

                <p
                  className={`text-[11.5px] md:text-[13px] leading-[1.55] ${
                    plan.vip ? 'text-white/72' : 'text-[var(--muted2)]'
                  }`}
                >
                  {plan.note}
                </p>
              </article>
            );
          })}
        </div>

        {/* LINK RULE */}
        <div className="bg-[var(--surface)] border border-[var(--border)] border-r-4 border-r-[var(--cobalt)] rounded-xl py-3.5 px-4 md:py-[18px] md:px-[22px] flex flex-col md:flex-row md:items-center justify-between gap-2.5 md:gap-5 mb-7 md:mb-12">
          <div>
            <strong className="block text-sm md:text-[15px] text-[var(--ink)] mb-1">
              قانون لینک‌های بنر (مخصوص روبیکا)
            </strong>
            <p className="text-[12.5px] md:text-[13.5px] text-[var(--muted)] leading-[1.7]">
              هر لینکی که به بنر تبلیغاتی شما اضافه شود{' '}
              <strong>۲۰,۰۰۰ تومان</strong> هزینه جداگانه دارد. توجه کنید هر پلتفرمی لینک آن قیمت جداگانه دارد و این تعرفه مخصوص لینک‌های روبیکاست.
            </p>
          </div>
          <span
            dir="ltr"
            className="self-start md:self-center font-mono-code text-xs md:text-sm font-medium py-1.5 px-3 md:py-2 md:px-4 rounded-full bg-[#111] text-white whitespace-nowrap shrink-0"
          >
            +20,000 TOMAN / LINK
          </span>
        </div>

        {/* ORDER BUILDER */}
        <section id="order-builder">
          <div className="mb-3.5 md:mb-[22px]">
            <h2 className="font-disp text-[26px] md:text-[32px] text-[var(--ink)]">
              ساخت متن آماده سفارش تبلیغات
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-[18px] md:gap-8 items-start">
            <form
              onSubmit={(e) => e.preventDefault()}
              className="bg-[var(--surface)] border border-[var(--border)] rounded-[16px] md:rounded-[18px] p-4 md:p-[30px]"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 mb-3 md:mb-4">
                <div className="flex flex-col gap-1.5 md:gap-2">
                  <label
                    htmlFor="adBrand"
                    className="text-[12.5px] md:text-[13px] font-semibold text-[var(--ink)]"
                  >
                    نام چنل / برند شما
                  </label>
                  <input
                    id="adBrand"
                    type="text"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    placeholder="مثلاً: فروشگاه گیم استور"
                    className="w-full bg-white border border-[#d4d8e4] rounded-[10px] px-3 md:px-3.5 py-2.5 md:py-[11px] text-[13.5px] md:text-sm text-[var(--ink)] outline-none focus:border-[var(--cobalt)] focus:ring-3 focus:ring-[#2f63ff]/12"
                  />
                </div>

                <div className="flex flex-col gap-1.5 md:gap-2">
                  <label
                    htmlFor="adSender"
                    className="text-[12.5px] md:text-[13px] font-semibold text-[var(--ink)]"
                  >
                    آیدی روبیکای شما
                  </label>
                  <input
                    id="adSender"
                    type="text"
                    value={sender}
                    onChange={(e) => setSender(e.target.value)}
                    placeholder="@YourID"
                    className="w-full bg-white border border-[#d4d8e4] rounded-[10px] px-3 md:px-3.5 py-2.5 md:py-[11px] text-[13.5px] md:text-sm text-[var(--ink)] outline-none focus:border-[var(--cobalt)] focus:ring-3 focus:ring-[#2f63ff]/12"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 mb-3 md:mb-4">
                <div className="flex flex-col gap-1.5 md:gap-2">
                  <label
                    htmlFor="adPlan"
                    className="text-[12.5px] md:text-[13px] font-semibold text-[var(--ink)]"
                  >
                    مدت زمان تبلیغ
                  </label>
                  <select
                    id="adPlan"
                    value={selectedPlanPrice}
                    onChange={(e) => setSelectedPlanPrice(Number(e.target.value))}
                    className="w-full bg-white border border-[#d4d8e4] rounded-[10px] px-3 md:px-3.5 py-2.5 md:py-[11px] text-[13.5px] md:text-sm text-[var(--ink)] outline-none focus:border-[var(--cobalt)] focus:ring-3 focus:ring-[#2f63ff]/12"
                  >
                    {AD_PLANS.map((plan) => (
                      <option key={plan.id} value={plan.price}>
                        {plan.label} — {plan.price.toLocaleString('fa-IR')} تومان
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5 md:gap-2">
                  <label
                    htmlFor="adLinks"
                    className="text-[12.5px] md:text-[13px] font-semibold text-[var(--ink)]"
                  >
                    تعداد لینک روبیکا در بنر (هر لینک ۲۰,۰۰۰ تومان)
                  </label>
                  <input
                    id="adLinks"
                    type="number"
                    min={0}
                    max={20}
                    step={1}
                    value={linksCount}
                    onChange={(e) => setLinksCount(e.target.value)}
                    onBlur={() => {
                      const parsed = Number(linksCount);
                      const normalized = Number.isFinite(parsed) ? Math.trunc(parsed) : 0;
                      setLinksCount(String(Math.max(0, Math.min(20, normalized))));
                    }}
                    className="w-full bg-white border border-[#d4d8e4] rounded-[10px] px-3 md:px-3.5 py-2.5 md:py-[11px] text-[13.5px] md:text-sm text-[var(--ink)] outline-none focus:border-[var(--cobalt)] focus:ring-3 focus:ring-[#2f63ff]/12 tabular-nums"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5 md:gap-2 mb-3 md:mb-4">
                <label
                  htmlFor="adTime"
                  className="text-[12.5px] md:text-[13px] font-semibold text-[var(--ink)]"
                >
                  ساعت یا تاریخ پیشنهادی انتشار
                </label>
                <input
                  id="adTime"
                  type="text"
                  value={publishTime}
                  onChange={(e) => setPublishTime(e.target.value)}
                  placeholder="مثلاً: امروز ساعت ۱۸"
                  className="w-full bg-white border border-[#d4d8e4] rounded-[10px] px-3 md:px-3.5 py-2.5 md:py-[11px] text-[13.5px] md:text-sm text-[var(--ink)] outline-none focus:border-[var(--cobalt)] focus:ring-3 focus:ring-[#2f63ff]/12"
                />
              </div>

              <div className="flex flex-col gap-1.5 md:gap-2">
                <label
                  htmlFor="adNotes"
                  className="text-[12.5px] md:text-[13px] font-semibold text-[var(--ink)]"
                >
                  توضیحات بنر یا لینک‌ها
                </label>
                <textarea
                  id="adNotes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="لینک چنل/پیج روبیکا یا توضیحات تکمیلی بنر را بنویسید..."
                  className="w-full bg-white border border-[#d4d8e4] rounded-[10px] px-3 md:px-3.5 py-2.5 md:py-[11px] text-[13.5px] md:text-sm text-[var(--ink)] outline-none min-h-[80px] md:min-h-[92px] resize-y focus:border-[var(--cobalt)] focus:ring-3 focus:ring-[#2f63ff]/12"
                />
              </div>
            </form>

            {/* STICKY PREVIEW CARD */}
            <div className="bg-[#111] text-white rounded-[16px] md:rounded-[18px] p-[18px] md:p-7 flex flex-col gap-3.5 md:gap-[18px] lg:sticky lg:top-[92px]">
              <div className="flex justify-between items-center gap-2.5 md:gap-3 flex-wrap pb-3 md:pb-4 border-b border-white/14">
                <div>
                  <div className="text-[11.5px] md:text-[12.5px] text-white/68">
                    مبلغ نهایی محاسبه‌شده (روبیکا)
                  </div>
                  <div className="font-disp text-[28px] md:text-[36px] leading-[1.1] text-[#82a2ff] tabular-nums">
                    {totalPrice.toLocaleString('fa-IR')} تومان
                  </div>
                </div>
                <span
                  dir="ltr"
                  className="font-mono-code text-[11.5px] md:text-xs text-white/65 tabular-nums"
                >
                  {(activePlan.price / 1000).toLocaleString('en-US')}k +{' '}
                  {numericLinks}×20k
                </span>
              </div>

              <div className="bg-white/6 border border-white/14 rounded-xl p-3.5 md:p-[18px] text-[12.5px] md:text-[13.5px] leading-[1.85] md:leading-[1.9] text-[#f3f5fa] whitespace-pre-line select-all">
                {orderText}
              </div>

              <div className="flex flex-col md:flex-row gap-2.5 md:gap-3">
                <button
                  type="button"
                  onClick={handleCopy}
                  disabled={isCopying}
                  className="flex-1 inline-flex disabled:opacity-60 disabled:cursor-wait items-center justify-center h-[42px] px-5 rounded-full border-[1.5px] border-[var(--cobalt)] bg-[var(--cobalt)] text-white text-[13px] md:text-[13.5px] font-semibold cursor-pointer transition-colors hover:bg-[var(--cobalt-dark)] hover:border-[var(--cobalt-dark)] whitespace-nowrap"
                >
                  {isCopying ? 'در حال کپی…' : 'کپی متن سفارش'}
                </button>
                <a
                  href="https://rubika.ir/Moeinx_ads"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center h-[42px] px-5 rounded-full border-[1.5px] border-white/55 bg-transparent text-white text-[13px] md:text-[13.5px] font-semibold transition-colors hover:bg-white/10 whitespace-nowrap"
                >
                  ارسال به Moeinx_ads
                </a>
              </div>

              {copied && (
                <div role="status" className="text-[12.5px] md:text-[13px] text-[#6ee7b7] font-semibold text-center">
                  متن سفارش کپی شد! حالا آن را در روبیکا برای Moeinx_ads بفرستید.
                </div>
              )}
              {copyFailed && (
                <div role="status" className="text-[12.5px] md:text-[13px] text-[#fbbf24] font-semibold text-center">
                  کپی خودکار ممکن نشد؛ متن داخل کادر بالا را انتخاب و کپی کنید.
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
