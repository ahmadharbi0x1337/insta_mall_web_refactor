/*
Pseudocode:
Objective: give marketplace discovery the familiar filter-and-sort workflow expected from Arabic ecommerce.
Input: current URL filters, available categories/shops, and catalog price bounds.
Process: edit local form state, then serialize only meaningful values into a shareable URL.
Output: responsive desktop/mobile toolbar with accessible controls and a clear-filters action.
*/
"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import { localizeCategory, localizeShopName } from "@/utils/localize-catalog-text";
import type { Shop } from "@/types/instamall";

type CatalogToolbarProps = {
  categories: string[];
  shops: Shop[];
  locale: string;
  minBound: number;
  maxBound: number;
};

const CatalogToolbar = ({ categories, shops, locale, minBound, maxBound }: CatalogToolbarProps) => {
  const t = useTranslations("storefront");
  const router = useRouter();
  const searchParams = useSearchParams();
  const [minPrice, setMinPrice] = useState(searchParams.get("minPrice") ?? "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") ?? "");
  const [category, setCategory] = useState(searchParams.get("category") ?? "all");
  const [shopId, setShopId] = useState(searchParams.get("shopId") ?? "all");
  const [sort, setSort] = useState(searchParams.get("sort") ?? "relevance");

  const apply = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = new URLSearchParams(searchParams.toString());
    const parsedMin = minPrice === "" ? undefined : Number(minPrice);
    const parsedMax = maxPrice === "" ? undefined : Number(maxPrice);
    const reversed = parsedMin !== undefined && parsedMax !== undefined && parsedMin > parsedMax;
    const normalizedMin = reversed ? parsedMax : parsedMin;
    const normalizedMax = reversed ? parsedMin : parsedMax;
    const values: Record<string, string> = {
      category,
      shopId,
      minPrice: normalizedMin === undefined || Number.isNaN(normalizedMin) ? "" : String(normalizedMin),
      maxPrice: normalizedMax === undefined || Number.isNaN(normalizedMax) ? "" : String(normalizedMax),
      sort,
      page: "1",
    };
    setMinPrice(values.minPrice);
    setMaxPrice(values.maxPrice);
    Object.entries(values).forEach(([key, value]) => {
      if (value && value !== "all" && !(key === "sort" && value === "relevance")) next.set(key, value);
      else next.delete(key);
    });
    router.push(`/?${next.toString()}#products-section`);
  };

  const clear = () => {
    setMinPrice("");
    setMaxPrice("");
    setCategory("all");
    setShopId("all");
    setSort("relevance");
    router.push("/#products-section");
  };

  return (
    <div className="rounded-card border border-line bg-surface p-4 shadow-product sm:p-5">
      <form onSubmit={apply} className="grid gap-4 lg:grid-cols-[1.4fr_1.4fr_1fr_auto] lg:items-end">
        <label className="grid gap-2 text-sm font-semibold text-text">
          {t("catalog.categoryFilter")}
          <select value={category} onChange={(event) => setCategory(event.target.value)} className="h-11 rounded-form border border-line bg-bg px-3 text-sm font-normal text-text outline-none focus:border-red focus:ring-2 focus:ring-red/20">
            <option value="all">{t("catalog.all")}</option>
            {categories.map((value) => <option key={value} value={value}>{localizeCategory(value, locale)}</option>)}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold text-text">
          {t("catalog.shopFilter")}
          <select value={shopId} onChange={(event) => setShopId(event.target.value)} className="h-11 rounded-form border border-line bg-bg px-3 text-sm font-normal text-text outline-none focus:border-red focus:ring-2 focus:ring-red/20">
            <option value="all">{t("catalog.allShops")}</option>
            {shops.filter((shop) => shop.isActive).map((shop) => <option key={shop.id} value={shop.id}>{localizeShopName(shop.shopName, locale)}</option>)}
          </select>
        </label>
        <div className="grid gap-2 text-sm font-semibold text-text">
          <span>{t("catalog.priceFilter")}</span>
          <div className="grid grid-cols-2 gap-2">
            <input type="number" min={minBound} max={maxBound} inputMode="numeric" value={minPrice} onChange={(event) => setMinPrice(event.target.value)} placeholder={t("catalog.minPrice")} aria-label={t("catalog.minPrice")} className="h-11 min-w-0 rounded-form border border-line bg-bg px-3 text-sm font-normal text-text outline-none focus:border-red focus:ring-2 focus:ring-red/20" />
            <input type="number" min={minBound} max={maxBound} inputMode="numeric" value={maxPrice} onChange={(event) => setMaxPrice(event.target.value)} placeholder={t("catalog.maxPrice")} aria-label={t("catalog.maxPrice")} className="h-11 min-w-0 rounded-form border border-line bg-bg px-3 text-sm font-normal text-text outline-none focus:border-red focus:ring-2 focus:ring-red/20" />
          </div>
        </div>
        <button type="submit" className="h-11 rounded-pill bg-red px-5 text-sm font-bold text-white shadow-red transition hover:bg-red/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red">{t("catalog.applyFilters")}</button>
      </form>
      <div className="mt-4 flex flex-col gap-3 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
        <label className="flex items-center gap-2 text-sm font-semibold text-text">
          {t("catalog.sortLabel")}
          <select value={sort} onChange={(event) => setSort(event.target.value)} className="h-10 rounded-form border border-line bg-bg px-3 text-sm font-normal text-text outline-none focus:border-red">
            <option value="relevance">{t("catalog.sortRelevance")}</option>
            <option value="priceAsc">{t("catalog.sortPriceAsc")}</option>
            <option value="priceDesc">{t("catalog.sortPriceDesc")}</option>
            <option value="newest">{t("catalog.sortNewest")}</option>
          </select>
        </label>
        <Link href="/#products-section" onClick={clear} className="text-sm font-semibold text-muted underline-offset-4 hover:text-red hover:underline">{t("catalog.clearFilters")}</Link>
      </div>
    </div>
  );
};

export default CatalogToolbar;
