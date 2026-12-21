# Contributing to Khattit | المساهمة في خطِّط

Khattit is an Arabic-first marketing-planning application. Useful, reviewable contributions are welcome from developers, testers, designers, and marketing practitioners.

## Start here

1. Open or select an issue with a reproducible problem, a documented use case, or a well-defined improvement. Discuss large changes before implementing them.
2. Fork the repository and create a branch. Keep changes small enough to review, but do not split one logical fix merely to increase the number of submissions.
3. Run the relevant tests and document how the change was verified. Use only synthetic or permissioned sample data; never share production credentials or customer data.
4. Submit a pull request describing the motivation, behavior, test results, and any limitations. Disclose generated code where material; review and understand all code you submit.
5. Respond to review comments. Maintainers may request changes, decline low-value or duplicate submissions, or merge only after the contribution is ready.

## Standalone toolkit: no Laravel setup needed

Node.js 22+:

```bash
cd packages/marketing-toolkit
npm test
npm run check
npm pack --dry-run
```

The package uses Node's built-in test runner and has no runtime dependencies. New calculations should include normal cases, zero/undefined denominators, invalid inputs, and boundary cases. Arabic text handling must preserve original display text and explicitly document normalization choices.

## Application

Follow [installation](docs/INSTALLATION.md). Use a disposable local database and non-production credentials. Run the relevant Laravel tests and front-end build where available. User-visible features should preserve RTL layouts and Arabic text.

## What we value

- Real bug reports with reproducible steps and expected vs actual behavior.
- Regression tests that fail before a fix and pass afterwards.
- Accessibility and internationalization improvements with before/after evidence.
- Minimal runnable integration examples in other projects.
- Accurate documentation based on real behavior.

No artificial contributions, star exchanges, automated pull-request spam, copied work, or contributions counted simply for an external benefit.

By submitting original contributions, you agree to the repository's MIT licensing terms, subject to third-party rights and notices. See [LICENSE](LICENSE).

## المشاركة بالعربية

ابدأ بمشكلة واضحة أو تحسين له استخدام فعلي. أرفق خطوات إعادة الإنتاج والاختبارات، ولا ترفع بيانات حقيقية أو مفاتيح API. نراجع جودة المساهمة وأثرها، وليس عدد الطلبات.
