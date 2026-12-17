/*
Pseudocode:
Objective: make every state transition explicit and inspectable.
Input: lifecycle events from services and user interactions from feature containers.
Process: describe request starts, successes, failures, session changes, and cart mutations as a
closed discriminated union; keep transport details outside the reducer.
Output: exhaustive AppAction union for app-reducer.ts.
*/
import type {
  AdminStats,
  AdminUser,
  CartItem,
  MasterOrder,
  Product,
  Shop,
  ShopOverview,
  ShopSubOrder,
  UserProfile,
} from "@/types/instamall";

export type ResourceKey =
  | "catalog.products"
  | "catalog.shops"
  | "customer.orders"
  | "shop.overview"
  | "shop.products"
  | "shop.orders"
  | "admin.stats"
  | "admin.users"
  | "admin.shops";

export type ResourcePayload = {
  "catalog.products": Product[];
  "catalog.shops": Shop[];
  "customer.orders": MasterOrder[];
  "shop.overview": ShopOverview | null;
  "shop.products": Product[];
  "shop.orders": ShopSubOrder[];
  "admin.stats": AdminStats | null;
  "admin.users": AdminUser[];
  "admin.shops": Shop[];
};

export type AppAction =
  | { type: "SESSION_RESTORED"; user: UserProfile | null }
  | { type: "SESSION_LOGGED_IN"; user: UserProfile }
  | { type: "SESSION_LOGGED_OUT" }
  | { type: "SESSION_ROLE_CHANGED"; role: UserProfile["role"] }
  | { type: "RESOURCE_LOAD_STARTED"; key: ResourceKey }
  | {
      [K in ResourceKey]: {
        type: "RESOURCE_LOAD_SUCCEEDED";
        key: K;
        data: ResourcePayload[K];
      };
    }[ResourceKey]
  | { type: "RESOURCE_LOAD_FAILED"; key: ResourceKey; error: string }
  | { type: "CART_ITEM_ADDED"; item: CartItem }
  | { type: "CART_ITEM_UPDATED"; productId: string; quantity: number }
  | { type: "CART_ITEM_REMOVED"; productId: string }
  | { type: "CART_CLEARED" }
  | { type: "GLOBAL_ERROR_CLEARED" }
  | { type: "GLOBAL_ERROR_SET"; error: string };
