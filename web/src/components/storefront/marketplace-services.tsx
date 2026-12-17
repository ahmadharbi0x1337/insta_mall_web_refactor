/*
Pseudocode:
Objective: make marketplace value propositions visible before the product grid.
Input: locale translations and static service capabilities available in the web preview.
Process: present delivery, unified-cart, seller-response, and support benefits as compact cards.
Output: responsive trust/service strip inspired by established regional ecommerce conventions.
*/
import { useTranslations } from "next-intl";
import { CartIcon, CheckCircleIcon, ClockIcon, InfoIcon } from "@/icons";

const MarketplaceServices = () => {
  const t = useTranslations("storefront.services");
  const items = [
    { key: "cart", icon: CartIcon },
    { key: "shops", icon: CheckCircleIcon },
    { key: "response", icon: ClockIcon },
    { key: "support", icon: InfoIcon },
  ] as const;

  return (
    <section aria-labelledby="services-heading" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <h2 id="services-heading" className="sr-only">{t("title")}</h2>
      {items.map(({ key, icon: Icon }) => (
        <div key={key} className="flex items-start gap-3 rounded-card border border-line bg-surface p-4 shadow-xs">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-form bg-low text-red"><Icon className="size-5" /></span>
          <div><h3 className="text-sm font-bold text-text">{t(`${key}Title`)}</h3><p className="mt-1 text-xs leading-5 text-muted">{t(`${key}Description`)}</p></div>
        </div>
      ))}
    </section>
  );
};

export default MarketplaceServices;
