# Mock Preview Mode

Set `NEXT_PUBLIC_DATA_PROVIDER=mock` in a development environment. The production configuration resolves to the real API provider even if a mock value is accidentally supplied.

The catalog provider uses bundled product and shop fixtures and supports these URL scenarios:

- `?mockScenario=default`: normal discovery data.
- `?mockScenario=empty-catalog`: successful request with no products.
- `?mockScenario=slow-network`: delayed shop and product responses for skeleton validation.
- `?mockScenario=catalog-error`: rejected product request for error/retry validation.

Mock data uses the same `Product` and `Shop` UI models as the API adapter. It is suitable for reviewing the storefront, category filters, search, product detail, and cart interactions without a running backend. Authenticated checkout, seller mutations and admin mutations remain real API flows unless a dedicated mock mutation provider is added in a future slice.

Preview analytics are stored in `sessionStorage` under `instamall.preview.analytics`; they never contain tokens, passwords, phone numbers or national IDs.
