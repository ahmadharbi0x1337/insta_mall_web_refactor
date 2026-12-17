# GitHub Pages mock preview

The repository publishes a static, web-only preview from `web/` through `.github/workflows/web-pages.yml`.

## Preview URL

After the workflow succeeds on `main`, the expected project URL is:

`https://ahmadharbi0x1337.github.io/insta_mall_web_refactor/`

GitHub Pages must be enabled with **GitHub Actions** as the source in the repository Pages settings. The workflow owns the build and deployment; it does not modify `backend/` or `mobile/`.

## Build contract

The workflow runs all available frontend checks before publishing:

```text
npm ci
npm run lint
npx tsc --noEmit
npm run build
```

The build uses:

- `STATIC_EXPORT=true` for Next.js static export mode.
- `NEXT_PUBLIC_STATIC_PREVIEW=true` to permit mock mode in a production-mode build.
- `NEXT_PUBLIC_DATA_PROVIDER=mock` so the preview has deterministic catalog data without a backend.
- `NEXT_PUBLIC_BASE_PATH=/insta_mall_web_refactor` for project-site asset URLs.

The preview includes the bundled catalog, product pages, store directory, filtering, cart UI, recommendations, analytics preview, loading states, and empty/error scenario support. Backend authentication, checkout submission, live orders, shop mutations, admin mutations, and `/api` rewrites are intentionally unavailable in this static preview. Production/API mode remains the default outside this explicit preview configuration.
