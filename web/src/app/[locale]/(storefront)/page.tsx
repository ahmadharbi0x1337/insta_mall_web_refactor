/*
Pseudocode:
Objective: render the marketplace discovery experience without a timed blocking hero.
Input: URL query, locale, and catalog resources from the shared store.
Process: derive search/category/shop filters, show skeletons while the catalog is loading, show an
honest empty/error state, and paginate only the filtered active products.
Output: a guest-friendly, responsive catalog with shareable filter URLs.
*/
"use client";

import { Suspense, useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useInstaMallStore } from "@/context/instamall-store";
import ProductCard from "@/components/storefront/product-card";
import MarketplaceHero from "@/components/storefront/marketplace-hero";
import { localizeCategory, localizeShopName } from "@/utils/localize-catalog-text";
import localizeProductTitle from "@/utils/localize-product-title";
import CatalogToolbar from "@/components/storefront/catalog-toolbar";
import MarketplaceServices from "@/components/storefront/marketplace-services";
import RecommendationShelf from "@/components/storefront/recommendation-shelf";
import { createPreviewAnalyticsProvider } from "@/services/engagement";

const PRODUCTS_PER_PAGE = 12;

const ProductSkeleton = () => (
  <div className="animate-pulse overflow-hidden rounded-product border border-line bg-surface p-4 shadow-product" aria-hidden="true">
    <div className="aspect-[4/3] rounded-form bg-low" />
    <div className="mt-4 h-3 w-1/3 rounded-pill bg-low" />
    <div className="mt-3 h-5 w-3/4 rounded-pill bg-low" />
    <div className="mt-6 h-10 rounded-pill bg-low" />
  </div>
);

