/*
Pseudocode:
Objective: render a product detail view using only the API-backed UI model.
Input: stable product ID from the route, current catalog resource, and cart action.
Process: find the product, show loading or not-found state honestly, then expose image, shop,
category, description, price and a keyboard-accessible cart action.
Output: responsive product detail content for guests and signed-in shoppers.
*/
"use client";

import { useState } from "react";
import { Link } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useInstaMallStore } from "@/context/instamall-store";
import formatSypPrice from "@/utils/format-syp-price";
import localizeProductTitle from "@/utils/localize-product-title";
import { localizeCategory, localizeShopName } from "@/utils/localize-catalog-text";

interface ProductDetailClientProps { productId: string; }

const ProductDetailClient = ({ productId }: ProductDetailClientProps) => {
  const locale = useLocale();
  const t = useTranslations("storefront");
  const { products, shops, isLoading, addToCart } = useInstaMallStore();
  const [added, setAdded] = useState(false);
  const product = products.find((item) => item.id === productId);
  const shop = product ? shops.find((item) => item.id === product.shopId) : undefined;

  if (isLoading && !product) return <div className="animate-pulse space-y-5"><div className="h-10 w-1/3 rounded-pill bg-low" /><div className="grid gap-8 lg:grid-cols-2"><div className="aspect-square rounded-card bg-low" /><div className="space-y-4"><div className="h-8 rounded-pill bg-low" /><div className="h-32 rounded-card bg-low" /></div></div></div>;
  if (!product) return <div className="rounded-card border border-dashed border-lineStrong bg-surface px-6 py-20 text-center"><p className="text-xl font-bold text-text">{t("product.notFound")}</p><Link href="/" className="mt-5 inline-flex rounded-pill bg-red px-5 py-3 text-sm font-semibold text-white">{t("product.backToCatalog")}</Link></div>;

  const title = localizeProductTitle(product.title, locale);
  const add = () => {
    addToCart({ productId: product.id, shopId: product.shopId, shopName: product.shopName, shopCity: shop?.city ?? "", title: product.title, unitPriceSyp: product.priceSyp, quantity: 1, imageUrl: product.imageUrl, shopResponseHours: shop?.responseTimeHours ?? 24 });
    setAdded(true);
  };

  return <article className="space-y-6"><Link href="/" className="inline-flex text-sm font-semibold text-muted hover:text-red">{t("product.backToCatalog")}</Link><div className="grid gap-8 rounded-hero border border-line bg-surface p-5 shadow-card sm:p-8 lg:grid-cols-2 lg:p-10"><div className="overflow-hidden rounded-card bg-low"><img src={product.imageUrl} alt={title} className="aspect-square h-full w-full object-cover" /></div><div className="flex flex-col justify-center"><p className="text-sm font-semibold text-red">{localizeShopName(product.shopName, locale)}</p><h1 className="mt-2 text-3xl font-bold tracking-tight text-text sm:text-4xl">{title}</h1><p className="mt-3 text-sm text-muted">{localizeCategory(product.category, locale)}</p><p className="mt-6 text-base leading-8 text-muted">{product.description}</p><div className="mt-8 flex flex-wrap items-center gap-4"><p className="font-mono text-2xl font-bold text-text">{formatSypPrice(product.priceSyp)} <span className="font-sans text-sm font-medium text-muted">ل.س</span></p><button type="button" onClick={add} className="rounded-pill bg-red px-6 py-3 text-sm font-bold text-white shadow-red transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red">{added ? t("product.added") : t("product.addToCart")}</button></div></div></div></article>;
};

export default ProductDetailClient;
