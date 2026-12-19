import { describe, it, expect } from 'vitest';
import { t, href, altPath } from '../src/i18n/ui';
import { formatPrice } from '../src/lib/shopify';
import { films, products, surveys, work, posts } from '../src/data/content';

describe('i18n helpers', () => {
  it('falls back to English', () => {
    expect(t('ja', { en: 'Films' })).toBe('Films');
    expect(t('ja', { en: 'Films', ja: '映画' })).toBe('映画');
  });
  it('prefixes Japanese paths', () => {
    expect(href('en', '/films')).toBe('/films');
    expect(href('ja', '/films')).toBe('/ja/films');
    expect(href('ja', '/')).toBe('/ja/');
    expect(href('ja', 'mailto:x@y.z')).toBe('mailto:x@y.z');
  });
  it('switches language on the same page', () => {
    expect(altPath('en', '/films/mona-lisa/')).toBe('/ja/films/mona-lisa');
    expect(altPath('ja', '/ja/films/mona-lisa')).toBe('/films/mona-lisa');
    expect(altPath('ja', '/ja/')).toBe('/');
    expect(altPath('en', '/')).toBe('/ja/');
  });
});

describe('content', () => {
  it('has unique slugs', () => {
    for (const list of [films.map((f) => f.slug), products.map((p) => p.handle), surveys.map((s) => s.slug), work.map((w) => w.slug), posts.map((p) => p.slug)]) {
      expect(new Set(list).size).toBe(list.length);
    }
  });
  it('formats prices', () => {
    expect(formatPrice('180.0')).toBe('$180');
    expect(formatPrice('29.5')).toBe('$29.50');
  });
});
