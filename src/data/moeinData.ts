import type { AdPlan, AddressItem, OrderItem, Product, TournamentItem, UserProfile } from '../types';

export const IMAGES = {
  gamingStudio:
    'https://lh3.googleusercontent.com/aida/ALJJyrClmGPyhMFdy9fTnrU_SIdR9Ox7y5psqwRR7LWXVTATlOxepn99VoRBjZ-a3BmiKuOrzzt72gWdVDAN4GMU9d7dEp_CNQMiv4FM36_AoYSPkTKzlgMrHkCpU0eg5NIy1dTzvwcN-3xHOU_3CiPRrzCblJzHjhOWexWLkXm8xgG6sby9NvCVmbv0icOrtfCgN5F3uCC7uOHG4dwYEYnjZB2KM9HFMh-2jrzQkPFEY0DyEbEY-kFZL00s',
  esportsArena:
    'https://lh3.googleusercontent.com/aida/ALJJyrDOL5ypjAEasgEt46eEKAf0A1DZAU7esz-HcYBvFTX6ievCXH2QQ_255IpUMBO7zVFDJsyeSnypP2IHhPuGUXz5UakWETTSFVWv0agzUBJbbKKQaiusbF5yzf0N7JIbb9WBRcsTwCSenxxM7SWY3BFUwZ3BwIif5xSIRQYsFcJnrEJnDQ7eVECO1Nk4__rDQE122uKWmoYsTghUWWH3qn1UByj-FTWG-A_8FECL6jgJH9w2K2qDx--V',
  gearKeyboard:
    'https://lh3.googleusercontent.com/aida/ALJJyrDqWf6ebMqeoR-UiWAcP33wxUL0Ic52ItLJSr1kGQpuIc4IfdPP9oJI6U-5P1ZiWWqOFqaZRjVohXPlyz16nDFGbgik-UEaOaYi3aUfF8RBGYbMH31QYixW1_AzhBJEVD29vFswYLbfq_b354RWF_rnFlXemA_KREO55fS2ZdPhwv0nUbsuV9JqhOt4kptgCwvJFGpCR2TszBsxaj5Ni1R6Qu63NxQvJXrLLRRo07er9Gh3x9zxgsI',
  gearMouse:
    'https://lh3.googleusercontent.com/aida/ALJJyrDCMFWwIE8vE3pc7n4rrtt3ZFTrhGnIhfIvNXRMtWJgLKXTHlwcUvnS6UAVylkSRFPAXzTe_dUokoUp4QH15oZwJrG3s0JA3vRUmOLlNrWqohyUP_UH7vk_UOPWfrJD1-gxyrtZG6OOf8KTxMW4KCz3IfPn4n8R-stdX_ojNQLbBYBwEqn0rxrZYyZ88mH2MjrXDcg8MRTcbY20V3pyHn2sHFtgqBVaSOyKy-kwJ3KOQWGCh20',
  gearHeadset:
    'https://lh3.googleusercontent.com/aida/ALJJyrD-X9dZ7sTvD69E4ih2vY9-SvfdEE9IdDMBEcIC-W5vOnEI2c8l3aoa3MIIDx8YRXntED6Ox8OTZH2gtWg7NTD31TUcdP5TZT8L8JUb8pqHydEKJim-HIUQcwmX0ThRPrtgseE25MpYQTOr2zMkOiztLySKsmRf7n68MJu8BDdCBjEqHnuqqWO5U2qgj9fS2EFyiaZQn5l9ffiAnlEbamuxxClPB5Ck1yXBHUVuCEl_YZ6_coVmKA',
  gearMonitor:
    'https://lh3.googleusercontent.com/aida/ALJJyrCGbjb27Fap2GPBotZ6Na9E6V6joGIyJ3OdX6096j6JuLSiWoQBS5hxPmuB65GMBH24trESLxCOv4bZn1WJV83EtPrhpMshwjRqsRy3DUqfKYjAFEA1Nyq7vK2mEGRWPGzRqkUDFMgM7vEoIxHAlVOBaDbee2Ktqr2_v4kmDFpA4pm-7S3mMFF9dnAOiwjol_43LCBt3d3RTtbhpwHu4TU1OPZyHXuWGThYI9JYqgppC5Yka6nrOQ',
} as const;

