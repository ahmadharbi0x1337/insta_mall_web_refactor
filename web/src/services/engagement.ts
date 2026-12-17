/*
Pseudocode:
Objective: add privacy-conscious analytics and recommendations without inventing a backend API.
Input: approved product interaction events and catalog models.
Process: keep only non-sensitive event fields, queue analytics in memory for preview, and derive
local recommendations from recent product/category interactions until a backend provider exists.
Output: provider interfaces plus mock implementations that can be replaced by API adapters.
*/
import type { Product } from "@/types/instamall";

export type AnalyticsEventName = "product_viewed" | "search_submitted" | "filter_applied" | "cart_item_added" | "checkout_completed";
export interface AnalyticsEvent { name: AnalyticsEventName; occurredAt: string; productId?: string; category?: string; query?: string; }

export interface AnalyticsProvider { track(event: AnalyticsEvent): Promise<void>; }
export interface RecommendationProvider { getForUser(products: Product[], recentProductIds: string[]): Promise<Product[]>; }

export const createPreviewAnalyticsProvider = (): AnalyticsProvider => ({
  track: async (event) => {
    if (typeof window !== "undefined") {
      const key = "instamall.preview.analytics";
      const previous = JSON.parse(window.sessionStorage.getItem(key) ?? "[]") as AnalyticsEvent[];
      window.sessionStorage.setItem(key, JSON.stringify([...previous.slice(-49), event]));
    }
  },
});

export const createLocalRecommendationProvider = (): RecommendationProvider => ({
  getForUser: async (products, recentProductIds) => {
    const recent = new Set(recentProductIds);
    const recentProducts = products.filter((product) => recent.has(product.id));
    const categories = new Set(recentProducts.map((product) => product.category));
    return products.filter((product) => !recent.has(product.id) && categories.has(product.category)).slice(0, 8);
  },
});
