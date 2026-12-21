# Marketing Toolkit | أدوات التسويق

A small Arabic-first, dependency-free JavaScript library from the Khattit marketing-planning project. It separates reusable calculations and keyword planning from the Vue/Laravel application: developers can use it without a server, API key, database, browser tracking, or AI service.

**Status:** initial preview (0.1.0). Source is available in this repository; the package is not yet published to a registry. No adoption or download statistics are claimed.

## Quick start

Clone the repository and run the tests using Node.js 22 or later:

```sh
git clone https://github.com/alfainternational/learn.git
cd learn/packages/marketing-toolkit
npm test
npm pack --dry-run
```

Install from a local checkout in another project:

```sh
npm install /path/to/learn/packages/marketing-toolkit
```

An installable tarball is also distributed via the project's [GitHub releases](https://github.com/alfainternational/learn/releases). Once the 0.1.0 preview is listed there, install that specific asset without an npm account:

```sh
npm install https://github.com/alfainternational/learn/releases/download/marketing-toolkit-v0.1.0/alfainternational-marketing-toolkit-0.1.0.tgz
```

```js
import {
  campaignReturn, conversionMetrics, budgetScenario,
  suggestArabicKeywords, uniqueKeywords, keywordCsv
} from '@alfainternational/marketing-toolkit';

campaignReturn({ revenue: 100000, adCost: 20000, otherCosts: [5000] });
// { totalCost: 25000, netReturn: 75000, roiPercent: 300, roas: 5 }

conversionMetrics({
  visitors: 10000, conversions: 200, valuePerConversion: 500,
  acquisitionCost: 5000, targetRate: 5
});
// conversionRate: 2; projectedConversions: 500

budgetScenario({
  targetRevenue: 100000, averageOrderValue: 500,
  conversionRate: 2, cpc: 2, days: 30
});
// requiredOrders: 200; requiredClicks: 10000; totalBudget: 20000

const ideas = suggestArabicKeywords('تسويق رقمي');
const csv = keywordCsv(ideas); // UTF-8 BOM by default for Arabic spreadsheet import
uniqueKeywords(['إعلان', 'إِعلان', 'اعلان']); // ['إعلان']
```

## API contracts

| Function | Meaning and constraints |
| --- | --- |
| `campaignReturn` | ROI = (revenue − modeled costs) / modeled costs × 100; ROAS = revenue / ad spend. Revenue and costs must use the same currency. |
| `conversionMetrics` | Visitor counts and conversion counts are non-negative integers, with at most one conversion per visitor. Projected conversions use the user-provided target rate. |
| `budgetScenario` | Estimates clicks and spend from user assumptions; required counts round upward. Positive sales targets require nonzero order value and conversion rate. |
| `arabicKeywordKey` | Unicode normalization, Arabic diacritic/tatweel removal, alef folding and Arabic/Persian digit mapping; comparison only, not display or stemming. |
| `uniqueKeywords` | Keeps the first display spelling of each nonempty normalized keyword. |
| `suggestArabicKeywords` | Deterministic Arabic template suggestions; volume and difficulty are always unknown. It is not a search-volume service. |
| `keywordCsv` | Quotes all fields, escapes quotes and neutralizes formula-like values for spreadsheet imports. The optional BOM defaults to true. |

Numeric inputs must be actual finite non-negative numbers; invalid inputs throw. Percentages are in 0–100. Undefined ratios return `null`, not fabricated zeroes. Outputs are unrounded except projected/required counts. Monetary values are scenario outputs, not audited profit or financial advice. Use consistent currency and validate your business assumptions.

Formula neutralization intentionally prefixes risky CSV values with an apostrophe. Exported keyword data is not transmitted. Test spreadsheet behavior under your target import settings.

## العربية

مكتبة مستقلة لحساب مؤشرات التسويق، ومحاكاة معدل التحويل، وتقدير الميزانية، واقتراح الكلمات العربية، وتصدير CSV. تعمل دون خدمات خارجية. جميع الأرقام تعتمد على مدخلات المستخدم؛ لا تدّعي المكتبة معرفة حجم البحث الفعلي أو صعوبة المنافسة. القيم التي لا يمكن حسابها تُعاد بصيغة `null`.

المساهمات مرحب بها، خصوصًا أمثلة دمج المكتبة في مشاريع حقيقية، ودعم حالات اللغة العربية، واختبارات حالات الحدود. راجع [دليل المساهمة](../../CONTRIBUTING.md).

## License

MIT — see [LICENSE](LICENSE).
