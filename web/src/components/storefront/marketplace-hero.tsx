/*
Pseudocode:
Objective: introduce a calmer marketplace hero that communicates the multi-shop value.
Input: locale and catalog counts.
Process: render accessible copy, layered CSS depth cards, and a non-blocking CTA; respect the
reduced-motion media preference and never delay product discovery.
Output: responsive hero section using existing InstaMall tokens and brand identity.
*/
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

interface MarketplaceHeroProps {
  productCount: number;
  shopCount: number;
}

const MarketplaceHero = ({ productCount, shopCount }: MarketplaceHeroProps) => {
  const t = useTranslations("storefront");
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden rounded-hero bg-navy px-6 py-10 text-onNavy shadow-card sm:px-10 sm:py-14 lg:px-16 lg:py-16">
      <div className="pointer-events-none absolute -end-20 -top-24 -z-10 size-72 rounded-full bg-red/20 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-40 start-1/3 -z-10 size-96 rounded-full bg-brand-blue/30 blur-3xl" aria-hidden="true" />
      <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="max-w-2xl">
          <p className="mb-4 inline-flex rounded-pill border border-onNavyMuted/30 bg-onNavy/10 px-3 py-1 text-xs font-semibold tracking-wide text-onNavyMuted">
            {t("hero.eyebrow")}
          </p>
          <h1 className="max-w-xl text-3xl leading-tight font-bold tracking-tight text-white sm:text-5xl">
            {t("hero.title")}
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-7 text-onNavyMuted sm:text-base">
            {t("hero.description")}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="#products-section" className="inline-flex h-12 items-center justify-center rounded-pill bg-red px-6 text-sm font-bold text-white shadow-red transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              {t("hero.cta")}
            </Link>
            <Link href="/stores" className="inline-flex h-12 items-center justify-center rounded-pill border border-onNavyMuted/40 px-6 text-sm font-semibold text-white transition-colors hover:bg-onNavy/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              {t("hero.stores")}
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm text-onNavyMuted" aria-label={t("hero.statsLabel")}>
            <span><strong className="font-mono text-white">{productCount}</strong> {t("hero.products")}</span>
            <span><strong className="font-mono text-white">{shopCount}</strong> {t("hero.shops")}</span>
          </div>
        </div>
        <div className="relative mx-auto h-64 w-full max-w-sm [perspective:1100px] sm:h-72" aria-hidden="true">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, rotateX: 12, rotateY: -18, y: 18 }}
            animate={reduceMotion ? undefined : { opacity: 1, rotateX: 4, rotateY: -10, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="absolute inset-x-8 top-8 h-48 rounded-card border border-white/15 bg-white/10 p-4 shadow-2xl backdrop-blur-sm [transform:rotateX(4deg)_rotateY(-10deg)]"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="size-3 rounded-full bg-red" />
              <span className="h-2 w-20 rounded-pill bg-white/20" />
              <span className="size-6 rounded-full bg-white/15" />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {["bg-kpi1", "bg-kpi2", "bg-kpi3", "bg-kpi4", "bg-cartSummary", "bg-high"].map((tone) => <span key={tone} className={`aspect-square rounded-form ${tone}`} />)}
            </div>
          </motion.div>
          <motion.div
            animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -end-1 bottom-2 rounded-form border border-white/15 bg-white/10 px-4 py-3 text-xs text-white shadow-xl backdrop-blur-sm"
          >
            <span className="me-2 inline-block size-2 rounded-full bg-ok" />
            {t("hero.localShops")}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MarketplaceHero;
