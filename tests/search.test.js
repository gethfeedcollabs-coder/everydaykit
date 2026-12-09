import { describe, expect, it } from 'vitest';
import { searchTools, tokenize } from '../src/lib/search.js';
import { allTools } from '../src/data/tools.js';
import { getCategory } from '../src/data/categories.js';

const top = (q) => searchTools(q, allTools, (s) => getCategory(s)?.name ?? '').map((t) => t.slug);

describe('search', () => {
  it.each([
    ['Calculate discount', 'discount-calculator'],
    ['Split restaurant bill', 'bill-splitter'],
    ['Calculate age', 'age-calculator'],
    ['Compress image', 'image-compressor'],
    ['Calculate electricity cost', 'electricity-cost-calculator'],
    ['tip', 'tip-calculator'],
    ['how much paint do I need', 'paint-calculator'],
    ['days between dates', 'date-difference-calculator'],
    ['price per kg', 'unit-price-comparison'],
    ['refund', 'return-deadline-calculator'],
    ['moving house', 'moving-checklist'],
    ['best before', 'expiry-date-tracker'],
    ['timesheet', 'working-hours-calculator'],
    ['holiday budget', 'trip-budget-calculator'],
    ['countdown', 'countdown-calculator'],
    ['disc', 'discount-calculator'],
    ['splitting bills', 'bill-splitter'],
    ['photos', 'image-compressor'],
  ])('"%s" → %s first', (q, slug) => {
    expect(top(q)[0]).toBe(slug);
  });

  it('returns nothing for nonsense', () => {
    expect(top('xyzzy quantum')).toEqual([]);
  });
  it('returns nothing for an empty query', () => {
    expect(top('   ')).toEqual([]);
  });
  it('tokenizes and stems', () => {
    expect(tokenize('Splitting Bills!')).toEqual(['split', 'bill']);
  });
});

describe('search precision', () => {
  it('"split bill" does not list the electricity calculator', () => {
    const r = top('split bill');
    expect(r[0]).toBe('bill-splitter');
    expect(r).not.toContain('electricity-cost-calculator');
  });
});
