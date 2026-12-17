/*
Pseudocode:
Objective: provide a shareable product page instead of making the modal the only detail surface.
Input: locale route parameter and product ID.
Process: generate conservative metadata from the route ID, then let the client resolve the real
view model from the API-backed store; preserve honest loading and not-found states.
Output: localized product detail route with a metadata boundary and cart CTA.
*/
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import ProductDetailClient from "@/components/storefront/product-detail-client";

interface ProductPageProps { params: Promise<{ locale: string; id: string }>; }

export const generateMetadata = async ({ params }: ProductPageProps): Promise<Metadata> => {
  const { locale, id } = await params;
  const t = await getTranslations({ locale, namespace: "storefront" });
  return {
    title: `${t("product.metadataTitle")} · ${id}`,
    description: t("product.metadataDescription"),
    alternates: { canonical: `/${locale === "ar" ? "" : `${locale}/`}product/${id}` },
    openGraph: { title: `${t("product.metadataTitle")} · ${id}`, description: t("product.metadataDescription"), type: "website" },
  };
};

const ProductPage = async ({ params }: ProductPageProps) => {
  const { id } = await params;
  return <ProductDetailClient productId={id} />;
};

export default ProductPage;
