import { describe, it, expect } from 'vitest';
import { menuFilters, menuUrl } from '@/lib/menu-filters';
import { PRODUCTS, filterProducts } from '@/lib/products';
import { shouldShowOffer, canOrder, productSchema } from '@/lib/store-schema';

const BASE_TEN_PRODUCTS = PRODUCTS.slice(0, 10);

describe('Store rules', () => {
  it('does not repeat the same offer on refresh or revisit', () => expect(shouldShowOffer(true, '1', '1')).toBe(false));
  it('can show a new enabled campaign once', () => expect(shouldShowOffer(true, '1', '2')).toBe(true));
  it('never shows disabled offers', () => expect(shouldShowOffer(false, null, '1')).toBe(false));
  it('filters gold rings by both category and metal', () => expect(menuFilters('Gold Rings')).toEqual({ q: '', category: 'Rings', metal: 'Gold' }));
  it('filters finger rings to rings', () => expect(menuFilters('Finger Rings').category).toBe('Rings'));
  it('does not show all products for missing mangalsutra category', () => expect(menuFilters('Mangalsutra').category).toBe('Mangalsutra'));
  it('prevents ordering an out of stock product', () => expect(canOrder({ in_stock: false })).toBe(false));
  it('rejects negative product prices', () => expect(productSchema.safeParse({ slug: 'ring', name: 'Ring', category: 'Rings', metal: 'Gold', price: -1, weight: '1g', image: '/ring.jpg', description: '', in_stock: true }).success).toBe(false));
});

describe('Navigation matching and product filtering', () => {
  it('shows all products for All Jewellery instead of searching q=Jewellery', () => {
    const f = menuFilters('All Jewellery');
    expect(f).toEqual({ q: '', category: '', metal: '' });
    expect(filterProducts(BASE_TEN_PRODUCTS, { ...f, sort: '', maxPrice: 0 }).length).toBe(BASE_TEN_PRODUCTS.length);
    expect(filterProducts(PRODUCTS, { ...f, sort: '', maxPrice: 0 }).length).toBe(PRODUCTS.length);
  });

  it('returns matching products for all 10 top-level navigation tabs on both base and expanded catalogs', () => {
    const topTabs = [
      'All Jewellery',
      'Gold',
      'Diamond',
      'Earrings',
      'Daily Wear',
      'Gemstone',
      'Wedding',
      'Gifting',
      'Under 50K',
      'More',
    ];

    for (const tab of topTabs) {
      const f = menuFilters(tab);
      const baseRes = filterProducts(BASE_TEN_PRODUCTS, {
        ...f,
        sort: '',
        minPrice: f.minPrice ?? 0,
        maxPrice: f.maxPrice ?? 0,
      });
      const fullRes = filterProducts(PRODUCTS, {
        ...f,
        sort: '',
        minPrice: f.minPrice ?? 0,
        maxPrice: f.maxPrice ?? 0,
      });
      expect(baseRes.length, `Base catalog matches for "${tab}"`).toBeGreaterThan(0);
      expect(fullRes.length, `Full catalog matches for "${tab}"`).toBeGreaterThan(0);
    }
  });

  it('parses price bands into minPrice / maxPrice URL parameters and filters accurately', () => {
    expect(menuFilters('Under 50K')).toEqual({ q: '', category: '', metal: '', maxPrice: 50000 });
    expect(menuFilters('25K - 50K')).toEqual({ q: '', category: '', metal: '', minPrice: 25000, maxPrice: 50000 });
    expect(menuFilters('50K-1L')).toEqual({ q: '', category: '', metal: '', minPrice: 50000, maxPrice: 100000 });
    expect(menuFilters('1L & Above')).toEqual({ q: '', category: '', metal: '', minPrice: 100000 });
    expect(menuUrl('Under 50K')).toContain('maxPrice=50000');

    const under50k = filterProducts(PRODUCTS, { q: '', category: '', metal: '', sort: '', maxPrice: 50000 });
    expect(under50k.length).toBeGreaterThan(0);
    expect(under50k.every((p) => p.price <= 50000)).toBe(true);

    const midRange = filterProducts(PRODUCTS, { q: '', category: '', metal: '', sort: '', minPrice: 25000, maxPrice: 50000 });
    expect(midRange.length).toBeGreaterThan(0);
    expect(midRange.every((p) => p.price >= 25000 && p.price <= 50000)).toBe(true);
  });

  it('preserves parent tab context for nested price and metal sub-links', () => {
    expect(menuFilters('<25K', { metal: 'Gold' })).toEqual({ q: '', category: '', metal: 'Gold', maxPrice: 25000 });
    expect(menuFilters('Gold', { category: 'Earrings' })).toEqual({ q: '', category: 'Earrings', metal: 'Gold' });
    expect(menuFilters('Office Wear', { metal: 'Diamond' })).toEqual({ q: '', category: '', metal: 'Diamond' });
  });

  it('maps earring sub-styles, metal aliases, and plural/synonym queries cleanly', () => {
    expect(menuFilters('Jhumkas').category).toBe('Earrings');
    expect(menuFilters('Studs & Tops').category).toBe('Earrings');
    expect(menuFilters('Rose').metal).toBe('Rose Gold');
    expect(menuFilters('Yellow').metal).toBe('Gold');

    const bridal = filterProducts(BASE_TEN_PRODUCTS, { ...menuFilters('Bridal Sets'), sort: '', maxPrice: 0 });
    expect(bridal.some((p) => p.slug === 'royal-kundan-bridal-set')).toBe(true);

    const gemstone = filterProducts(BASE_TEN_PRODUCTS, { ...menuFilters('Gemstone'), sort: '', maxPrice: 0 });
    expect(gemstone.some((p) => p.slug === 'emerald-pearl-necklace')).toBe(true);

    const expandedCats = ['Mangalsutra', 'Bangles', 'Chains', 'Nose Pin', 'Silver Idols'];
    for (const label of expandedCats) {
      const f = menuFilters(label);
      const res = filterProducts(PRODUCTS, { ...f, sort: '', maxPrice: 0 });
      expect(res.length, `Full catalog matches for "${label}"`).toBeGreaterThan(0);
    }
  });
});
