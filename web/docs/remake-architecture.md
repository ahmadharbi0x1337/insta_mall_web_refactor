# InstaMall Web Remake Architecture

## Scope

This is a frontend-only remake. All changes stay under `web/`; `backend/` and `mobile/` are read-only references. The browser calls the separate backend through `/api/*` rewrites. The backend remains authoritative for authorization, identity, prices, availability, orders, and lifecycle rules.

## Experience boundaries

- `storefront`: public discovery, product detail, stores, cart, checkout and customer orders.
- `shop`: seller overview, products and sub-orders.
- `admin`: platform metrics, users and shops.
- `components/ui`: accessible primitives and interaction mechanics.
- `services`: provider-neutral use cases and adapters.
- `state`: reducer-owned client state and selectors.
- `mock`: deterministic preview data and failure scenarios.

## State model

Remote resources use independent `idle/loading/success/error` states. Session restoration is separate from resource loading. The cart is local because the backend has no cart endpoint. Reducer actions describe state transitions; services perform effects; route components compose feature UI.

The migration is intentionally compatibility-first: existing store APIs remain available while screens move to selectors and feature services. A feature is not considered migrated until it has independent loading, error, empty and retry behavior.

## Rendering strategy

- Server: locale shell, document metadata and public static structure.
- ISR/SSG: only public pages whose data can be fetched without a browser JWT and whose freshness policy is documented.
- Client: cart, checkout, authenticated account, shop and admin flows, search, filtering, dialogs and live interaction.
- Metadata: product and shop routes use server metadata only for backend-provided facts.

Do not move JWT-local-storage authentication to the server in this frontend-only project.

## Cache strategy

The browser cache is a versioned, TTL-bound cache for non-sensitive catalog data. It supports memory and session storage. A Redis provider is documented as a future integration point only: activating Redis requires an authorized server-side runtime and must not be simulated in the frontend.

## Analytics and recommendations

Analytics accepts an explicit allowlisted event contract. No password, token, national ID, private phone number or raw order details are sent. Preview mode stores events in session storage for inspection. Recommendations are rule-based and local until a backend provider is approved.

## Preview mode

Set `NEXT_PUBLIC_DATA_PROVIDER=mock` in development. Use `?mockScenario=empty-catalog`, `slow-network`, or `catalog-error` to exercise states. Production always resolves mock requests back to the API provider.

## Quality gates

Run `npm run lint` and `npm run build`. Accessibility review covers keyboard navigation, focus, labels, live regions, dialogs, table semantics, contrast, RTL, and reduced motion. CI configuration is intentionally not added outside `web/` under the current scope rule; an external CI runner can invoke these commands from this directory.
