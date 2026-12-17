/*
Pseudocode:
Objective: provide realistic, deterministic marketplace data for web-only preview and QA.
Input: product query and selected mock scenario.
Process: filter by search/category/shop, simulate slow or failed catalog responses, and return the
same UI models consumed by the real adapter; use only bundled public assets.
Output: mock shops and products covering discovery, filtering, cart and product-detail flows.
*/
import type { Product, Shop } from "@/types/instamall";
import { getMockScenario, type ProductQuery, type ProductPage } from "@/services/providers";

const shops: Shop[] = [
  { id: "mock-shop-1", ownerId: "mock-owner-1", shopName: "دار الشام", category: "home", description: "قطع منزلية مختارة", avatarChar: "د", avatarBg: "bg-kpi1", city: "دمشق", productCount: 4, responseTimeHours: 8, isActive: true, isVerified: true },
  { id: "mock-shop-2", ownerId: "mock-owner-2", shopName: "لمسة", category: "fashion", description: "أزياء وإكسسوارات يومية", avatarChar: "ل", avatarBg: "bg-kpi3", city: "حلب", productCount: 4, responseTimeHours: 12, isActive: true },
  { id: "mock-shop-3", ownerId: "mock-owner-3", shopName: "صندوق هدية", category: "gifts", description: "هدايا بسيطة بلمسة محلية", avatarChar: "ص", avatarBg: "bg-kpi2", city: "حمص", productCount: 4, responseTimeHours: 6, isActive: true, isVerified: true },
];

const image = (name: string) => `/images/product/${name}`;
const products: Product[] = [
  ["mock-1", "mock-shop-1", "سلة خوص طبيعية", "home", "سلة يدوية متعددة الاستخدامات للمنزل.", 185000, "product-01.jpg"],
  ["mock-2", "mock-shop-1", "مصباح طاولة دافئ", "home", "إضاءة هادئة لمساحاتك اليومية.", 240000, "product-02.jpg"],
  ["mock-3", "mock-shop-1", "مزهرية خزفية", "home", "قطعة خزفية بملمس يدوي.", 125000, "product-03.jpg"],
  ["mock-4", "mock-shop-1", "طقم فناجين", "home", "فناجين قهوة للاستخدام اليومي.", 165000, "product-04.jpg"],
  ["mock-5", "mock-shop-2", "حقيبة قماشية", "fashion", "حقيبة عملية خفيفة للتسوق والتنقل.", 210000, "product-05.jpg"],
  ["mock-6", "mock-shop-2", "وشاح قطني", "fashion", "وشاح ناعم بألوان سهلة التنسيق.", 95000, "product-06.jpg"],
  ["mock-7", "mock-shop-2", "محفظة جلدية", "fashion", "محفظة صغيرة بتصميم عملي.", 175000, "product-07.jpg"],
  ["mock-8", "mock-shop-2", "سوار مطرز", "fashion", "تفصيل يدوي خفيف للاستخدام اليومي.", 70000, "product-08.jpg"],
  ["mock-9", "mock-shop-3", "صندوق عناية", "gifts", "مجموعة صغيرة جاهزة للإهداء.", 290000, "product-09.jpg"],
  ["mock-10", "mock-shop-3", "بطاقة معايدة", "gifts", "بطاقة مطبوعة برسالة عربية.", 30000, "product-10.jpg"],
  ["mock-11", "mock-shop-3", "شمعة معطرة", "gifts", "رائحة هادئة لوقت الاسترخاء.", 110000, "product-11.jpg"],
  ["mock-12", "mock-shop-3", "دفتر ملاحظات", "gifts", "دفتر عملي بغلاف أنيق.", 65000, "product-12.jpg"],
].map(([id, shopId, title, category, description, priceSyp, file]) => ({
  id: id as string,
  shopId: shopId as string,
  shopName: shops.find((shop) => shop.id === shopId)?.shopName ?? "متجر محلي",
  title: title as string,
  category: category as string,
  description: description as string,
  priceSyp: priceSyp as number,
  imageUrl: image(file as string),
  isActive: true,
}));

const wait = (milliseconds: number) => new Promise((resolve) => setTimeout(resolve, milliseconds));

export const createMockCatalogProvider = () => ({
  listShops: async (): Promise<Shop[]> => {
    const scenario = getMockScenario();
    if (scenario === "slow-network") await wait(700);
    return shops;
  },
  listProducts: async (query: ProductQuery = {}): Promise<ProductPage> => {
    const scenario = getMockScenario();
    if (scenario === "slow-network") await wait(900);
    if (scenario === "catalog-error") throw new Error("Preview catalog failure");
    if (scenario === "empty-catalog") return { items: [], total: 0, page: 1, pageSize: query.pageSize ?? 12 };
    const search = query.search?.toLowerCase().trim();
    const filtered = products.filter((product) => (!search || [product.title, product.description, product.category, product.shopName].some((field) => field.toLowerCase().includes(search))) && (!query.category || product.category === query.category) && (!query.shopId || product.shopId === query.shopId));
    const page = query.page ?? 1;
    const pageSize = query.pageSize ?? 12;
    return { items: filtered.slice((page - 1) * pageSize, page * pageSize), total: filtered.length, page, pageSize };
  },
});
