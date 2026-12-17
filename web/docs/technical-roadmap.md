# Web Remake Technical Roadmap

## Delivery slices

1. Establish tokens, navigation, route states and mock provider contracts.
2. Rebuild public discovery: guest browsing, mobile search, categories, filters and product metadata.
3. Rebuild cart, identity gate, checkout recovery and grouped order tracking.
4. Rebuild shop operations with shared product editing and responsive order actions.
5. Rebuild admin operations with privacy-safe directories and honest metrics.
6. Remove verified template-only routes and complete documentation.

## UX state matrix

Every data-bound feature must distinguish initial loading, refreshing, empty, error, unauthorized, and successful states. A slow network must not look empty. A failed refresh after a successful mutation must not claim the mutation failed.

## Accessibility baseline

Use logical RTL properties, semantic headings, visible focus, keyboard-operable controls, labelled icon buttons, dialog focus management, `aria-live` for async feedback, table semantics, accessible form errors, reduced-motion alternatives and status text that does not rely on color alone.

## Backend-dependent items

Redis, new analytics endpoints, persistent recommendations, payment, delivery, reviews, inventory and new authorization rules are not implementable solely inside `web/`. The frontend provides interfaces, local preview providers and documented integration points without fabricating production behavior.

## CI/CD decision

Under the explicit web-only constraint, GitHub Actions files cannot be added because they live under `.github/`. The repository owner can configure a runner to execute `npm ci`, `npm run lint`, and `npm run build` with `web/` as its working directory. If `.github/` becomes allowed later, add a minimal workflow rather than duplicating QA logic in YAML.
