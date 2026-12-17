/*
Pseudocode:
Objective: define frontend service boundaries that can use API or mock providers.
Input: UI query objects and domain models.
Process: keep provider contracts independent from NestJS DTOs and allow deterministic preview
fixtures to satisfy the same interface as the real adapter.
Output: catalog provider contract and mock scenario types for preview/QA wiring.
*/
import type { Product, Shop } from "@/types/instamall";

export interface ProductQuery { search?: string; category?: string; shopId?: string; page?: number; pageSize?: number; }
export interface ProductPage { items: Product[]; total: number; page: number; pageSize: number; }
export interface CatalogProvider {
  listProducts(query?: ProductQuery, signal?: AbortSignal): Promise<ProductPage>;
  listShops(signal?: AbortSignal): Promise<Shop[]>;
}

export type MockScenario = "default" | "empty-catalog" | "slow-network" | "catalog-error";

export const getMockScenario = (): MockScenario => {
  if (typeof window === "undefined") return "default";
  const value = new URLSearchParams(window.location.search).get("mockScenario");
  return ["empty-catalog", "slow-network", "catalog-error"].includes(value ?? "") ? value as MockScenario : "default";
};
