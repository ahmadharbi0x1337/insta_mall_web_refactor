/*
Pseudocode:
Objective: reduce every application event into a predictable next state.
Input: AppState and an exhaustive AppAction.
Process: update only the affected resource or interaction slice, preserve unrelated data, remove
items when quantity reaches zero, and reset role-scoped resources on logout.
Output: pure reducer suitable for browser runtime, mock preview, and future state inspection.
*/
import type { AppAction, ResourceKey } from "./app-actions";
import type { AppState, ResourceState } from "./app-state";
import { initialAppState } from "./app-state";

const updateResource = <T,>(
  state: ResourceState<T>,
  action: "start" | "success" | "error",
  value?: T,
  error?: string,
): ResourceState<T> => {
  if (action === "start") return { ...state, status: "loading", error: null };
  if (action === "error") {
    return { ...state, status: "error", error: error ?? "Request failed" };
  }
  return {
    status: "success",
    data: value as T,
    error: null,
    lastUpdated: Date.now(),
  };
};

const setResource = (state: AppState, key: ResourceKey, next: ResourceState<unknown>): AppState => {
  const [area, name] = key.split(".") as [keyof AppState, string];
  return { ...state, [area]: { ...(state[area] as object), [name]: next } } as AppState;
};

const getResource = (state: AppState, key: ResourceKey): ResourceState<unknown> =>
  key.split(".").reduce<unknown>((value, segment) => (value as Record<string, unknown>)[segment], state) as ResourceState<unknown>;

export const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case "SESSION_RESTORED":
    case "SESSION_LOGGED_IN":
      return {
        ...state,
        session: {
          status: action.user ? "authenticated" : "anonymous",
          currentUser: action.user,
          activeRole: action.user?.role ?? "user",
        },
        globalError: null,
      };
    case "SESSION_LOGGED_OUT":
      return {
        ...initialAppState,
        session: { status: "anonymous", currentUser: null, activeRole: "user" },
        cart: state.cart,
      };
    case "SESSION_ROLE_CHANGED":
      return { ...state, session: { ...state.session, activeRole: action.role } };
    case "RESOURCE_LOAD_STARTED":
      return setResource(state, action.key, updateResource(getResource(state, action.key), "start"));
    case "RESOURCE_LOAD_SUCCEEDED": {
      return setResource(state, action.key, updateResource(getResource(state, action.key), "success", action.data));
    }
    case "RESOURCE_LOAD_FAILED": {
      return setResource(state, action.key, updateResource(getResource(state, action.key), "error", undefined, action.error));
    }
    case "CART_ITEM_ADDED": {
      const existing = state.cart.find((item) => item.productId === action.item.productId);
      return {
        ...state,
        cart: existing
          ? state.cart.map((item) => item.productId === action.item.productId ? { ...item, quantity: item.quantity + action.item.quantity } : item)
          : [...state.cart, action.item],
      };
    }
    case "CART_ITEM_UPDATED":
      return {
        ...state,
        cart: action.quantity <= 0
          ? state.cart.filter((item) => item.productId !== action.productId)
          : state.cart.map((item) => item.productId === action.productId ? { ...item, quantity: action.quantity } : item),
      };
    case "CART_ITEM_REMOVED":
      return { ...state, cart: state.cart.filter((item) => item.productId !== action.productId) };
    case "CART_CLEARED":
      return { ...state, cart: [] };
    case "GLOBAL_ERROR_CLEARED":
      return { ...state, globalError: null };
    case "GLOBAL_ERROR_SET":
      return { ...state, globalError: action.error };
    default:
      return state;
  }
};
