import type { AddressItem, OrderItem, TournamentItem, UserProfile } from '../types';

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function hasStringFields(
  value: Record<string, unknown>,
  limits: Record<string, number>,
): boolean {
  return Object.entries(limits).every(([field, maxLength]) =>
    typeof value[field] === 'string' &&
    (value[field] as string).length <= maxLength
  );
}

export function isOrderItem(value: unknown): value is OrderItem {
  if (!isRecord(value) || !hasStringFields(value, {
    id: 80,
    date: 80,
    statusLabel: 100,
    productTitle: 200,
    productMeta: 300,
    productImg: 2048,
    actionLabel: 80,
  })) return false;
  if (!(value.id as string).trim() || !(value.productTitle as string).trim()) return false;

  if (value.status !== 'shipping' && value.status !== 'done' && value.status !== 'draft') return false;
  if (typeof value.price !== 'number' || !Number.isFinite(value.price) || value.price < 0 || value.price > 1_000_000_000_000) return false;
  if (value.defaultOpen !== undefined && typeof value.defaultOpen !== 'boolean') return false;
  return Array.isArray(value.timeline) &&
    value.timeline.length <= 20 &&
    value.timeline.every((step) =>
      isRecord(step) &&
      hasStringFields(step, { title: 100, time: 100 }) &&
      typeof step.done === 'boolean'
    );
}

export function isAddressItem(value: unknown): value is AddressItem {
  return isRecord(value) &&
    hasStringFields(value, {
      id: 80,
      title: 80,
      details: 500,
      postalAndPhone: 200,
    }) &&
    (value.id as string).trim().length > 0 &&
    (value.title as string).trim().length > 0 &&
    typeof value.isDefault === 'boolean';
}

export function isTournamentItem(value: unknown): value is TournamentItem {
  return isRecord(value) &&
    hasStringFields(value, {
      id: 100,
      code: 80,
      startDate: 100,
      statusLabel: 100,
      title: 200,
      meta: 500,
      prize: 120,
    }) &&
    (value.id as string).trim().length > 0 &&
    (value.title as string).trim().length > 0;
}

export function isUserProfile(value: unknown): value is UserProfile {
  return isRecord(value) &&
    hasStringFields(value, {
      fullName: 80,
      gamerTag: 40,
      email: 254,
      phone: 24,
      discordId: 50,
    }) &&
    (value.fullName as string).trim().length > 0 &&
    (value.gamerTag as string).trim().length > 0;
}

export function sanitizeCart(
  value: unknown,
  validProductIds: ReadonlySet<string>,
): Record<string, number> {
  const cart: Record<string, number> = {};
  if (!isRecord(value)) return cart;

  for (const id of validProductIds) {
    const quantity = value[id];
    if (
      typeof quantity === 'number' &&
      Number.isSafeInteger(quantity) &&
      quantity > 0 &&
      quantity <= 99
    ) {
      cart[id] = quantity;
    }
  }
  return cart;
}

export function uniqueById<T extends { id: string }>(items: T[]): T[] {
  const seen = new Set<string>();
  return items.filter((item) => {
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
}

export function normalizeAddresses(value: unknown): AddressItem[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const valid = uniqueById(value.slice(0, 100).filter(isAddressItem)).slice(0, 20);
  if (!valid.length) return undefined;

  const defaultIndex = valid.findIndex((address) => address.isDefault);
  return valid.map((address, index) => ({
    ...address,
    isDefault: defaultIndex === -1 ? index === 0 : index === defaultIndex,
  }));
}
