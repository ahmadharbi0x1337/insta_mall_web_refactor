/*
Pseudocode:
Objective: provide a shareable product page instead of making the modal the only detail surface.
Input: locale route parameter and product ID.
Process: generate conservative metadata from the route ID, then let the client resolve the real
view model from the API-backed store; preserve honest loading and not-found states.
Output: localized product detail route with a metadata boundary and cart CTA.
*/
import type { Metadata } from "next";
import ProductDetailClient from "@/components/storefront/product-detail-client";
import { routing } from "@/i18n/routing";

interface ProductPageProps { params: Promise<{ locale: string; id: string }>; }

export const dynamic = "force-static";

export const generateStaticParams = () =>
  routing.locales.flatMap((locale) =>
    Array.from({ length: 12 }, (_, index) => ({
      locale,
      id: `mock-${index + 1}`,
    })),
  );

export const generateMetadata = async ({ params }: ProductPageProps): Promise<Metadata> => {
  const { id } = await params;
  return {
    title: `InstaMall · ${id}`,
    description: "استكشف المنتجات المحلية عبر InstaMall.",
  };
};

const ProductPage = async ({ params }: ProductPageProps) => {
  const { id } = await params;
  return <ProductDetailClient productId={id} />;
};

export default ProductPage;
