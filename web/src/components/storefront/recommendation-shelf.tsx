/*
Pseudocode:
Objective: make the client-side recommendation service visible and useful in the marketplace.
Input: active catalog products and the current product IDs already shown in the main grid.
Process: read only recent product IDs from local storage, ask the local provider for related products,
then render a compact shelf; fall back to curated catalog items when no history exists.
Output: responsive recommendation row with honest preview-mode labeling.
*/
"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import ProductCard from "@/components/storefront/product-card";
import { createLocalRecommendationProvider } from "@/services/engagement";
import type { Product } from "@/types/instamall";

type RecommendationShelfProps = { products: Product[] };

const RecommendationShelf = ({ products }: RecommendationShelfProps) => {
  const t = useTranslations("storefront.recommendations");
  const [recommendations, setRecommendations] = useState<Product[]>([]);

  useEffect(() => {
    const recent = JSON.parse(window.localStorage.getItem("instamall.recent.products") ?? "[]") as string[];
    void createLocalRecommendationProvider().getForUser(products, recent).then((items) => {
      setRecommendations(items.length ? items : products.slice(0, 4));
    });
  }, [products]);

  if (!recommendations.length) return null;

  return (
    <section aria-labelledby="recommendations-heading" className="space-y-4">
      <div className="flex items-end justify-between gap-4">
        <div><p className="text-sm font-semibold text-red">{t("eyebrow")}</p><h2 id="recommendations-heading" className="mt-1 text-2xl font-bold text-text">{t("title")}</h2><p className="mt-1 text-sm text-muted">{t("description")}</p></div>
        <span className="hidden rounded-pill bg-low px-3 py-1 text-xs font-semibold text-muted sm:inline-flex">{t("previewBadge")}</span>
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">{recommendations.slice(0, 4).map((product) => <ProductCard key={product.id} product={product} />)}</div>
    </section>
  );
};

export default RecommendationShelf;
