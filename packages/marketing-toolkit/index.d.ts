export interface KeywordIdea { keyword: string; volume: number | string | null; difficulty: string | null; source: string }
export function campaignReturn(input: { revenue: number; adCost: number; otherCosts?: number[] }): { totalCost: number; netReturn: number; roiPercent: number | null; roas: number | null };
export function conversionMetrics(input: { visitors: number; conversions: number; valuePerConversion: number; acquisitionCost: number; targetRate: number }): { conversionRate: number | null; revenue: number; costPerConversion: number | null; netReturn: number; projectedConversions: number; projectedRevenue: number; revenueChange: number; revenueChangePercent: number | null };
export function budgetScenario(input: { targetRevenue: number; averageOrderValue: number; conversionRate: number; cpc: number; days: number }): { requiredOrders: number; requiredClicks: number; totalBudget: number; dailyBudget: number; costPerOrder: number | null; targetRoas: number | null };
export function arabicKeywordKey(value: string): string;
export function uniqueKeywords(values: string[]): string[];
export function suggestArabicKeywords(seed: string): KeywordIdea[];
export function keywordCsv(rows: KeywordIdea[], options?: { bom?: boolean }): string;
