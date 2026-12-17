# InstaMall Web QA Checklist

## Customer

- [ ] Guest can browse the catalog and store directory.
- [ ] Search and category/shop filters update results and preserve URL state.
- [ ] Product detail exposes title, shop, image, description and SYP price.
- [ ] Add-to-cart gives accessible confirmation and updates the cart count.
- [ ] Checkout requires authentication and complete identity without losing the cart.
- [ ] Duplicate submission is prevented.
- [ ] A successful order is not reported as failed when a follow-up refresh fails.
- [ ] Orders are grouped by master order and shop sub-order.
- [ ] Pending, confirmed, completed, cancelled and expired states are distinct.

## Shop and admin

- [ ] Shop routes wait for session restoration before redirecting.
- [ ] Product create/edit uses one shared form.
- [ ] Expired sub-order actions are disabled with an explanation.
- [ ] Admin user data excludes phone, national ID and fabricated order counts.
- [ ] Tables have mobile alternatives or accessible horizontal scrolling.

## State and providers

- [ ] `mock` mode covers default, empty, slow and error scenarios.
- [ ] Each resource has independent loading/error/empty states.
- [ ] Browser cache excludes tokens and private data.
- [ ] Analytics events use the allowlisted schema.

## WCAG and RTL

- [ ] Keyboard-only navigation reaches all controls.
- [ ] Focus is visible and dialogs restore focus.
- [ ] Icon-only actions have accessible names.
- [ ] Async errors and success messages use live regions.
- [ ] Text and status are not conveyed by color alone.
- [ ] Arabic and English have correct direction and logical spacing.
- [ ] Reduced motion removes non-essential transitions.

## Commands

```bash
npm run lint
npm run build
```
