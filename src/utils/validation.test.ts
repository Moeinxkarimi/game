import assert from 'node:assert/strict';
import test from 'node:test';
import {
  isAddressItem,
  isOrderItem,
  isTournamentItem,
  isUserProfile,
  normalizeAddresses,
  sanitizeCart,
  uniqueById,
} from './validation';

const validAddress = (id: string, isDefault = false) => ({
  id,
  title: 'خانه',
  details: 'تهران',
  postalAndPhone: 'کد پستی',
  isDefault,
});

const validOrder = {
  id: '#MN-1',
  date: 'امروز',
  status: 'draft',
  statusLabel: 'پیش‌نویس',
  productTitle: 'کیبورد',
  productMeta: 'تعداد: 1',
  productImg: 'https://example.com/product.png',
  price: 1000,
  actionLabel: 'جزئیات',
  timeline: [{ title: 'ساخت پیش‌نویس', time: 'اکنون', done: true }],
};

test('cart sanitizer only keeps known products and safe integer quantities', () => {
  const cart = sanitizeCart(
    {
      keyboard: 2,
      mouse: 99,
      unknown: 1,
      fractional: 1.5,
      tooMany: 100,
      negative: -1,
      unsafe: Number.MAX_SAFE_INTEGER + 1,
      notNumber: '3',
    },
    new Set(['keyboard', 'mouse', 'fractional', 'tooMany', 'negative', 'unsafe', 'notNumber']),
  );

  assert.deepEqual(cart, { keyboard: 2, mouse: 99 });
});

test('cart sanitizer handles malformed values safely', () => {
  assert.deepEqual(sanitizeCart(null, new Set(['keyboard'])), {});
  assert.deepEqual(sanitizeCart(['keyboard', 2], new Set(['keyboard'])), {});
});

test('address validation rejects oversized fields and normalizes one default', () => {
  assert.equal(isAddressItem(validAddress('home')), true);
  assert.equal(isAddressItem({ ...validAddress('home'), details: 'x'.repeat(501) }), false);

  const normalized = normalizeAddresses([
    validAddress('first', true),
    validAddress('second', true),
    { id: 'invalid' },
  ]);

  assert.deepEqual(normalized?.map((address) => [address.id, address.isDefault]), [
    ['first', true],
    ['second', false],
  ]);
});

test('address normalization selects the first valid address when none is default', () => {
  const normalized = normalizeAddresses([
    validAddress('first'),
    validAddress('second'),
  ]);

  assert.deepEqual(normalized?.map((address) => address.isDefault), [true, false]);
  assert.equal(normalizeAddresses([]), undefined);
});

test('profile validation enforces field size limits', () => {
  const profile = {
    fullName: 'Moein',
    gamerTag: 'MoeinFPS',
    email: 'moein@example.com',
    phone: '09120000000',
    discordId: 'moein',
  };

  assert.equal(isUserProfile(profile), true);
  assert.equal(isUserProfile({ ...profile, fullName: '   ' }), false);
  assert.equal(isUserProfile({ ...profile, gamerTag: '' }), false);
  assert.equal(isUserProfile({ ...profile, email: 'x'.repeat(255) }), false);
  assert.equal(isUserProfile({ ...profile, gamerTag: 12 }), false);
});

test('order validation accepts local drafts and rejects invalid status, price and timeline', () => {
  assert.equal(isOrderItem(validOrder), true);
  assert.equal(isOrderItem({ ...validOrder, id: ' ' }), false);
  assert.equal(isOrderItem({ ...validOrder, productTitle: '' }), false);
  assert.equal(isOrderItem({ ...validOrder, status: 'paid' }), false);
  assert.equal(isOrderItem({ ...validOrder, price: Number.POSITIVE_INFINITY }), false);
  assert.equal(isOrderItem({ ...validOrder, timeline: Array(21).fill({ title: 'step', time: 'now', done: true }) }), false);
});

test('tournament validation rejects malformed or oversized persisted entries', () => {
  const tournament = {
    id: 'req-1',
    code: 'VALORANT // OPEN',
    startDate: 'امروز',
    statusLabel: 'پیش‌نویس محلی',
    title: 'ثبت‌نام Valorant',
    meta: 'ارتباط: player',
    prize: 'نمونه',
  };

  assert.equal(isTournamentItem(tournament), true);
  assert.equal(isTournamentItem({ ...tournament, title: 'x'.repeat(201) }), false);
});

test('saved records can be de-duplicated by their stable IDs', () => {
  assert.deepEqual(
    uniqueById([{ id: 'one', value: 1 }, { id: 'one', value: 2 }, { id: 'two', value: 3 }]),
    [{ id: 'one', value: 1 }, { id: 'two', value: 3 }],
  );
});