const HomePageContent = () => {
  const locale = useLocale();
  const t = useTranslations("storefront");
  const searchParams = useSearchParams();
  const { products, shops, isLoading, error } = useInstaMallStore();
  const search = searchParams.get("q")?.trim().toLowerCase() ?? "";
  const category = searchParams.get("category") ?? "all";
  const shopId = searchParams.get("shopId") ?? "all";
  const minPrice = Number(searchParams.get("minPrice") ?? "") || 0;
  const maxPrice = Number(searchParams.get("maxPrice") ?? "") || Number.POSITIVE_INFINITY;
  const sort = searchParams.get("sort") ?? "relevance";
  const page = Math.max(Number(searchParams.get("page") ?? "1") || 1, 1);

  const activeProducts = useMemo(() => products.filter((product) => product.isActive), [products]);
  const categories = useMemo(() => Array.from(new Set(activeProducts.map((product) => product.category.trim()).filter(Boolean))).sort((a, b) => a.localeCompare(b, locale)), [activeProducts, locale]);
  const filteredProducts = useMemo(() => activeProducts.filter((product) => {
    const matchesSearch = !search || [product.title, product.description, product.shopName, product.category].some((field) => field.toLowerCase().includes(search) || localizeProductTitle(field, locale).toLowerCase().includes(search));
    const matchesCategory = category === "all" || product.category === category;
    const matchesShop = shopId === "all" || product.shopId === shopId;
    const matchesPrice = product.priceSyp >= minPrice && product.priceSyp <= maxPrice;
    return matchesSearch && matchesCategory && matchesShop && matchesPrice;
  }).sort((a, b) => sort === "priceAsc" ? a.priceSyp - b.priceSyp : sort === "priceDesc" ? b.priceSyp - a.priceSyp : sort === "newest" ? b.id.localeCompare(a.id) : 0), [activeProducts, category, locale, maxPrice, minPrice, search, shopId, sort]);
  const totalPages = Math.max(Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE), 1);
  const activePage = Math.min(page, totalPages);
  const pageProducts = filteredProducts.slice((activePage - 1) * PRODUCTS_PER_PAGE, activePage * PRODUCTS_PER_PAGE);
  const selectedShop = shops.find((shop) => shop.id === shopId);
  const minBound = activeProducts.length ? Math.min(...activeProducts.map((product) => product.priceSyp)) : 0;
  const maxBound = activeProducts.length ? Math.max(...activeProducts.map((product) => product.priceSyp)) : 0;

  useEffect(() => {
    if (!isLoading) {
      void createPreviewAnalyticsProvider().track({ name: "filter_applied", occurredAt: new Date().toISOString(), category: category !== "all" ? category : undefined, query: search || undefined });
    }
  }, [category, isLoading, search, shopId, minPrice, maxPrice, sort]);
  const buildQuery = (overrides: Record<string, string | null>) => {
    const next = new URLSearchParams(searchParams.toString());
    Object.entries(overrides).forEach(([key, value]) => value ? next.set(key, value) : next.delete(key));
    return `/?${next.toString()}#products-section`;
  };

  return (
    <div className="space-y-10">
      <MarketplaceHero productCount={activeProducts.length} shopCount={shops.length} />
      <MarketplaceServices />
      <section id="products-section" className="scroll-mt-24 space-y-6" aria-labelledby="products-heading">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-red">{t("catalog.eyebrow")}</p>
            <h2 id="products-heading" className="mt-1 text-2xl font-bold text-text sm:text-3xl">{selectedShop ? localizeShopName(selectedShop.shopName, locale) : t("catalog.title")}</h2>
            <p className="mt-2 text-sm text-muted">{t("catalog.description")}</p>
          </div>
          <p className="text-sm text-muted" aria-live="polite">{isLoading ? t("catalog.loading") : t("catalog.resultCount", { count: filteredProducts.length })}</p>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1" role="list" aria-label={t("catalog.categories")}>
          <Link href={buildQuery({ category: "all", page: null })} role="listitem" className={`shrink-0 rounded-pill px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red ${category === "all" ? "bg-navy text-white" : "border border-line bg-surface text-text hover:bg-low"}`}>{t("catalog.all")}</Link>
          {categories.map((value) => <Link key={value} href={buildQuery({ category: value, page: null })} role="listitem" className={`shrink-0 rounded-pill px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red ${category === value ? "bg-navy text-white" : "border border-line bg-surface text-text hover:bg-low"}`}>{localizeCategory(value, locale)}</Link>)}
        </div>

        <CatalogToolbar categories={categories} shops={shops} locale={locale} minBound={minBound} maxBound={maxBound} />

        {error && !isLoading ? <div role="alert" className="rounded-card border border-err/30 bg-errBg p-5 text-sm text-err"><p className="font-semibold">{t("catalog.errorTitle")}</p><p className="mt-1">{error}</p></div> : null}
        {isLoading ? <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{Array.from({ length: 8 }, (_, index) => <ProductSkeleton key={index} />)}</div> : null}
        {!isLoading && !error && pageProducts.length === 0 ? <div className="rounded-card border border-dashed border-lineStrong bg-surface px-6 py-16 text-center"><p className="text-lg font-bold text-text">{t("catalog.emptyTitle")}</p><p className="mt-2 text-sm text-muted">{search ? t("catalog.emptySearch") : t("catalog.emptyDescription")}</p><Link href="/#products-section" className="mt-5 inline-flex rounded-pill bg-red px-5 py-3 text-sm font-semibold text-white">{t("catalog.reset")}</Link></div> : null}
        {!isLoading && pageProducts.length > 0 ? <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{pageProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div> : null}

        {totalPages > 1 ? <nav className="flex items-center justify-center gap-2" aria-label={t("catalog.pagination")}>
          <Link aria-disabled={activePage <= 1} href={buildQuery({ page: String(Math.max(activePage - 1, 1)) })} className="rounded-pill border border-line bg-surface px-4 py-2 text-sm font-semibold text-text aria-disabled:pointer-events-none aria-disabled:opacity-40">{t("catalog.previous")}</Link>
          <span className="px-3 text-sm text-muted" aria-live="polite">{activePage} / {totalPages}</span>
          <Link aria-disabled={activePage >= totalPages} href={buildQuery({ page: String(Math.min(activePage + 1, totalPages)) })} className="rounded-pill border border-line bg-surface px-4 py-2 text-sm font-semibold text-text aria-disabled:pointer-events-none aria-disabled:opacity-40">{t("catalog.next")}</Link>
        </nav> : null}
      </section>
      {!isLoading && !error ? <RecommendationShelf products={activeProducts} /> : null}
    </div>
  );
};

const HomePage = () => <Suspense fallback={<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{Array.from({ length: 8 }, (_, index) => <ProductSkeleton key={index} />)}</div>}><HomePageContent /></Suspense>;

export default HomePage;
