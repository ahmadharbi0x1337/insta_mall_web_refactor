/*
Pseudocode:
Objective: render an accessible loading state for route navigation.
Input: none.
Process: resolve the active locale and render the localized orbital loader.
Output: an accessible, animated marketplace loading screen.
*/
"use client";

import LuxuryOrbitalHero from "@/components/LuxuryOrbitalHero";
import { useLocale, useTranslations } from "next-intl";

const RouteLoading = () => {
  const locale = useLocale();
  const t = useTranslations("common");

  return (
    <LuxuryOrbitalHero
      variant="loader"
      locale={locale}
      loadingLabel={t("loading")}
    />
  );
};

export default RouteLoading;
