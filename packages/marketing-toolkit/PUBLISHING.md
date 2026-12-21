# Publishing the toolkit / نشر المكتبة

## GitHub release
The release workflow runs for the package manifest or release workflow updates on main. It tests the package, builds a dependency-free npm tarball, and creates a preview release and tag. An existing release is not overwritten. The package is installable directly from the GitHub Release asset.

## npm registry (maintainer authorization required)
The npm namespace `@alfainternational` must be owned by the maintainer or an authorized organization. Do not publish under another person's scope. The npm registry account and two-factor authentication are not supplied by GitHub access.

For the first public publication, follow the official [public scoped package documentation](https://docs.npmjs.com/creating-and-publishing-scoped-public-packages/). From an authenticated local npm CLI, use:

```sh
cd packages/marketing-toolkit
npm whoami
npm run check
npm pack --dry-run
npm publish --access public
```

To enable subsequent tokenless CI publishing, configure the package's [trusted publisher](https://docs.npmjs.com/trusted-publishers/) in npm settings:
- GitHub user/organization: `alfainternational`
- Repository: `learn`
- Workflow filename: `publish-marketing-toolkit-npm.yml`
- Environment: blank unless a protected GitHub environment is configured.

The manual workflow will run only on the default branch of this repository. It does not accept external code or store an npm access token. Run it for a new version only after the trusted publisher is configured. Do not commit credentials or publish the whole Laravel app as this package.

## العربية

إصدار GitHub مستقل وقابل للتثبيت. أما النشر إلى npm فيحتاج حسابًا يملك نطاق المكتبة، والتحقق الثنائي أو إعداد النشر الموثوق حسب خدمة npm. لا تنشر كلمات المرور أو المفاتيح داخل المستودع.
