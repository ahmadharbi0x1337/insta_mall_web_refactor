/*
Pseudocode:
Objective: expose reducer-owned state and dispatch without forcing all legacy screens to migrate at once.
Input: child React tree.
Process: initialize appReducer, provide state and dispatch through context, and keep this provider
compatible with the existing InstaMall store during the staged migration.
Output: a stable AppStateContext for new feature slices and selectors.
*/
"use client";

import { createContext, useContext, useReducer, type Dispatch, type ReactNode } from "react";
import type { AppAction } from "./app-actions";
import { appReducer } from "./app-reducer";
import { initialAppState, type AppState } from "./app-state";

interface AppStateContextValue { state: AppState; dispatch: Dispatch<AppAction>; }
const AppStateContext = createContext<AppStateContextValue | null>(null);

export const useAppState = (): AppStateContextValue => {
  const value = useContext(AppStateContext);
  if (!value) throw new Error("useAppState must be used within AppStateProvider");
  return value;
};

interface AppStateProviderProps { children: ReactNode; }

export const AppStateProvider = ({ children }: AppStateProviderProps) => {
  const [state, dispatch] = useReducer(appReducer, initialAppState);
  return <AppStateContext.Provider value={{ state, dispatch }}>{children}</AppStateContext.Provider>;
};
