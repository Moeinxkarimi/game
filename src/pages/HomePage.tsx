import React, { useState } from 'react';
import { Globe3D } from '../components/Globe3D';
import { SafeImage } from '../components/SafeImage';
import { useApp } from '../context/AppContext';
import { HOME_STATS, IMAGES } from '../data/moeinData';
import { copyTextToClipboard } from '../utils/clipboard';

const TOPICS = [
  'ثبت‌نام تورنمنت',
  'رزرو استودیو',
  'پشتیبانی سرور',
  'اسپانسرشیپ',
];

export function HomePage() {
  const { navigate, registerTournamentFromContact } = useApp();
  const [selectedTopic, setSelectedTopic] = useState('ثبت‌نام تورنمنت');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [game, setGame] = useState('Valorant');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submissionNotice, setSubmissionNotice] = useState('');
  const [preparedRequest, setPreparedRequest] = useState('');
  const [isPreparingRequest, setIsPreparingRequest] = useState(false);
  const [registeredTournamentRequest, setRegisteredTournamentRequest] = useState('');

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isPreparingRequest || !name.trim() || !contact.trim()) return;
    setIsPreparingRequest(true);

    const requestText = [
      'سلام، برای دریافت خدمات Moein Gaming درخواست دارم:',
      `موضوع: ${selectedTopic}`,
      `نام/گیمرتگ: ${name.trim()}`,
      `راه ارتباطی: ${contact.trim()}`,
      `بازی اصلی: ${game}`,
      `توضیحات: ${message.trim() || 'ندارد'}`,
    ].join('\n');

    setPreparedRequest(requestText);
    if (selectedTopic === 'ثبت‌نام تورنمنت') {
      if (registeredTournamentRequest !== requestText) {
        registerTournamentFromContact({
          topic: selectedTopic,
          name: name.trim(),
          contact: contact.trim(),
          game,
          notes: message.trim(),
        });
        setRegisteredTournamentRequest(requestText);
      }
      setSubmitted(true);
    } else {
      setSubmitted(false);
    }

    try {
      const copied = await copyTextToClipboard(requestText);
      setSubmissionNotice(
        copied
          ? 'متن درخواست کپی شد. برای ارسال واقعی و دریافت تایید، آن را برای ادمین روبیکا بفرستید.'
          : 'کپی خودکار انجام نشد؛ متن آماده را از کادر زیر انتخاب و کپی کنید، سپس برای ادمین روبیکا بفرستید.',
      );
    } catch {
      setSubmissionNotice('کپی خودکار در این مرورگر در دسترس نیست؛ متن آماده را از کادر زیر انتخاب و کپی کنید.');
    } finally {
      setIsPreparingRequest(false);
    }
  };

  return (
    <div>
      {/* HERO */}
      <section
        id="top"
        className="max-w-[1312px] mx-auto px-4 md:px-10 pt-6 pb-8 md:pt-14 md:pb-[72px] grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-6 md:gap-12 items-center"
      >
        <div>
          <div className="inline-flex items-center gap-2 px-3 md:px-3.5 py-1.5 rounded-full bg-[#2f63ff]/8 text-[#1740c4] md:text-[var(--cobalt)] text-xs md:text-[13px] font-bold mb-3 md:mb-[18px]">
            <span className="w-1.5 h-1.5 md:w-[7px] md:h-[7px] rounded-full bg-[var(--cobalt)]" />
            <span>چنل رسمی روبیکا · Moein_x_karimi</span>
          </div>

          <h1 className="font-disp text-[44px] md:text-[clamp(52px,6vw,88px)] leading-[1.05] md:leading-[1.02] text-[var(--ink)] mb-3 md:mb-5 text-balance">
            هر مرحله از نبرد <b className="font-normal text-[var(--cobalt)]">با معین</b>
          </h1>

          <p className="text-[14.5px] md:text-[17px] leading-[1.75] md:leading-[1.8] text-[var(--muted)] max-w-[500px] mb-5 md:mb-7">
            چنل رسمی گیمینگ معین کریمی در روبیکا؛ تورنمنت‌های حرفه‌ای، سرورهای پرسرعت، تجهیزات گیمینگ و تبلیغات پربازده زیر یک پرچم.
          </p>

          <div className="flex gap-2.5 md:gap-3.5 flex-wrap">
            <a
              href="https://rubika.ir/Moein_x_karimi"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 md:flex-none min-w-[140px] inline-flex items-center justify-center h-10 md:h-[42px] px-4 md:px-[22px] rounded-full border-[1.5px] border-[var(--cobalt)] bg-[var(--cobalt)] text-white text-[13px] md:text-[13.5px] font-semibold transition-colors hover:bg-[var(--cobalt-dark)] hover:border-[var(--cobalt-dark)] whitespace-nowrap"
            >
              عضویت در چنل روبیکا
            </a>
            <button
              type="button"
              onClick={() => navigate('ads')}
              className="flex-1 md:flex-none min-w-[140px] inline-flex items-center justify-center h-10 md:h-[42px] px-4 md:px-[22px] rounded-full border-[1.5px] border-[var(--cobalt)] bg-transparent text-[var(--cobalt)] text-[13px] md:text-[13.5px] font-semibold transition-colors hover:bg-[var(--cobalt)] hover:text-white cursor-pointer whitespace-nowrap"
            >
              تعرفه تبلیغات
            </button>
          </div>
        </div>

        <Globe3D />
      </section>

      {/* STATS & ABOUT */}
      <section
        id="about"
        className="bg-white py-9 md:py-[88px] px-4 md:px-10 border-t border-[var(--border)]"
      >
        <div className="max-w-[1312px] mx-auto grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-7 md:gap-16 items-start">
          <div className="flex flex-col gap-4 md:gap-7">
            <div className="w-full max-w-[520px] aspect-video rounded-[14px] overflow-hidden bg-[#0e1526] border border-[var(--border)]">
              <SafeImage
                src={IMAGES.gamingStudio}
                alt="استودیو گیمینگ معین"
                className="w-full h-full object-cover block"
              />
            </div>

            <h2 className="font-disp text-[34px] md:text-[clamp(42px,4.5vw,66px)] leading-[1.1] md:leading-[1.08] text-[var(--ink)]">
              ما بازی نمی‌کنیم.
              <br />
              ما قهرمان می‌سازیم.
            </h2>

            <div className="max-w-[500px] text-sm md:text-base leading-[1.8] md:leading-[1.85] text-[var(--muted)] space-y-2.5 md:space-y-3.5">
              <p>
                با حضور همه امکانات گیمینگ زیر یک سقف، مسیر حرفه‌ای شدن شما دقیقاً همان‌طور که می‌خواهید پیش می‌رود.
              </p>
              <p>
                از سرورهای اختصاصی با پینگ پایین تا لیگ‌های فصلی، استودیوی تولید محتوا و کوچینگ تخصصی؛ شبکه معین همیشه پشت تیم شماست.
              </p>
            </div>

            <div className="flex gap-5 md:gap-6 mt-1 md:mt-2">
              <a
                href="#services"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-[var(--ink)] font-bold text-[13.5px] md:text-[14.5px] underline underline-offset-[0.35em] decoration-[1.5px] hover:text-[var(--cobalt)] transition-colors"
              >
                خدمات ما
              </a>
              <button
                type="button"
                onClick={() => navigate('store')}
                className="text-[var(--ink)] font-bold text-[13.5px] md:text-[14.5px] underline underline-offset-[0.35em] decoration-[1.5px] hover:text-[var(--cobalt)] transition-colors cursor-pointer bg-transparent border-0"
              >
                فروشگاه تجهیزات
              </button>
            </div>
          </div>

          <div className="mb-2 text-[11px] md:text-xs text-[var(--muted2)]">
            آمار نمونه برای پیش‌نمایش طراحی سایت
          </div>
          <ul className="list-none border-t border-[var(--line)]">
            {HOME_STATS.map((stat) => (
              <li
                key={stat.label}
                className="flex items-baseline justify-between gap-3 md:gap-5 py-4 md:py-6 border-b border-[var(--line)]"
              >
                <span className="text-[13.5px] md:text-[15px] text-[var(--muted)] font-medium">
                  {stat.label}
                </span>
                <span
                  className="font-disp text-[32px] md:text-[clamp(40px,4vw,56px)] leading-none text-[var(--cobalt)] tabular-nums whitespace-nowrap"
                  dir="ltr"
                >
                  {stat.value}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SERVICES SHOWCASE */}
      <section
        id="services"
        className="relative bg-[#111] text-white overflow-hidden py-10 pb-12 md:py-[88px] md:pb-24 px-4 md:px-10"
      >
        <SafeImage
          src={IMAGES.esportsArena}
          alt="استیج مسابقات ای‌اسپورت معین گیمینگ"
          className="absolute inset-0 w-full h-[260px] md:h-[420px] object-cover opacity-35 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(17,17,17,0.45) 0%, rgba(17,17,17,0.94) 260px, #111 380px)',
          }}
        />

        <div className="relative z-10 max-w-[1312px] mx-auto">
          <div className="flex items-end justify-between gap-4 md:gap-8 flex-wrap mb-6 md:mb-12">
            <div>
              <p className="text-[13px] md:text-sm font-bold text-[#6d93ff] mb-1.5 md:mb-2.5">
                اکوسیستم معین گیمینگ
              </p>
              <h2 className="font-disp text-[32px] md:text-[clamp(38px,4.4vw,60px)] leading-[1.1] md:leading-[1.08]">
                هر آنچه یک گیمر حرفه‌ای نیاز دارد.
                <br />
                <b className="font-normal text-[var(--cobalt)]">در یک مجموعه.</b>
              </h2>
            </div>
            <p className="max-w-[420px] text-[13.5px] md:text-[15px] leading-[1.75] md:leading-[1.8] text-white/72">
              یک پروفایل واحد، مچ‌میکینگ عادلانه، سرورهای ضدتقلب و دسترسی مستقیم به استودیو و تجهیزات مسابقات.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-3.5 md:gap-5">
            <article className="md:col-span-3 lg:col-span-2 bg-white/4 border border-white/12 rounded-[14px] md:rounded-2xl p-[18px] md:p-7 flex flex-col gap-2.5 md:gap-3.5 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--cobalt)] hover:bg-[#2f63ff]/8">
              <svg
                viewBox="0 0 38 38"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-[30px] h-[30px] md:w-9 md:h-9 fill-none stroke-[#6d93ff] stroke-[1.6]"
              >
                <rect x="6" y="7" width="26" height="8" rx="2" />
                <rect x="6" y="21" width="26" height="8" rx="2" />
                <circle cx="11" cy="11" r="1.2" />
                <circle cx="11" cy="25" r="1.2" />
                <path d="M22 11h6M22 25h6" />
              </svg>
              <h3 className="font-disp text-[22px] md:text-[26px] leading-[1.15] text-white">
                سرورهای اختصاصی
              </h3>
              <p className="text-[13px] md:text-sm leading-[1.7] md:leading-[1.75] text-white/72">
                سرورهای پرسرعت با پینگ پایین و سیستم ضدتقلب پیشرفته برای مسابقات بدون لگ و تاخیر.
              </p>
            </article>

            <article className="md:col-span-3 lg:col-span-2 bg-white/4 border border-white/12 rounded-[14px] md:rounded-2xl p-[18px] md:p-7 flex flex-col gap-2.5 md:gap-3.5 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--cobalt)] hover:bg-[#2f63ff]/8">
              <svg
                viewBox="0 0 38 38"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-[30px] h-[30px] md:w-9 md:h-9 fill-none stroke-[#6d93ff] stroke-[1.6]"
              >
                <path d="M11 6h16v9a8 8 0 0 1-16 0V6z" />
                <path d="M11 9H6v4a5 5 0 0 0 5 5M27 9h5v4a5 5 0 0 1-5 5M19 23v7M13 30h12" />
              </svg>
              <h3 className="font-disp text-[22px] md:text-[26px] leading-[1.15] text-white">
                لیگ و تورنمنت
              </h3>
              <p className="text-[13px] md:text-sm leading-[1.7] md:leading-[1.75] text-white/72">
                برگزاری لیگ‌های فصلی، جدول امتیازات زنده و جوایز نقدی ویژه تیم‌ها و بازیکنان برتر.
              </p>
            </article>

            <article className="md:col-span-3 lg:col-span-2 bg-white/4 border border-white/12 rounded-[14px] md:rounded-2xl p-[18px] md:p-7 flex flex-col gap-2.5 md:gap-3.5 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--cobalt)] hover:bg-[#2f63ff]/8">
              <svg
                viewBox="0 0 38 38"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-[30px] h-[30px] md:w-9 md:h-9 fill-none stroke-[#6d93ff] stroke-[1.6]"
              >
                <rect x="4" y="10" width="21" height="18" rx="3" />
                <path d="M25 16l9-5v16l-9-5z" />
              </svg>
              <h3 className="font-disp text-[22px] md:text-[26px] leading-[1.15] text-white">
                استودیو استریم
              </h3>
              <p className="text-[13px] md:text-sm leading-[1.7] md:leading-[1.75] text-white/72">
                تجهیزات حرفه‌ای پخش زنده، نورپردازی سینمایی و تدوین محتوای گیمینگ برای تولیدکنندگان محتوا.
              </p>
            </article>

            <article className="md:col-span-3 bg-white/4 border border-white/12 rounded-[14px] md:rounded-2xl p-[18px] md:p-7 flex flex-col gap-2.5 md:gap-3.5 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--cobalt)] hover:bg-[#2f63ff]/8">
              <svg
                viewBox="0 0 38 38"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-[30px] h-[30px] md:w-9 md:h-9 fill-none stroke-[#6d93ff] stroke-[1.6]"
              >
                <circle cx="19" cy="19" r="12" />
                <circle cx="19" cy="19" r="5" />
                <path d="M19 3v4M19 31v4M3 19h4M31 19h4" />
              </svg>
              <h3 className="font-disp text-[22px] md:text-[26px] leading-[1.15] text-white">
                کوچینگ و آنالیز تاکتیکی
              </h3>
              <p className="text-[13px] md:text-sm leading-[1.7] md:leading-[1.75] text-white/72">
                تحلیل ویدیویی مسابقات، تمرین تیمی و ارتقای رنک زیر نظر مربیان باسابقه ای‌اسپورت برای آماده‌سازی کامل پیش از تورنمنت‌ها.
              </p>
            </article>

            <article
              role="link"
              tabIndex={0}
              onClick={() => navigate('store')}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  navigate('store');
                }
              }}
              className="md:col-span-6 lg:col-span-3 bg-white/4 border border-white/12 rounded-[14px] md:rounded-2xl p-[18px] md:p-7 flex flex-col gap-2.5 md:gap-3.5 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--cobalt)] hover:bg-[#2f63ff]/8 cursor-pointer"
            >
              <svg
                viewBox="0 0 38 38"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-[30px] h-[30px] md:w-9 md:h-9 fill-none stroke-[#6d93ff] stroke-[1.6]"
              >
                <rect x="4" y="12" width="30" height="15" rx="6" />
                <path d="M12 16v7M8.5 19.5h7M25 17.5h.1M28 21.5h.1" />
              </svg>
              <h3 className="font-disp text-[22px] md:text-[26px] leading-[1.15] text-white">
                فروشگاه تجهیزات سطح تورنمنت
              </h3>
              <p className="text-[13px] md:text-sm leading-[1.7] md:leading-[1.75] text-white/72">
                تامین کیبوردهای مگنتی، ماوس‌های فوق‌سبک، هدست‌های بی‌سیم تاخیرصفر و مانیتورهای OLED 360Hz با گارانتی اصالت معین.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* CONTACT & TOURNAMENT FORM */}
      <section
        id="contact"
        className="bg-white py-10 md:py-[88px] px-4 md:px-10 border-t border-[var(--border)]"
      >
        <div className="max-w-[1312px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-7 md:gap-16 items-start">
          <div>
            <p className="text-[13px] md:text-sm font-bold text-[var(--cobalt)] mb-1.5 md:mb-2.5">
              ارتباط و ثبت‌نام
            </p>
            <h2 className="font-disp text-[32px] md:text-[clamp(38px,4.2vw,60px)] leading-[1.1] md:leading-[1.08] text-[var(--ink)] mb-3 md:mb-[18px]">
              آماده ورود به میدان هستید؟
            </h2>
            <p className="text-sm md:text-base leading-[1.75] md:leading-[1.8] text-[var(--muted)] max-w-[440px] mb-5 md:mb-8">
              برای ثبت‌نام تیم در تورنمنت‌های پیش‌رو، رزرو استودیوی استریم یا دریافت مشاوره تجهیزات، فرم زیر را پر کنید تا تیم معین با شما تماس بگیرد.
            </p>

            <ul className="list-none border-t border-[var(--line)]">
              <li className="flex justify-between items-center gap-2.5 py-3 md:py-4 border-b border-[var(--line)] text-[13px] md:text-sm">
                <span className="text-[var(--muted2)]">چنل رسمی روبیکا</span>
                <a
                  href="https://rubika.ir/Moein_x_karimi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[var(--ink)] font-mono-code hover:text-[var(--cobalt)]"
                >
                  rubika/Moein_x_karimi
                </a>
              </li>
              <li className="flex justify-between items-center gap-2.5 py-3 md:py-4 border-b border-[var(--line)] text-[13px] md:text-sm">
                <span className="text-[var(--muted2)]">سفارش تبلیغات روبیکا</span>
                <a
                  href="https://rubika.ir/Moeinx_ads"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[var(--ink)] font-mono-code hover:text-[var(--cobalt)]"
                >
                  rubika/Moeinx_ads
                </a>
              </li>
              <li className="flex justify-between items-center gap-2.5 py-3 md:py-4 border-b border-[var(--line)] text-[13px] md:text-sm">
                <span className="text-[var(--muted2)]">ساعات پاسخگویی</span>
                <span className="font-semibold text-[var(--ink)]">همه‌روزه ۱۰ تا ۲۲</span>
              </li>
              <li className="flex justify-between items-center gap-2.5 py-3 md:py-4 border-b border-[var(--line)] text-[13px] md:text-sm">
                <span className="text-[var(--muted2)]">استودیو مرکزی</span>
                <span className="font-semibold text-[var(--ink)]">تهران، جردن</span>
              </li>
            </ul>
          </div>

          <form
            onSubmit={handleContactSubmit}
            className="bg-[var(--surface)] border border-[var(--border)] rounded-[16px] md:rounded-[18px] p-[18px] md:p-[34px]"
          >
            <div className="flex flex-col gap-1.5 md:gap-2 mb-3.5 md:mb-[18px]">
              <label className="text-[12.5px] md:text-[13px] font-semibold text-[var(--ink)]">
                موضوع درخواست
              </label>
              <div className="flex flex-wrap gap-1.5 md:gap-2">
                {TOPICS.map((topic) => {
                  const active = selectedTopic === topic;
                  return (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => {
                        setSelectedTopic(topic);
                        setSubmitted(false);
                        setSubmissionNotice('');
                      }}
                      aria-pressed={active}
                      className={`rounded-full px-3 md:px-4 py-1.5 md:py-2 text-xs md:text-[13px] font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'border-[var(--cobalt)] bg-[var(--cobalt)] text-white'
                          : 'border-[#d4d8e4] bg-white text-[var(--muted)] hover:border-[var(--cobalt)] hover:bg-[var(--cobalt)] hover:text-white'
                      }`}
                    >
                      {topic}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 md:gap-[18px] mb-3.5 md:mb-[18px]">
              <div className="flex flex-col gap-1.5 md:gap-2">
                <label
                  htmlFor="fname"
                  className="text-[12.5px] md:text-[13px] font-semibold text-[var(--ink)]"
                >
                  نام یا گیمرتگ
                </label>
                <input
                  id="fname"
                  type="text"
                  required
                  maxLength={80}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="مثلاً: معین / MoeinFPS"
                  className="w-full bg-white border border-[#d4d8e4] rounded-[10px] px-3 md:px-3.5 py-2.5 md:py-3 text-[13.5px] md:text-sm text-[var(--ink)] outline-none focus:border-[var(--cobalt)] focus:ring-3 focus:ring-[#2f63ff]/12"
                />
              </div>

              <div className="flex flex-col gap-1.5 md:gap-2">
                <label
                  htmlFor="fcontact"
                  className="text-[12.5px] md:text-[13px] font-semibold text-[var(--ink)]"
                >
                  ایمیل یا آیدی دیسکورد
                </label>
                <input
                  id="fcontact"
                  type="text"
                  required
                  maxLength={120}
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="moein#2040 یا email@domain.com"
                  className="w-full bg-white border border-[#d4d8e4] rounded-[10px] px-3 md:px-3.5 py-2.5 md:py-3 text-[13.5px] md:text-sm text-[var(--ink)] outline-none focus:border-[var(--cobalt)] focus:ring-3 focus:ring-[#2f63ff]/12"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5 md:gap-2 mb-3.5 md:mb-[18px]">
              <label
                htmlFor="fgame"
                className="text-[12.5px] md:text-[13px] font-semibold text-[var(--ink)]"
              >
                بازی اصلی
              </label>
              <select
                id="fgame"
                value={game}
                onChange={(e) => setGame(e.target.value)}
                className="w-full bg-white border border-[#d4d8e4] rounded-[10px] px-3 md:px-3.5 py-2.5 md:py-3 text-[13.5px] md:text-sm text-[var(--ink)] outline-none focus:border-[var(--cobalt)] focus:ring-3 focus:ring-[#2f63ff]/12"
              >
                <option value="Valorant">Valorant</option>
                <option value="Counter-Strike 2">Counter-Strike 2</option>
                <option value="Dota 2">Dota 2</option>
                <option value="EA FC 26">EA FC 26</option>
                <option value="سایر عناوین">سایر عناوین</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5 md:gap-2 mb-3.5 md:mb-[18px]">
              <label
                htmlFor="fmsg"
                className="text-[12.5px] md:text-[13px] font-semibold text-[var(--ink)]"
              >
                توضیحات یا نام تیم
              </label>
              <textarea
                id="fmsg"
                value={message}
                maxLength={500}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="اطلاعات تیم، رنک فعلی یا زمان پیشنهادی برای هماهنگی..."
                className="w-full bg-white border border-[#d4d8e4] rounded-[10px] px-3 md:px-3.5 py-2.5 md:py-3 text-[13.5px] md:text-sm text-[var(--ink)] outline-none min-h-[86px] md:min-h-[105px] resize-y focus:border-[var(--cobalt)] focus:ring-3 focus:ring-[#2f63ff]/12"
              />
            </div>

            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-2.5 md:gap-4 mt-2">
              <button
                type="submit"
                disabled={isPreparingRequest}
                className="w-full md:w-auto disabled:opacity-60 disabled:cursor-wait inline-flex items-center justify-center h-[42px] px-[22px] rounded-full border-[1.5px] border-[var(--cobalt)] bg-[var(--cobalt)] text-white text-[13px] md:text-[13.5px] font-semibold cursor-pointer transition-colors hover:bg-[var(--cobalt-dark)] hover:border-[var(--cobalt-dark)] whitespace-nowrap"
              >
                {isPreparingRequest ? 'در حال آماده‌سازی…' : 'آماده‌سازی و کپی درخواست'}
              </button>
              <span className="text-[11.5px] md:text-xs text-[var(--muted2)] text-center md:text-left">
                پاسخگویی در کمتر از ۲۴ ساعت
              </span>
            </div>

            {submitted && (
              <div role="status" className="mt-3 md:mt-4 px-3.5 md:px-[18px] py-3 md:py-3.5 rounded-[10px] bg-[#2f63ff]/8 border border-[#2f63ff]/30 text-[var(--cobalt-dark)] text-[13px] md:text-sm font-semibold">
                پیش‌نویس ثبت‌نام فقط در همین مرورگر ذخیره شد؛ ثبت‌نام نهایی نیست و باید درخواست را برای ادمین ارسال و تایید کنید.
              </div>
            )}
            {submissionNotice && (
              <div role="status" className="mt-3 md:mt-4 px-3.5 md:px-[18px] py-3 md:py-3.5 rounded-[10px] bg-amber-50 border border-amber-200 text-amber-900 text-[13px] md:text-sm font-semibold">
                {submissionNotice}
              </div>
            )}
            {preparedRequest && (
              <textarea
                readOnly
                aria-label="متن آماده درخواست"
                value={preparedRequest}
                onFocus={(event) => event.currentTarget.select()}
                className="mt-3 w-full min-h-[130px] rounded-[10px] border border-[var(--border)] bg-white p-3 text-xs leading-6 text-[var(--ink)]"
              />
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
