import { test } from 'node:test';
import assert from 'node:assert/strict';
import { campaignReturn, conversionMetrics, budgetScenario, arabicKeywordKey, uniqueKeywords, suggestArabicKeywords, keywordCsv } from '../index.js';

test('campaign return covers ad and additional costs', () => {
  assert.deepEqual(campaignReturn({ revenue: 100000, adCost: 20000, otherCosts: [5000, 2000, 10000] }),
    { totalCost: 37000, netReturn: 63000, roiPercent: 63000 / 37000 * 100, roas: 5 });
});
test('zero denominator is unavailable, not zero ROI', () => {
  assert.deepEqual(campaignReturn({ revenue: 100, adCost: 0 }), { totalCost: 0, netReturn: 100, roiPercent: null, roas: null });
});
test('negative campaign returns remain negative', () => {
  assert.equal(campaignReturn({ revenue: 10, adCost: 20 }).roiPercent, -50);
});
test('invalid and overflowing campaign amounts rejected', () => {
  for (const n of [-1, NaN, Infinity, '5', null]) assert.throws(() => campaignReturn({ revenue: n, adCost: 0 }));
  assert.throws(() => campaignReturn({ revenue: 10, adCost: Number.MAX_VALUE, otherCosts: [Number.MAX_VALUE] }));
});
test('conversion scenario calculates actual and proposed revenue', () => {
  const result = conversionMetrics({ visitors: 10000, conversions: 200, valuePerConversion: 500, acquisitionCost: 5000, targetRate: 5 });
  assert.equal(result.conversionRate, 2);
  assert.equal(result.revenue, 100000);
  assert.equal(result.costPerConversion, 25);
  assert.equal(result.netReturn, 95000);
  assert.equal(result.projectedConversions, 500);
  assert.equal(result.revenueChange, 150000);
  assert.equal(result.revenueChangePercent, 150);
});
test('conversion rates undefined without visitors and zero revenue growth undefined', () => {
  const r = conversionMetrics({ visitors: 0, conversions: 0, valuePerConversion: 0, acquisitionCost: 0, targetRate: 5 });
  assert.equal(r.conversionRate, null); assert.equal(r.costPerConversion, null); assert.equal(r.revenueChangePercent, null);
});
test('invalid counts and rates are rejected', () => {
  const input = { visitors: 10, conversions: 5, valuePerConversion: 5, acquisitionCost: 1, targetRate: 5 };
  for (const patch of [{ conversions: 11 }, { visitors: 0.5 }, { targetRate: 101 }, { acquisitionCost: -1 }])
    assert.throws(() => conversionMetrics({ ...input, ...patch }));
});
test('budget scenario rounds required orders and clicks upward', () => {
  const r = budgetScenario({ targetRevenue: 100001, averageOrderValue: 500, conversionRate: 2, cpc: 2, days: 30 });
  assert.equal(r.requiredOrders, 201); assert.equal(r.requiredClicks, 10050); assert.equal(r.totalBudget, 20100);
  assert.equal(r.dailyBudget, 670); assert.equal(r.costPerOrder, 100);
});
test('zero-target budget is valid with zero costs and rates', () => {
  const r = budgetScenario({ targetRevenue: 0, averageOrderValue: 0, conversionRate: 0, cpc: 0, days: 1 });
  assert.equal(r.totalBudget, 0); assert.equal(r.targetRoas, null);
});
test('impossible target and invalid days rejected', () => {
  const input = { targetRevenue: 10, averageOrderValue: 10, conversionRate: 10, cpc: 1, days: 1 };
  for (const patch of [{ averageOrderValue: 0 }, { conversionRate: 0 }, { conversionRate: 110 }, { days: 0 }, { days: 1.2 }])
    assert.throws(() => budgetScenario({ ...input, ...patch }));
});
test('Arabic normalization preserves display spelling and normalizes digits', () => {
  assert.equal(arabicKeywordKey('  إِعْلَان  ٢٠٢٦ '), 'اعلان 2026');
  assert.equal(arabicKeywordKey('١٢۳۴'), '1234');
  assert.deepEqual(uniqueKeywords(['إعلان', 'اعلان', '  إعلان  ', 'تسويق', '']), ['إعلان', 'تسويق']);
  assert.notEqual(arabicKeywordKey('مدرسة'), arabicKeywordKey('مدرسه'));
});
test('suggestions are deterministic, with no invented volume or difficulty', () => {
  const list = suggestArabicKeywords('تسويق');
  assert.equal(list.length, 7);
  assert.deepEqual(list, suggestArabicKeywords('تسويق'));
  assert.ok(list.every(k => k.volume === null && k.difficulty === null && k.source === 'template'));
  assert.deepEqual(suggestArabicKeywords('   '), []);
});
test('CSV preserves commas, quotes, unknown fields and UTF-8 BOM', () => {
  const csv = keywordCsv([{ keyword: 'أ, "ب"', volume: null, difficulty: null, source: 'manual' }]);
  assert.ok(csv.startsWith('\uFEFF'));
  assert.ok(csv.includes('"أ, ""ب""","","","manual"\r\n'));
  assert.ok(!keywordCsv([], { bom: false }).startsWith('\uFEFF'));
});
test('CSV neutralizes spreadsheet formulas even with leading whitespace', () => {
  for (const keyword of ['=1+1', '+1', '-1', '@SUM', ' \t=1', '\ttext', '\rtext']) {
    assert.ok(keywordCsv([{ keyword }], { bom: false }).includes('"' + "'" + keyword + '"'));
  }
});
