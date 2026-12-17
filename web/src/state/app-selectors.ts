/*
Pseudocode:
Objective: expose stable derived views so components do not know reducer storage shape.
Input: AppState and feature-specific selectors.
Process: calculate cart count, identity readiness, active session, and resource status without
mutating state or duplicating business rules in pages.
Output: small pure selectors for storefront, checkout, shop, admin, and route guards.
*/
import type { AppState } from "./app-state";

export const selectCurrentUser = (state: AppState) => state.session.currentUser;
export const selectIsSessionReady = (state: AppState) => state.session.status !== "restoring";
export const selectCartCount = (state: AppState) => state.cart.reduce((sum, item) => sum + item.quantity, 0);
export const selectCartTotal = (state: AppState) => state.cart.reduce((sum, item) => sum + item.unitPriceSyp * item.quantity, 0);
export const selectIdentityComplete = (state: AppState) => Boolean(state.session.currentUser?.phone && state.session.currentUser?.nationalId);
export const selectResourceBusy = (state: AppState, key: keyof AppState["catalog"] | keyof AppState["customer"] | keyof AppState["shop"] | keyof AppState["admin"]) => {
  const groups = [state.catalog, state.customer, state.shop, state.admin];
  return groups.some((group) => key in group && (group as Record<string, { status: string }>)[key]?.status === "loading");
};
