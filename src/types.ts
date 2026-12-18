export type PageRoute = 'home' | 'store' | 'ads' | 'account';

export type ProductCategory = 'all' | 'keyboard' | 'mouse' | 'headset' | 'monitor';

export interface Product {
  id: string;
  title: string;
  cat: ProductCategory;
  spec: string;
  desc: string;
  price: number;
  tag: string;
  tagCobalt: boolean;
  img: string;
  hiddenFromGrid?: boolean;
}

export interface AdPlan {
  id: string;
  durationTitle: string;
  label: string;
  price: number;
  tag: string;
  note: string;
  vip?: boolean;
}

export interface OrderTimelineStep {
  title: string;
  time: string;
  done: boolean;
}

export interface OrderItem {
  id: string;
  date: string;
  status: 'shipping' | 'done' | 'draft';
  statusLabel: string;
  productTitle: string;
  productMeta: string;
  productImg: string;
  price: number;
  actionLabel: string;
  defaultOpen?: boolean;
  timeline: OrderTimelineStep[];
}

export interface UserProfile {
  fullName: string;
  gamerTag: string;
  email: string;
  phone: string;
  discordId: string;
}

export interface AddressItem {
  id: string;
  title: string;
  details: string;
  postalAndPhone: string;
  isDefault: boolean;
}

export interface TournamentItem {
  id: string;
  code: string;
  startDate: string;
  statusLabel: string;
  title: string;
  meta: string;
  prize: string;
}