export const HOME_STATS = [
  { label: 'بازیکن فعال ماهانه در شبکه', value: '12 500+' },
  { label: 'آپتایم سرورهای اختصاصی', value: '99.8%' },
  { label: 'میانگین پینگ سرورهای داخلی', value: '12 ms' },
  { label: 'تورنمنت بین‌المللی برگزارشده', value: '45+' },
  { label: 'پشتیبانی و نظارت زنده مسابقات', value: '24/7' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'kb-apex65',
    title: 'کیبورد مکانیکی Moein Apex 65',
    cat: 'keyboard',
    spec: 'RAPID TRIGGER 0.1MM · ALUMINUM CNC',
    desc: 'سوئیچ‌های مگنتی قابل تنظیم با بدنه تمام آلومینیوم و تاخیر ورودی کمتر از ۰.۲ میلی‌ثانیه.',
    price: 9800000,
    tag: 'پرفروش',
    tagCobalt: true,
    img: IMAGES.gearKeyboard,
  },
  {
    id: 'ms-aero39',
    title: 'ماوس بی‌سیم Moein Aero 39g',
    cat: 'mouse',
    spec: '39G ULTRALIGHT · 8KHZ POLLING',
    desc: 'طراحی ارگونومیک فوق‌سبک با سنسور PAW3950 و دانگل ۸۰۰۰ هرتز برای شلیک‌های دقیق.',
    price: 7400000,
    tag: 'موجود',
    tagCobalt: false,
    img: IMAGES.gearMouse,
  },
  {
    id: 'hs-pulse',
    title: 'هدست ای‌اسپورت Moein Pulse Pro',
    cat: 'headset',
    spec: '2.4GHZ LOW-LATENCY · 50MM TITANIUM',
    desc: 'تفکیک صدای فضایی دقیق برای تشخیص جای پای حریف همراه با میکروفون حذف نویز.',
    price: 8200000,
    tag: 'جدید',
    tagCobalt: true,
    img: IMAGES.gearHeadset,
  },
  {
    id: 'mn-oled360',
    title: 'مانیتور ۲۷ اینچ OLED 360Hz',
    cat: 'monitor',
    spec: '27" QHD OLED · 360HZ · 0.03MS',
    desc: 'پنل OLED فوق‌سریع با نرخ نوسازی ۳۶۰ هرتز و زمان پاسخ‌گویی آنی برای بازی‌های رقابتی.',
    price: 46500000,
    tag: 'سطح تورنمنت',
    tagCobalt: true,
    img: IMAGES.gearMonitor,
  },
  {
    id: 'kb-tkl-cobalt',
    title: 'کیبورد TKL نسخه کوبالت',
    cat: 'keyboard',
    spec: 'HOT-SWAPPABLE · PBT KEYCAPS · 4KHZ',
    desc: 'چیدمان ۸۰٪ مناسب میزهای تورنمنت با کلیدهای PBT دبل‌شات و فوم آکوستیک سه‌لایه.',
    price: 7900000,
    tag: 'موجود',
    tagCobalt: false,
    img: IMAGES.gearKeyboard,
  },
  {
    id: 'ms-pro-grip',
    title: 'ماوس سیمی و بی‌سیم Moein Striker',
    cat: 'mouse',
    spec: '49G · OPTICAL SWITCHES · PARACORD',
    desc: 'ساخته‌شده برای گریپ چنگالی با اسکیت‌های PTFE خالص و شارژدهی ۹۰ ساعته.',
    price: 6100000,
    tag: 'موجود',
    tagCobalt: false,
    img: IMAGES.gearMouse,
  },
  {
    id: 'pro-kit',
    title: 'پکیج کامل رقابت معین',
    cat: 'all',
    spec: 'KEYBOARD + MOUSE + HEADSET BUNDLE',
    desc: 'پکیج کامل مسابقات شامل کیبورد Apex 65، ماوس Aero 39g و هدست Pulse Pro.',
    price: 25300000,
    tag: '۱۵٪ تخفیف',
    tagCobalt: true,
    img: IMAGES.gamingStudio,
    hiddenFromGrid: true,
  },
];

export const AD_PLANS: AdPlan[] = [
  {
    id: '3h',
    durationTitle: '۳ ساعت',
    label: '۳ ساعت',
    price: 20000,
    tag: 'شروع سریع',
    note: 'مناسب تست بازدهی و اطلاع‌رسانی فوری',
  },
  {
    id: '6h',
    durationTitle: '۶ ساعت',
    label: '۶ ساعت',
    price: 30000,
    tag: 'اقتصادی',
    note: 'پوشش نیم‌روز در ساعات پیک بازدید چنل',
  },
  {
    id: '10h',
    durationTitle: '۱۰ ساعت',
    label: '۱۰ ساعت',
    price: 60000,
    tag: 'پرطرفدار',
    note: 'دیده شدن کامل در تایم روزانه گیمرها',
  },
  {
    id: '24h',
    durationTitle: '۲۴ ساعت',
    label: '۲۴ ساعت',
    price: 100000,
    tag: 'پیشنهادی',
    note: 'یک شبانه‌روز کامل در بالای چنل',
  },
  {
    id: '48h',
    durationTitle: '۴۸ ساعت',
    label: '۴۸ ساعت',
    price: 150000,
    tag: 'حرفه‌ای',
    note: 'دو روز کامل برای جذب حداکثری ممبر و فروش',
  },
  {
    id: '7d',
    durationTitle: 'ویژه · ۷ روز',
    label: 'ویژه ۷ روز',
    price: 200000,
    tag: 'پکیج ویژه',
    note: 'یک هفته کامل با به‌صرفه‌ترین نرخ تبلیغاتی',
    vip: true,
  },
];

