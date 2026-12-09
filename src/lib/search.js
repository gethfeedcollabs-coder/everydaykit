// Tool search: scores every tool against what the user typed.
// Pure function, so it is easy to test (see tests/search.test.js).

// Words that carry no meaning for finding a tool.
const STOP_WORDS = new Set([
  'a', 'an', 'the', 'to', 'of', 'for', 'my', 'me', 'i', 'in', 'on', 'and', 'or', 'how', 'what',
  'is', 'do', 'does', 'much', 'many', 'calculate', 'calculator', 'calc', 'find', 'get', 'tool', 'online', 'free', 'with', 'by', 'from', 'need', 'want', 'help', 'can', 'you', 'your', 'it', 'up', 'out', 'work',
]);

// Turn "Splitting bills" into ["split", "bill"] so small word changes still match.
function stem(word) {
  let w = word;
  if (w.length > 5 && w.endsWith('ing')) w = w.slice(0, -3);
  else if (w.length > 4 && w.endsWith('ies')) w = w.slice(0, -3) + 'y';
  else if (w.length > 3 && w.endsWith('es') && !w.endsWith('ses')) w = w.slice(0, -1);
  if (w.length > 3 && w.endsWith('s') && !w.endsWith('ss')) w = w.slice(0, -1);
  if (w.length > 4 && w.endsWith('tt')) w = w.slice(0, -1); // "splitt" → "split"
  return w;
}

export function tokenize(text) {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .map(stem);
}

// Build the searchable text for one tool once.
function indexTool(tool, categoryName) {
  return {
    name: tokenize(tool.name),
    keywords: tokenize(tool.keywords.join(' ')),
    text: tokenize(`${tool.short} ${categoryName}`),
  };
}

function matchScore(token, words, exact, prefix) {
  let best = 0;
  for (const w of words) {
    if (w === token) return exact;
    if (token.length >= 2 && w.startsWith(token)) best = Math.max(best, prefix);
    else if (token.length >= 4 && w.includes(token)) best = Math.max(best, prefix / 2);
  }
  return best;
}

/**
 * @param {string} query   What the user typed.
 * @param {Array}  tools   Tool objects from src/data/tools.js
 * @param {Function} getCategoryName  slug → category name
 * @returns {Array} matching tools, best first
 */
export function searchTools(query, tools, getCategoryName = () => '') {
  const all = tokenize(query);
  if (all.length === 0) return [];
  // Ignore filler words, unless the query is nothing but filler ("calculator").
  const meaningful = all.filter((t) => !STOP_WORDS.has(t));
  const tokens = meaningful.length ? meaningful : all;

  const results = [];
  tools.forEach((tool, order) => {
    const idx = indexTool(tool, getCategoryName(tool.category));
    let score = 0;
    let matched = 0;
    for (const t of tokens) {
      const s = Math.max(
        matchScore(t, idx.name, 10, 7),
        matchScore(t, idx.keywords, 6, 4),
        matchScore(t, idx.text, 2, 1),
      );
      if (s > 0) matched += 1;
      score += s;
    }
    // Most of what was typed must match, so "split bill" does not return every tool with "bill".
    const needed = Math.max(1, Math.ceil(tokens.length * 0.6));
    if (matched >= needed && score > 0) {
      results.push({ tool, score: score + matched * 5 + (tool.popular ? 0.5 : 0), order });
    }
  });

  return results
    .sort((a, b) => b.score - a.score || a.order - b.order)
    .map((r) => r.tool);
}
