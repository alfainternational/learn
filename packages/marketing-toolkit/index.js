/** Pure, dependency-free helpers. No API, network, tracking or randomness. */
function amount(value, name) {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0)
    throw new RangeError(name + ' must be a finite non-negative number');
  return value;
}
function count(value, name) {
  amount(value, name);
  if (!Number.isSafeInteger(value)) throw new RangeError(name + ' must be a safe integer');
  return value;
}
function percent(value, name) {
  amount(value, name);
  if (value > 100) throw new RangeError(name + ' must be between 0 and 100');
  return value;
}
function finite(value) {
  if (!Number.isFinite(value)) throw new RangeError('calculation exceeds numeric range');
  return value;
}
function safeCount(value) {
  return count(value, 'calculated count');
}
function divide(numerator, denominator) {
  return denominator === 0 ? null : finite(numerator / denominator);
}

/** Monetary inputs must use the same currency. Values are not rounded. */
export function campaignReturn({ revenue, adCost, otherCosts = [] }) {
  amount(revenue, 'revenue');
  amount(adCost, 'adCost');
  if (!Array.isArray(otherCosts)) throw new TypeError('otherCosts must be an array');
  const totalCost = finite(otherCosts.reduce((sum, cost) => sum + amount(cost, 'otherCost'), adCost));
  const netReturn = finite(revenue - totalCost);
  const ratio = divide(netReturn, totalCost);
  return { totalCost, netReturn, roiPercent: ratio === null ? null : finite(ratio * 100), roas: divide(revenue, adCost) };
}

/** Assumes at most one conversion per visitor. */
export function conversionMetrics({ visitors, conversions, valuePerConversion, acquisitionCost, targetRate }) {
  count(visitors, 'visitors');
  count(conversions, 'conversions');
  if (conversions > visitors) throw new RangeError('conversions cannot exceed visitors');
  amount(valuePerConversion, 'valuePerConversion');
  amount(acquisitionCost, 'acquisitionCost');
  percent(targetRate, 'targetRate');
  const revenue = finite(conversions * valuePerConversion);
  const projectedConversions = safeCount(Math.round(visitors * (targetRate / 100)));
  const projectedRevenue = finite(projectedConversions * valuePerConversion);
  const conversionRatio = divide(conversions, visitors);
  const revenueChange = finite(projectedRevenue - revenue);
  return {
    conversionRate: conversionRatio === null ? null : conversionRatio * 100,
    revenue, costPerConversion: divide(acquisitionCost, conversions),
    netReturn: finite(revenue - acquisitionCost), projectedConversions, projectedRevenue,
    revenueChange, revenueChangePercent: revenue === 0 ? null : finite(revenueChange / revenue * 100)
  };
}

/** Scenario planning, not a forecast. Zero demand is valid; a positive target needs positive conversion rate and average order value. */
export function budgetScenario({ targetRevenue, averageOrderValue, conversionRate, cpc, days }) {
  amount(targetRevenue, 'targetRevenue');
  amount(averageOrderValue, 'averageOrderValue');
  percent(conversionRate, 'conversionRate');
  amount(cpc, 'cpc');
  count(days, 'days');
  if (!days) throw new RangeError('days must be positive');
  if (targetRevenue > 0 && (!averageOrderValue || !conversionRate))
    throw new RangeError('a positive target requires positive order value and conversion rate');
  const requiredOrders = targetRevenue === 0 ? 0 : safeCount(Math.ceil(targetRevenue / averageOrderValue));
  const requiredClicks = requiredOrders === 0 ? 0 : safeCount(Math.ceil(requiredOrders / (conversionRate / 100)));
  const totalBudget = finite(requiredClicks * cpc);
  return {
    requiredOrders, requiredClicks, totalBudget, dailyBudget: totalBudget / days,
    costPerOrder: divide(totalBudget, requiredOrders), targetRoas: divide(targetRevenue, totalBudget)
  };
}

/** Comparison key only: preserve the original text for display. */
export function arabicKeywordKey(value) {
  if (typeof value !== 'string') throw new TypeError('keyword must be a string');
  return value.normalize('NFKC')
    .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/gu, '')
    .replace(/[\u0622\u0623\u0625\u0671]/gu, 'ا')
    .replace(/[\u0660-\u0669\u06F0-\u06F9]/gu, digit => String(digit.charCodeAt(0) % 16))
    .replace(/[\u200E\u200F\u061C]/gu, '')
    .replace(/\s+/gu, ' ').trim().toLowerCase();
}

/** Deduplicate by comparison key while preserving the first display spelling. */
export function uniqueKeywords(values) {
  if (!Array.isArray(values)) throw new TypeError('keywords must be an array');
  const seen = new Set(), result = [];
  for (const value of values) {
    const key = arabicKeywordKey(value);
    if (key && !seen.has(key)) {
      seen.add(key);
      result.push(value.trim());
    }
  }
  return result;
}

/** Template-derived ideas, not observed searches. No volume or difficulty is inferred. */
export function suggestArabicKeywords(seed) {
  if (typeof seed !== 'string') throw new TypeError('seed must be a string');
  const base = seed.trim();
  if (!arabicKeywordKey(base)) return [];
  return uniqueKeywords([base, base + ' للمبتدئين', 'أفضل ' + base, 'تعلم ' + base,
    base + ' مجاني', 'دورة ' + base, base + ' احترافي'])
    .map(keyword => ({ keyword, volume: null, difficulty: null, source: 'template' }));
}

/** CSV with RFC-style quoting and formula neutralization for spreadsheet imports.
 * Formula protection deliberately adds a leading apostrophe to suspicious cells.
 */
function csvCell(value) {
  const raw = value === null || value === undefined ? '' : String(value);
  const risky = /^[\s\u0000-\u001F\u007F\uFEFF]*[=+\-@]/u.test(raw) || /^[\t\r\n]/u.test(raw);
  const safe = risky ? "'" + raw : raw;
  return '"' + safe.replace(/"/g, '""') + '"';
}
export function keywordCsv(rows, { bom = true } = {}) {
  if (!Array.isArray(rows)) throw new TypeError('rows must be an array');
  const data = [['الكلمة', 'حجم البحث', 'الصعوبة', 'المصدر'], ...rows.map(row => [
    row.keyword, row.volume, row.difficulty, row.source
  ])];
  return (bom ? '\uFEFF' : '') + data.map(row => row.map(csvCell).join(',')).join('\r\n') + '\r\n';
}
