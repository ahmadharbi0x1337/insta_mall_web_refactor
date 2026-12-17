/*
Pseudocode:
Objective: define the single reducer-owned application state without coupling it to transport DTOs.
Input: UI domain models, session identity, cart items, and resource lifecycle updates.
Process: keep each remote resource independently idle/loading/success/error; keep cart local and
session-ready separate from network loading; expose selectors-friendly normalized state.
Output: stable state types used by actions, reducer, provider, and preview diagnostics.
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

export type ResourceStatus = "idle" | "loading" | "success" | "error";

export interface ResourceState<T> {
  status: ResourceStatus;
  data: T;
  error: string | null;
  lastUpdated: number | null;
}

export interface AppState {
  session: {
    status: "restoring" | "anonymous" | "authenticated";
    currentUser: UserProfile | null;
    activeRole: UserProfile["role"];
  };
  catalog: {
    products: ResourceState<Product[]>;
    shops: ResourceState<Shop[]>;
  };
  customer: {
    orders: ResourceState<MasterOrder[]>;
  };
  shop: {
    overview: ResourceState<ShopOverview | null>;
    products: ResourceState<Product[]>;
    orders: ResourceState<ShopSubOrder[]>;
  };
  admin: {
    stats: ResourceState<AdminStats | null>;
    users: ResourceState<AdminUser[]>;
    shops: ResourceState<Shop[]>;
  };
  cart: CartItem[];
  globalError: string | null;
}

export const emptyResource = <T,>(data: T): ResourceState<T> => ({
  status: "idle",
  data,
  error: null,
  lastUpdated: null,
});

export const initialAppState: AppState = {
  session: {
    status: "restoring",
    currentUser: null,
    activeRole: "user",
  },
  catalog: {
    products: emptyResource<Product[]>([]),
    shops: emptyResource<Shop[]>([]),
  },
  customer: { orders: emptyResource<MasterOrder[]>([]) },
  shop: {
    overview: emptyResource<ShopOverview | null>(null),
    products: emptyResource<Product[]>([]),
    orders: emptyResource<ShopSubOrder[]>([]),
  },
  admin: {
    stats: emptyResource<AdminStats | null>(null),
    users: emptyResource<AdminUser[]>([]),
    shops: emptyResource<Shop[]>([]),
  },
  cart: [],
  globalError: null,
};
