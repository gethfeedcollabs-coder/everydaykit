// Password generation with the browser's secure random generator.
export const SETS = {
  lower: 'abcdefghijklmnopqrstuvwxyz',
  upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  digits: '0123456789',
  symbols: '!@#$%^&*()-_=+[]{};:,.?/',
};
const SIMILAR = /[Il1O0o]/g;

function randomInt(max, rand) {
  // Unbiased integer in [0, max) using rejection sampling.
  const limit = Math.floor(0x100000000 / max) * max;
  for (;;) {
    const x = rand();
    if (x < limit) return x % max;
  }
}

export function defaultRand() {
  const a = new Uint32Array(1);
  crypto.getRandomValues(a);
  return a[0];
}

export function buildPool({ lower = true, upper = true, digits = true, symbols = true, avoidSimilar = false }) {
  const groups = [];
  if (lower) groups.push(SETS.lower);
  if (upper) groups.push(SETS.upper);
  if (digits) groups.push(SETS.digits);
  if (symbols) groups.push(SETS.symbols);
  return avoidSimilar ? groups.map((g) => g.replace(SIMILAR, '')) : groups;
}

// Includes at least one character from each chosen group.
export function generatePassword(length, options, rand = defaultRand) {
  const groups = buildPool(options);
  if (!groups.length || length < groups.length) return '';
  const pool = groups.join('');
  const chars = groups.map((g) => g[randomInt(g.length, rand)]);
  while (chars.length < length) chars.push(pool[randomInt(pool.length, rand)]);
  for (let i = chars.length - 1; i > 0; i -= 1) {
    const j = randomInt(i + 1, rand);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join('');
}

export function entropyBits(length, poolSize) {
  return poolSize > 1 ? length * Math.log2(poolSize) : 0;
}

export function strengthLabel(bits) {
  if (bits < 40) return { key: 'weak', label: 'Weak' };
  if (bits < 60) return { key: 'fair', label: 'Fair' };
  if (bits < 80) return { key: 'strong', label: 'Strong' };
  return { key: 'great', label: 'Very strong' };
}
