/*
Pseudocode:
Objective: centralize runtime provider decisions without leaking environment checks into features.
Input: public environment variables and safe browser defaults.
Process: normalize api/mock mode, feature flags, and reduced-motion preference; never enable mock
mode accidentally in production builds.
Output: typed immutable runtime configuration used by service factories and diagnostics.
*/
export type DataProviderMode = "api" | "mock";

const readBoolean = (value: string | undefined, fallback: boolean): boolean => {
  if (value === undefined) return fallback;
  return value.toLowerCase() === "true";
};

const requestedMode = process.env.NEXT_PUBLIC_DATA_PROVIDER;
const isStaticPreview = process.env.NEXT_PUBLIC_STATIC_PREVIEW === "true";
const mode: DataProviderMode = requestedMode === "mock" && (process.env.NODE_ENV !== "production" || isStaticPreview) ? "mock" : "api";

export const providerConfig = {
  dataMode: mode,
  recommendationsEnabled: readBoolean(process.env.NEXT_PUBLIC_ENABLE_RECOMMENDATIONS, true),
  analyticsEnabled: readBoolean(process.env.NEXT_PUBLIC_ENABLE_ANALYTICS, false),
  reducedMotion: readBoolean(process.env.NEXT_PUBLIC_REDUCED_MOTION, false),
} as const;
