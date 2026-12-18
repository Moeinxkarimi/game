import assert from 'node:assert/strict';
import test from 'node:test';
import { resolveLocationHash } from './navigation';

test('route hashes resolve to application pages', () => {
  assert.deepEqual(resolveLocationHash('#home'), { page: 'home' });
  assert.deepEqual(resolveLocationHash('#store'), { page: 'store' });
  assert.deepEqual(resolveLocationHash('#ads'), { page: 'ads' });
  assert.deepEqual(resolveLocationHash('#account'), { page: 'account' });
});

test('section hashes resolve to their owning page and section', () => {
  assert.deepEqual(resolveLocationHash('#contact'), { page: 'home', sectionId: 'contact' });
  assert.deepEqual(resolveLocationHash('#catalog'), { page: 'store', sectionId: 'catalog' });
  assert.deepEqual(resolveLocationHash('#order-builder'), { page: 'ads', sectionId: 'order-builder' });
});

test('malformed and unknown hashes safely fall back to home', () => {
  assert.deepEqual(resolveLocationHash('#unknown-page'), { page: 'home' });
  assert.deepEqual(resolveLocationHash('#%E0%A4%A'), { page: 'home' });
  assert.deepEqual(resolveLocationHash(''), { page: 'home' });
});
