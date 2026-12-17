/*
Pseudocode:
Objective: render an accessible loading state that resembles the marketplace content being loaded.
Input: active locale and common loading translation.
Process: show a compact branded header, hero block, service cards, and product-card skeletons;
avoid long-running animation and avoid blocking the whole viewport with decorative 3D motion.
Output: responsive, reduced-motion-friendly marketplace loading experience.
*/
"use client";

import { useLocale, useTranslations } from "next-intl";

const RouteLoading = () => {
  const locale = useLocale();
  const t = useTranslations("common");

  return (
    <main className="min-h-screen bg-bg px-4 py-6 sm:px-6 lg:px-8" aria-busy="true" aria-live="polite">
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="flex items-center justify-between"><div className="h-10 w-32 animate-pulse rounded-pill bg-low" /><div className="h-10 w-28 animate-pulse rounded-pill bg-low" /></div>
        <section className="grid gap-6 rounded-hero border border-line bg-surface p-6 shadow-product sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center"><div className="space-y-4"><div className="h-4 w-32 animate-pulse rounded-pill bg-low" /><div className="h-12 w-full max-w-xl animate-pulse rounded-form bg-low" /><div className="h-5 w-full max-w-lg animate-pulse rounded-pill bg-low" /><div className="h-11 w-40 animate-pulse rounded-pill bg-low" /></div><div className="aspect-[4/3] animate-pulse rounded-card bg-low" /></section>
        <p className="text-center text-sm font-semibold text-muted">{t("loading")} · {locale === "ar" ? "نجهز لك تجربة التسوق" : "Preparing your shopping experience"}</p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{Array.from({ length: 4 }, (_, index) => <div key={index} className="h-24 animate-pulse rounded-card border border-line bg-surface" />)}</div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">{Array.from({ length: 8 }, (_, index) => <div key={index} className="space-y-3 rounded-card border border-line bg-surface p-4"><div className="aspect-[4/3] animate-pulse rounded-form bg-low" /><div className="h-3 w-1/3 animate-pulse rounded-pill bg-low" /><div className="h-5 w-3/4 animate-pulse rounded-pill bg-low" /><div className="h-9 animate-pulse rounded-pill bg-low" /></div>)}</div>
      </div>
    </main>
  );
};

export default RouteLoading;
