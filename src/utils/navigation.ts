import type { PageRoute } from '../types';

const ROUTE_HASHES: Record<string, PageRoute> = {
  home: 'home',
  store: 'store',
  ads: 'ads',
  account: 'account',
};

const SECTION_ROUTES: Record<string, PageRoute> = {
  top: 'home',
  about: 'home',
  services: 'home',
  contact: 'home',
  catalog: 'store',
  pricing: 'ads',
  'order-builder': 'ads',
};

export function resolveLocationHash(hash: string): {
  page: PageRoute;
  sectionId?: string;
} {
  const fragment = hash.replace(/^#/, '').trim();
  let decoded = fragment;
  try {
    decoded = decodeURIComponent(fragment);
  } catch {
    // Treat malformed URL fragments as unknown routes.
  }

  const normalized = decoded.toLowerCase();
  if (ROUTE_HASHES[normalized]) return { page: ROUTE_HASHES[normalized] };
  if (SECTION_ROUTES[normalized]) {
    return { page: SECTION_ROUTES[normalized], sectionId: normalized };
  }
  return { page: 'home' };
}