export const INITIAL_ORDERS: OrderItem[] = [
  {
    id: '#MN-4092',
    date: '۲۶ آذر ۱۴۰۵',
    status: 'shipping',
    statusLabel: 'در حال ارسال با پیک ویژه',
    productTitle: 'کیبورد مکانیکی Moein Apex 65',
    productMeta: 'تعداد: ۱ عدد · گارانتی ۱۸ ماهه معین',
    productImg: IMAGES.gearKeyboard,
    price: 9800000,
    actionLabel: 'پیگیری مرسوله',
    defaultOpen: true,
    timeline: [
      { title: 'ثبت سفارش', time: '۲۶ آذر · ۱۰:۱۴', done: true },
      { title: 'تایید و کنترل کیفی', time: '۲۶ آذر · ۱۱:۴۰', done: true },
      { title: 'تحویل به پیک معین', time: '۲۶ آذر · ۱۵:۲۰', done: true },
      { title: 'تحویل به مشتری', time: 'در مسیر مقصد', done: false },
    ],
  },
  {
    id: '#MN-3984',
    date: '۱۴ آذر ۱۴۰۵',
    status: 'done',
    statusLabel: 'تحویل‌شده',
    productTitle: 'ماوس بی‌سیم Moein Aero 39g',
    productMeta: 'تعداد: ۱ عدد · رنگ مشکی کوبالت',
    productImg: IMAGES.gearMouse,
    price: 7400000,
    actionLabel: 'مشاهده فاکتور',
    timeline: [
      { title: 'ثبت سفارش', time: '۱۴ آذر · ۰۹:۰۰', done: true },
      { title: 'بسته‌بندی', time: '۱۴ آذر · ۱۲:۱۰', done: true },
      { title: 'ارسال', time: '۱۴ آذر · ۱۶:۰۰', done: true },
      { title: 'تحویل نهایی', time: '۱۵ آذر · ۱۱:۲۰', done: true },
    ],
  },
  {
    id: '#MN-3810',
    date: '۲ آبان ۱۴۰۵',
    status: 'done',
    statusLabel: 'تحویل‌شده',
    productTitle: 'هدست ای‌اسپورت Moein Pulse Pro',
    productMeta: 'تعداد: ۱ عدد · نسخه بی‌سیم 2.4GHz',
    productImg: IMAGES.gearHeadset,
    price: 8200000,
    actionLabel: 'مشاهده فاکتور',
    timeline: [
      { title: 'ثبت سفارش', time: '۲ آبان · ۱۴:۱۰', done: true },
      { title: 'بسته‌بندی', time: '۲ آبان · ۱۷:۳۰', done: true },
      { title: 'ارسال', time: '۳ آبان · ۰۹:۱۵', done: true },
      { title: 'تحویل نهایی', time: '۳ آبان · ۱۴:۴۵', done: true },
    ],
  },
];

export const INITIAL_PROFILE: UserProfile = {
  fullName: 'معین رضایی',
  gamerTag: 'MoeinFPS',
  email: 'moein@moeingaming.ir',
  phone: '09120000000',
  discordId: 'moein#2040',
};

export const INITIAL_ADDRESSES: AddressItem[] = [
  {
    id: 'jordan-studio',
    title: 'استودیو جردن (پیش‌فرض)',
    details: 'تهران، بلوار ناهید شرقی، پلاک ۲۴، طبقه سوم، واحد گیمینگ معین',
    postalAndPhone: 'کد پستی: ۱۹۱۵۶۱۳۴۱۱ · تلفن: ۰۲۱۲۲۰۰۰۰۰۰',
    isDefault: true,
  },
  {
    id: 'home-west',
    title: 'منزل',
    details: 'تهران، شهرک غرب، خیابان ایران‌زمین، پلاک ۱۸، واحد ۴',
    postalAndPhone: 'کد پستی: ۱۴۶۵۷۴۴۳۱۱ · تلفن: ۰۹۱۲۰۰۰۰۰۰۰',
    isDefault: false,
  },
];

export const INITIAL_TOURNAMENTS: TournamentItem[] = [
  {
    id: 'val-s04',
    code: 'VALORANT CUP // S04',
    startDate: 'شروع: ۵ دی ۱۴۰۵',
    statusLabel: 'تایید نهایی تیم',
    title: 'لیگ زمستانه معین — تیم Moein Five',
    meta: 'سرور اختصاصی تهران · پینگ ۱۲ms · ۵ بازیکن ثبت‌شده',
    prize: 'جایزه: ۲۰۰ میلیون تومان',
  },
];
