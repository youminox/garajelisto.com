"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AmazonProductRecommendation,
  AmazonStoreRegion,
  AMAZON_TAG_ES,
  AMAZON_TAG_US,
  buildAmazonUrl,
  detectUserAmazonRegion,
} from "@/lib/amazon";
import {
  AmazonBundleResponse,
  LiveAmazonProduct,
  LiveAmazonVariation,
  ensurePartnerTag,
  fetchAmazonBundle,
  formatAmazonFetchedAt,
  normalizeAsin,
} from "@/lib/amazon-creators-client";
import { trackClick } from "@/lib/client-constants";

interface AmazonAffiliateBoxProps {
  variant: "verdict" | "vs" | "inline" | "showcase" | "sidebar";
  sectionTitle: string;
  sectionSubtitle: string;
  products: [
    AmazonProductRecommendation,
    AmazonProductRecommendation,
    AmazonProductRecommendation,
  ];
  vsCompetitor?: AmazonProductRecommendation;
  source?: string;
}

interface ResolvedLiveState {
  isLive: boolean;
  asin: string | null;
  imageUrl: string | null;
  priceDisplay: string | null;
  listPriceDisplay: string | null;
  savingsPercentage: number | null;
  inStock: boolean;
  isOutOfStock: boolean;
  fetchedAt: string | null;
  url: string;
  alternatives: LiveAmazonProduct[];
  activeVariation: LiveAmazonVariation | null;
}

function CategoryIcon({
  type,
}: {
  type: AmazonProductRecommendation["categoryType"];
}) {
  if (type === "tire-inflator") {
    return (
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sky-900 border border-sky-300/60">
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
        >
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="3" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9V5M15 12h4" />
        </svg>
      </div>
    );
  }
  if (type === "dash-cam") {
    return (
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-900 border border-amber-300/60">
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
        >
          <rect x="3" y="6" width="18" height="12" rx="2.5" />
          <circle cx="12" cy="12" r="3.2" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M17.5 9h.01" />
        </svg>
      </div>
    );
  }
  if (type === "obd2-scanner") {
    return (
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-800 border border-emerald-300/60">
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
        >
          <rect x="5" y="4" width="14" height="16" rx="2" />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8 8h8M8 12h5M9 16h6"
          />
        </svg>
      </div>
    );
  }
  if (type === "battery-charger" || type === "garage-tool") {
    return (
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-500/15 text-slate-800 border border-slate-300/60">
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M14.7 6.3a4 4 0 01-5.4 5.4L4 17v3h3l5.3-5.3a4 4 0 005.4-5.4z"
          />
        </svg>
      </div>
    );
  }
  return (
    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0b0f17] text-[#f59e0b] border border-[#ea580c]/40 shadow-2xs">
      <svg
        className="h-6 w-6"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"
        />
      </svg>
    </div>
  );
}

function ProductVisual({
  imageUrl,
  alt,
  categoryType,
  sizeClass = "h-20 w-20",
  onImageError,
}: {
  imageUrl: string | null;
  alt: string;
  categoryType: AmazonProductRecommendation["categoryType"];
  sizeClass?: string;
  onImageError: (url: string) => void;
}) {
  if (!imageUrl) {
    return <CategoryIcon type={categoryType} />;
  }
  return (
    <div
      className={`${sizeClass} shrink-0 overflow-hidden rounded-xl border border-slate-200/90 bg-white p-1.5 shadow-2xs flex items-center justify-center`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={imageUrl}
        alt={alt}
        loading="lazy"
        decoding="async"
        onError={() => onImageError(imageUrl)}
        className="h-full w-full object-contain"
      />
    </div>
  );
}

export default function AmazonAffiliateBox({
  variant,
  sectionTitle,
  sectionSubtitle,
  products,
  vsCompetitor,
  source = "article",
}: AmazonAffiliateBoxProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [bundle, setBundle] = useState<AmazonBundleResponse | null>(null);
  const [variations, setVariations] = useState<LiveAmazonVariation[]>([]);
  const [selectedVariationAsin, setSelectedVariationAsin] = useState<
    string | null
  >(null);
  const [fallbackSearches, setFallbackSearches] = useState<
    Record<string, LiveAmazonProduct[]>
  >({});
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const primaryProduct = products[0];
  const rival = vsCompetitor || products[1];

  const trackedProducts = useMemo(() => {
    const list: AmazonProductRecommendation[] = [...products];
    if (vsCompetitor && !list.some((p) => p.id === vsCompetitor.id)) {
      list.push(vsCompetitor);
    }
    return list;
  }, [products, vsCompetitor]);

  const requestSignature = useMemo(
    () =>
      trackedProducts
        .map((p) => `${p.id}:${p.asinES || ""}:${p.queryES}`)
        .join("|"),
    [trackedProducts]
  );

  useEffect(() => {
    if (region !== "ES") {
      return;
    }

    let cancelled = false;

    const asins = Array.from(
      new Set(
        trackedProducts.map((p) => normalizeAsin(p.asinES)).filter(Boolean)
      )
    );
    const searchQueries = Array.from(
      new Set(
        trackedProducts
          .filter((p) => !normalizeAsin(p.asinES))
          .map((p) => p.queryES.trim())
          .filter(Boolean)
      )
    ).slice(0, 6);
    const initialVarAsin = normalizeAsin(primaryProduct.asinES);

    fetchAmazonBundle({
      country: "ES",
      partnerTag: AMAZON_TAG_ES,
      asins,
      searchQueries,
      variationAsin: initialVarAsin || undefined,
    }).then(async (res) => {
      if (cancelled) return;
      setBundle(res);

      let resolvedVars: LiveAmazonVariation[] = Array.isArray(res.variations)
        ? res.variations
        : [];
      if (resolvedVars.length > 0) {
        setVariations(resolvedVars);
      }

      if (!res.live) return;

      // Determine if we need GetVariations for a SearchItems-resolved primary ASIN
      // or SearchItems alternatives for an ASIN-resolved out-of-stock item.
      const primaryFromSearch = !initialVarAsin
        ? res.searches[primaryProduct.queryES]?.find((i) => i.in_stock) ||
          res.searches[primaryProduct.queryES]?.[0]
        : null;
      const followUpVarAsin =
        resolvedVars.length === 0 && primaryFromSearch?.asin
          ? normalizeAsin(primaryFromSearch.asin)
          : "";

      const oosQueries: string[] = [];
      for (const p of trackedProducts) {
        const asin = normalizeAsin(p.asinES);
        const item = asin ? res.items[asin] : null;
        if (
          item?.is_out_of_stock &&
          p.queryES &&
          !res.searches[p.queryES]
        ) {
          oosQueries.push(p.queryES.trim());
        }
      }

      if (followUpVarAsin || oosQueries.length > 0) {
        const extra = await fetchAmazonBundle({
          country: "ES",
          partnerTag: AMAZON_TAG_ES,
          searchQueries: oosQueries.slice(0, 6),
          variationAsin: followUpVarAsin || undefined,
        });
        if (cancelled) return;
        if (Array.isArray(extra.variations) && extra.variations.length > 0) {
          resolvedVars = extra.variations;
          setVariations(extra.variations);
        }
        if (extra.searches && Object.keys(extra.searches).length > 0) {
          setFallbackSearches((prev) => ({ ...prev, ...extra.searches }));
        }
      }
    });

    return () => {
      cancelled = true;
    };
  }, [region, requestSignature, primaryProduct.asinES, primaryProduct.queryES, trackedProducts]);

  const changeRegion = (next: AmazonStoreRegion) => {
    setRegion(next);
    setSelectedVariationAsin(null);
    try {
      window.localStorage.setItem("gl_amazon_region_v2", next);
    } catch {
      // ignore
    }
  };

  const markImageFailed = (url: string) => {
    setFailedImages((prev) => (prev[url] ? prev : { ...prev, [url]: true }));
  };

  const storeName =
    region === "US" ? "Amazon.com (EE. UU.)" : "Amazon.es (España)";
  const shortStore = region === "US" ? "Amazon.com" : "Amazon.es";
  const activeTag = region === "US" ? AMAZON_TAG_US : AMAZON_TAG_ES;

  const resolveProductState = (
    prod: AmazonProductRecommendation,
    isPrimary: boolean
  ): ResolvedLiveState => {
    const fallbackUrl = buildAmazonUrl(prod, region);
    if (region !== "ES" || !bundle?.live) {
      return {
        isLive: false,
        asin: null,
        imageUrl: null,
        priceDisplay: null,
        listPriceDisplay: null,
        savingsPercentage: null,
        inStock: false,
        isOutOfStock: false,
        fetchedAt: null,
        url: fallbackUrl,
        alternatives: [],
        activeVariation: null,
      };
    }

    const asinES = normalizeAsin(prod.asinES);
    const searchResults =
      bundle.searches[prod.queryES] || fallbackSearches[prod.queryES] || [];
    const baseItem: LiveAmazonProduct | null =
      (asinES && bundle.items[asinES]) ||
      searchResults.find((item) => item.in_stock && !item.is_out_of_stock) ||
      searchResults[0] ||
      null;

    const activeVariation =
      isPrimary && variations.length > 1 && selectedVariationAsin
        ? variations.find((v) => v.asin === selectedVariationAsin) || null
        : null;

    if (!baseItem && !activeVariation) {
      return {
        isLive: false,
        asin: null,
        imageUrl: null,
        priceDisplay: null,
        listPriceDisplay: null,
        savingsPercentage: null,
        inStock: false,
        isOutOfStock: false,
        fetchedAt: null,
        url: fallbackUrl,
        alternatives: [],
        activeVariation: null,
      };
    }

    const rawImg =
      activeVariation?.image_url ||
      baseItem?.image_large_url ||
      baseItem?.image_medium_url ||
      null;
    const imageUrl = rawImg && !failedImages[rawImg] ? rawImg : null;

    const priceDisplay =
      activeVariation?.price_display ?? baseItem?.price_display ?? null;
    const listPriceDisplay =
      activeVariation?.list_price_display ?? baseItem?.list_price_display ?? null;
    const savingsPercentage =
      activeVariation?.savings_percentage ?? baseItem?.savings_percentage ?? null;
    const isOutOfStock = Boolean(
      activeVariation
        ? activeVariation.is_out_of_stock
        : baseItem?.is_out_of_stock
    );
    const inStock = Boolean(
      !isOutOfStock &&
        (activeVariation ? activeVariation.in_stock : baseItem?.in_stock)
    );
    const activeAsin = activeVariation?.asin || baseItem?.asin || null;
    const rawDetailUrl =
      activeVariation?.detail_page_url || baseItem?.detail_page_url || null;
    const url = ensurePartnerTag(rawDetailUrl, fallbackUrl, AMAZON_TAG_ES);

    const alternatives = isOutOfStock
      ? searchResults
          .filter(
            (alt) =>
              alt.in_stock &&
              !alt.is_out_of_stock &&
              alt.asin !== activeAsin
          )
          .slice(0, 2)
      : [];

    return {
      isLive: true,
      asin: activeAsin,
      imageUrl,
      priceDisplay,
      listPriceDisplay:
        listPriceDisplay && listPriceDisplay !== priceDisplay
          ? listPriceDisplay
          : null,
      savingsPercentage:
        savingsPercentage && savingsPercentage > 0 ? savingsPercentage : null,
      inStock,
      isOutOfStock,
      fetchedAt: baseItem?.fetched_at || null,
      url,
      alternatives,
      activeVariation,
    };
  };

  const onAmazonClick = (
    prod: AmazonProductRecommendation,
    pos: string,
    resolvedUrl?: string
  ) => {
    const url = resolvedUrl || buildAmazonUrl(prod, region);
    trackClick(`${source}-${variant}-${pos}`, {
      article_slug: prod.id,
      article_title: prod.title,
      category: "amazon",
      target_url: url,
    });
  };

  const renderLivePriceBlock = (
    live: ResolvedLiveState,
    theme: "light" | "dark",
    posPrefix: string,
    prod: AmazonProductRecommendation
  ) => {
    if (region !== "ES" || !live.isLive) return null;

    if (live.isOutOfStock) {
      return (
        <div
          className={`mt-3 rounded-xl border p-3 text-xs ${
            theme === "dark"
              ? "border-amber-400/50 bg-amber-500/15 text-amber-100"
              : "border-amber-300 bg-amber-50 text-amber-950"
          }`}
        >
          <p className="font-extrabold flex items-center gap-1.5">
            <span>⚠️</span>
            <span>Temporalmente sin stock en Amazon.es</span>
          </p>
          {live.alternatives.length > 0 && (
            <div className="mt-2 space-y-1.5">
              <p
                className={`text-[11px] font-bold ${
                  theme === "dark" ? "text-amber-200/90" : "text-amber-900"
                }`}
              >
                Alternativas en stock hoy en Amazon.es:
              </p>
              {live.alternatives.map((alt, i) => {
                const altUrl = ensurePartnerTag(
                  alt.detail_page_url,
                  buildAmazonUrl(prod, "ES"),
                  AMAZON_TAG_ES
                );
                const altImg = alt.image_medium_url || alt.image_large_url;
                return (
                  <a
                    key={alt.asin}
                    href={altUrl}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    onClick={() =>
                      trackClick(`${source}-${variant}-${posPrefix}-alt-${i}`, {
                        article_slug: alt.asin,
                        article_title: alt.title || prod.title,
                        category: "amazon",
                        target_url: altUrl,
                      })
                    }
                    className={`flex items-center gap-2.5 rounded-lg border p-2 transition ${
                      theme === "dark"
                        ? "border-white/15 bg-white/10 hover:bg-white/20 text-white"
                        : "border-amber-200 bg-white hover:border-amber-400 text-slate-900"
                    }`}
                  >
                    {altImg && !failedImages[altImg] && (
                      <div className="h-9 w-9 shrink-0 rounded-md bg-white p-0.5 flex items-center justify-center overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={altImg}
                          alt={alt.title || prod.title}
                          loading="lazy"
                          onError={() => markImageFailed(altImg)}
                          className="h-full w-full object-contain"
                        />
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="font-bold leading-snug line-clamp-1">
                        {alt.title || prod.title}
                      </p>
                      <div className="flex items-center gap-2 mt-0.5 text-[11px]">
                        {alt.price_display && (
                          <span className="font-extrabold text-emerald-600 dark:text-emerald-300">
                            {alt.price_display}
                          </span>
                        )}
                        <span className="font-semibold text-emerald-600 dark:text-emerald-300">
                          ✓ En stock
                        </span>
                      </div>
                    </div>
                    <span className="shrink-0 font-extrabold text-amber-500">
                      Ver ↗
                    </span>
                  </a>
                );
              })}
            </div>
          )}
        </div>
      );
    }

    if (!live.priceDisplay) return null;

    return (
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span
          className={`font-display text-xl font-extrabold leading-none ${
            theme === "dark" ? "text-amber-300" : "text-slate-950"
          }`}
        >
          {live.priceDisplay}
        </span>
        {live.listPriceDisplay && (
          <span
            className={`text-xs line-through ${
              theme === "dark" ? "text-white/50" : "text-slate-400"
            }`}
          >
            {live.listPriceDisplay}
          </span>
        )}
        {live.savingsPercentage && (
          <span className="inline-flex items-center rounded-full bg-emerald-600 px-2 py-0.5 text-[11px] font-extrabold text-white">
            -{live.savingsPercentage}%
          </span>
        )}
        {live.inStock && (
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold ${
              theme === "dark"
                ? "bg-emerald-500/20 text-emerald-300"
                : "bg-emerald-50 text-emerald-700 border border-emerald-200"
            }`}
          >
            ✓ En stock
          </span>
        )}
      </div>
    );
  };

  const renderVariationsSelector = (theme: "light" | "dark") => {
    if (region !== "ES" || !bundle?.live || variations.length <= 1) {
      return null;
    }
    const primaryResolved = resolveProductState(primaryProduct, true);
    const activeAsin =
      selectedVariationAsin || primaryResolved.asin || variations[0]?.asin;

    return (
      <div className="mt-3">
        <p
          className={`text-[11px] font-bold mb-1.5 ${
            theme === "dark" ? "text-white/75" : "text-slate-600"
          }`}
        >
          Versiones / opciones en Amazon.es:
        </p>
        <div className="flex flex-wrap gap-1.5">
          {variations.slice(0, 6).map((v) => {
            const isSelected = v.asin === activeAsin;
            return (
              <button
                key={v.asin}
                type="button"
                onClick={() => setSelectedVariationAsin(v.asin)}
                className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
                  isSelected
                    ? theme === "dark"
                      ? "border-amber-400 bg-amber-400 text-slate-950"
                      : "border-[#ea580c] bg-[#ea580c] text-white"
                    : theme === "dark"
                      ? "border-white/20 bg-white/10 text-white/85 hover:border-amber-300"
                      : "border-slate-200 bg-white text-slate-700 hover:border-[#ea580c]"
                }`}
              >
                <span>{v.label}</span>
                {v.price_display ? ` · ${v.price_display}` : ""}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const renderViewToggle = (theme: "light" | "dark") => (
    <div
      className={`inline-flex items-center gap-1 rounded-full p-1 text-[11px] font-bold ${
        theme === "dark"
          ? "bg-white/10 border border-white/15"
          : "bg-white border border-[var(--line)]"
      }`}
    >
      <button
        type="button"
        onClick={() => setViewMode("cards")}
        className={`rounded-full px-2.5 py-1 transition cursor-pointer ${
          viewMode === "cards"
            ? theme === "dark"
              ? "bg-amber-400 text-slate-950 font-extrabold"
              : "bg-[#0b0f17] text-white font-extrabold"
            : theme === "dark"
              ? "text-white/75 hover:text-white"
              : "text-slate-600 hover:text-slate-950"
        }`}
      >
        Tarjetas
      </button>
      <button
        type="button"
        onClick={() => setViewMode("table")}
        className={`rounded-full px-2.5 py-1 transition cursor-pointer ${
          viewMode === "table"
            ? theme === "dark"
              ? "bg-amber-400 text-slate-950 font-extrabold"
              : "bg-[#0b0f17] text-white font-extrabold"
            : theme === "dark"
              ? "text-white/75 hover:text-white"
              : "text-slate-600 hover:text-slate-950"
        }`}
      >
        Tabla Comparativa
      </button>
    </div>
  );

  const renderComparisonTable = (
    items: AmazonProductRecommendation[],
    theme: "light" | "dark"
  ) => (
    <div
      className={`mt-5 overflow-x-auto rounded-2xl border ${
        theme === "dark"
          ? "border-white/15 bg-white/[0.04]"
          : "border-[var(--line)] bg-white"
      }`}
    >
      <table className="w-full min-w-[640px] text-left text-xs border-collapse">
        <thead>
          <tr
            className={
              theme === "dark"
                ? "border-b border-white/15 bg-white/10 text-amber-300 font-display"
                : "border-b border-[var(--line)] bg-fxsky text-fxink font-display"
            }
          >
            <th className="p-3">Modelo</th>
            <th className="p-3">Potencia / Capacidad</th>
            <th className="p-3">Compatibilidad</th>
            <th className="p-3">Protección</th>
            <th className="p-3">
              {region === "ES" && bundle?.live ? "Precio & Stock ES" : "Tienda"}
            </th>
            <th className="p-3 text-right">Oferta</th>
          </tr>
        </thead>
        <tbody
          className={
            theme === "dark"
              ? "divide-y divide-white/10 text-white/85"
              : "divide-y divide-[var(--line)] text-slate-800"
          }
        >
          {items.map((prod, idx) => {
            const live = resolveProductState(prod, idx === 0);
            return (
              <tr key={prod.id + idx}>
                <td className="p-3">
                  <div className="flex items-center gap-2.5 max-w-[260px]">
                    <ProductVisual
                      imageUrl={live.imageUrl}
                      alt={prod.title}
                      categoryType={prod.categoryType}
                      sizeClass="h-12 w-12"
                      onImageError={markImageFailed}
                    />
                    <div className="min-w-0">
                      <span
                        className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                          theme === "dark"
                            ? "bg-amber-400/20 text-amber-300"
                            : "bg-amber-100 text-amber-900"
                        }`}
                      >
                        {prod.badge}
                      </span>
                      <p
                        className={`mt-1 font-display font-extrabold leading-snug line-clamp-2 ${
                          theme === "dark" ? "text-white" : "text-slate-950"
                        }`}
                      >
                        {prod.title}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="p-3 font-semibold">
                  {prod.specs?.power || "—"}
                </td>
                <td className="p-3">{prod.specs?.compatibility || "—"}</td>
                <td className="p-3">{prod.specs?.protection || "—"}</td>
                <td className="p-3">
                  {region === "ES" && live.isLive ? (
                    live.isOutOfStock ? (
                      <span className="inline-flex rounded-full bg-amber-500/20 px-2 py-0.5 text-[11px] font-bold text-amber-400">
                        Sin stock
                      </span>
                    ) : live.priceDisplay ? (
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`font-display font-extrabold text-sm ${
                              theme === "dark"
                                ? "text-amber-300"
                                : "text-slate-950"
                            }`}
                          >
                            {live.priceDisplay}
                          </span>
                          {live.savingsPercentage && (
                            <span className="rounded-full bg-emerald-600 px-1.5 py-0.5 text-[10px] font-extrabold text-white">
                              -{live.savingsPercentage}%
                            </span>
                          )}
                        </div>
                        {live.listPriceDisplay && (
                          <p className="text-[10px] line-through opacity-60">
                            {live.listPriceDisplay}
                          </p>
                        )}
                        {live.inStock && (
                          <p className="text-[10px] font-bold text-emerald-500">
                            ✓ En stock
                          </p>
                        )}
                      </div>
                    ) : (
                      <span className="opacity-70">{shortStore}</span>
                    )
                  ) : (
                    <span className="opacity-75">Ver en {shortStore}</span>
                  )}
                </td>
                <td className="p-3 text-right">
                  <a
                    href={live.url}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    onClick={() =>
                      onAmazonClick(prod, `table-${idx}`, live.url)
                    }
                    className="inline-flex items-center gap-1 rounded-xl bg-amber-400 px-3 py-2 text-xs font-extrabold text-slate-950 hover:bg-amber-300 transition whitespace-nowrap"
                  >
                    <span>Ver en {shortStore}</span>
                    <span aria-hidden>↗</span>
                  </a>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );

  const primaryLive = resolveProductState(primaryProduct, true);
  const latestFetchedAt = useMemo(() => {
    if (region !== "ES" || !bundle?.live) return "";
    const dates: string[] = [];
    for (const item of Object.values(bundle.items || {})) {
      if (item?.fetched_at) dates.push(item.fetched_at);
    }
    for (const arr of Object.values(bundle.searches || {})) {
      for (const item of arr || []) {
        if (item?.fetched_at) dates.push(item.fetched_at);
      }
    }
    if (dates.length === 0) return "";
    dates.sort();
    return formatAmazonFetchedAt(dates[dates.length - 1]);
  }, [region, bundle]);

  const legalPriceFooter =
    region === "ES" && bundle?.live && latestFetchedAt
      ? `Precios y disponibilidad de Amazon.es actualizados el ${latestFetchedAt} (sujetos a cambios en Amazon.es).`
      : null;

  // 1. VERDICT VARIANT (Top box on single review & ranking pages)
  if (variant === "verdict") {
    return (
      <section
        aria-label="Veredicto mecánico y oferta en Amazon"
        className="my-8 rounded-3xl border-2 border-[#ea580c]/45 bg-gradient-to-br from-[#f8fafc] via-white to-[#fef3c7]/60 p-5 sm:p-7 shadow-[0_20px_50px_-28px_rgba(15,23,42,0.35)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--line)]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0b0f17] px-3 py-1 text-xs font-extrabold text-[#fef08a]">
              {primaryProduct.badge}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {renderViewToggle("light")}
            <div className="inline-flex items-center gap-1 rounded-full bg-white border border-[var(--line)] px-2.5 py-1 text-[11px] font-bold text-slate-600">
              <span>Tienda Amazon:</span>
              <button
                type="button"
                onClick={() => changeRegion("US")}
                className={`px-2 py-0.5 rounded-full transition cursor-pointer ${
                  region === "US"
                    ? "bg-[#ea580c] text-white font-extrabold"
                    : "hover:text-slate-900"
                }`}
              >
                🇺🇸 Amazon.com
              </button>
              <button
                type="button"
                onClick={() => changeRegion("ES")}
                className={`px-2 py-0.5 rounded-full transition cursor-pointer ${
                  region === "ES"
                    ? "bg-[#ea580c] text-white font-extrabold"
                    : "hover:text-slate-900"
                }`}
              >
                🇪🇸 Amazon.es
              </button>
            </div>
          </div>
        </div>

        {viewMode === "table" ? (
          renderComparisonTable(products, "light")
        ) : (
          <div className="mt-5 grid items-center gap-6 lg:grid-cols-[1.35fr_1fr]">
            <div>
              <div className="flex items-start gap-3.5">
                <ProductVisual
                  imageUrl={primaryLive.imageUrl}
                  alt={primaryProduct.title}
                  categoryType={primaryProduct.categoryType}
                  sizeClass="h-24 w-24"
                  onImageError={markImageFailed}
                />
                <div className="min-w-0">
                  <h2 className="font-display text-xl sm:text-2xl font-extrabold text-fxink leading-tight">
                    {primaryProduct.title}
                  </h2>
                  <p className="mt-1.5 text-sm text-[var(--muted)] leading-relaxed">
                    {primaryProduct.subtitle}
                  </p>
                  {renderLivePriceBlock(
                    primaryLive,
                    "light",
                    "verdict",
                    primaryProduct
                  )}
                  {renderVariationsSelector("light")}
                </div>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-fxink">
                {primaryProduct.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#f59e0b]/30 text-xs font-extrabold text-[#9a3412]">
                      ✓
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[var(--line)] bg-white p-5 shadow-sm">
              {primaryProduct.specs && (
                <dl className="grid grid-cols-2 gap-2.5 text-xs mb-4">
                  <div className="rounded-xl bg-fxsky p-2.5">
                    <dt className="text-[var(--muted)] font-semibold">
                      Potencia / Capacidad
                    </dt>
                    <dd className="font-display font-extrabold text-fxink mt-0.5">
                      {primaryProduct.specs.power}
                    </dd>
                  </div>
                  <div className="rounded-xl bg-fxsky p-2.5">
                    <dt className="text-[var(--muted)] font-semibold">
                      Compatibilidad
                    </dt>
                    <dd className="font-display font-extrabold text-fxink mt-0.5">
                      {primaryProduct.specs.compatibility}
                    </dd>
                  </div>
                  <div className="rounded-xl bg-fxsky p-2.5">
                    <dt className="text-[var(--muted)] font-semibold">
                      Protección
                    </dt>
                    <dd className="font-display font-extrabold text-fxink mt-0.5">
                      {primaryProduct.specs.protection}
                    </dd>
                  </div>
                  <div className="rounded-xl bg-fxsky p-2.5">
                    <dt className="text-[var(--muted)] font-semibold">
                      Formato
                    </dt>
                    <dd className="font-display font-extrabold text-fxink mt-0.5">
                      {primaryProduct.specs.portability}
                    </dd>
                  </div>
                </dl>
              )}
              <a
                href={primaryLive.url}
                target="_blank"
                rel="nofollow sponsored noopener noreferrer"
                onClick={() =>
                  onAmazonClick(primaryProduct, "verdict", primaryLive.url)
                }
                className="btn btn-buy shine w-full text-sm !py-3.5"
              >
                <span>🛒 {primaryProduct.ctaLabel}</span>
                <span aria-hidden>↗</span>
              </a>
              <p className="mt-2 text-center text-[11px] text-[var(--muted)]">
                Envío Prime y garantía oficial en {storeName} ({activeTag})
              </p>
            </div>
          </div>
        )}

        {legalPriceFooter && (
          <p className="mt-4 text-center text-[11px] text-[var(--muted)]">
            {legalPriceFooter}
          </p>
        )}
      </section>
    );
  }

  // 2. VS VARIANT (Side-by-side duel on comparison articles)
  if (variant === "vs") {
    const contenders = [primaryProduct, rival];
    return (
      <section
        aria-label="Comparativa rápida en Amazon"
        className="my-8 rounded-3xl border-2 border-[#ea580c]/45 bg-gradient-to-br from-[#0b0f17] via-[#111827] to-[#1e293b] p-5 sm:p-7 text-white shadow-xl"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f59e0b]/20 px-3 py-1 text-xs font-extrabold text-[#fef08a]">
              ⚖️ Duelo Directo · Disponibles en {storeName}
            </span>
            <h2 className="mt-1.5 font-display text-lg sm:text-xl font-extrabold">
              Comparativa Rápida de los 2 Modelos en Amazon
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {renderViewToggle("dark")}
            <div className="inline-flex items-center gap-1 rounded-xl bg-white/10 p-1 border border-white/15 text-xs">
              <button
                type="button"
                onClick={() => changeRegion("US")}
                className={`rounded-lg px-2.5 py-1 font-bold transition cursor-pointer ${
                  region === "US"
                    ? "bg-amber-400 text-slate-950"
                    : "text-white/75 hover:text-white"
                }`}
              >
                🇺🇸 Amazon.com
              </button>
              <button
                type="button"
                onClick={() => changeRegion("ES")}
                className={`rounded-lg px-2.5 py-1 font-bold transition cursor-pointer ${
                  region === "ES"
                    ? "bg-amber-400 text-slate-950"
                    : "text-white/75 hover:text-white"
                }`}
              >
                🇪🇸 Amazon.es
              </button>
            </div>
          </div>
        </div>

        {viewMode === "table" ? (
          renderComparisonTable(contenders, "dark")
        ) : (
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {contenders.map((prod, idx) => {
              const live = resolveProductState(prod, idx === 0);
              return (
                <div
                  key={prod.id + idx}
                  className={`flex flex-col justify-between rounded-2xl p-5 border ${
                    idx === 0
                      ? "border-amber-400 bg-white/10"
                      : "border-white/15 bg-white/[0.05]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-amber-400/20 px-3 py-0.5 text-xs font-extrabold text-amber-300">
                        {idx === 0
                          ? "🏆 Opción #1 Recomendada"
                          : "⚡ Alternativa Directa"}
                      </span>
                    </div>
                    <div className="mt-3 flex items-start gap-3">
                      <ProductVisual
                        imageUrl={live.imageUrl}
                        alt={prod.title}
                        categoryType={prod.categoryType}
                        sizeClass="h-20 w-20"
                        onImageError={markImageFailed}
                      />
                      <div className="min-w-0">
                        <h3 className="font-display text-lg font-extrabold text-white leading-snug">
                          {prod.title}
                        </h3>
                        {renderLivePriceBlock(live, "dark", `vs-${idx}`, prod)}
                      </div>
                    </div>
                    {idx === 0 && renderVariationsSelector("dark")}
                    <p className="mt-2 text-xs text-white/75 leading-relaxed">
                      {prod.subtitle}
                    </p>
                    <ul className="mt-3.5 space-y-1.5 text-xs text-white/85">
                      {prod.features.slice(0, 3).map((f, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-[#f59e0b] font-extrabold">
                            ✓
                          </span>
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <a
                    href={live.url}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    onClick={() => onAmazonClick(prod, `vs-${idx}`, live.url)}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-4 py-3 text-xs sm:text-sm font-extrabold text-slate-950 transition hover:from-amber-300 hover:to-amber-400"
                  >
                    <span>
                      {prod.ctaLabel} en {shortStore}
                    </span>
                    <span aria-hidden>↗</span>
                  </a>
                </div>
              );
            })}
          </div>
        )}

        {legalPriceFooter && (
          <p className="mt-4 text-center text-[11px] text-white/60">
            {legalPriceFooter}
          </p>
        )}
      </section>
    );
  }

  // 3. INLINE VARIANT (Mid-article high CTR card)
  if (variant === "inline") {
    return (
      <aside
        aria-label="Recomendación destacada en Amazon"
        className="my-9 rounded-2xl border-2 border-amber-400/80 bg-gradient-to-br from-[#fffdf9] via-[#f8fafc] to-[#fef3c7]/45 p-5 sm:p-6 shadow-md"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/20 px-3 py-1 text-xs font-extrabold text-amber-950 border border-amber-400/50">
            {primaryProduct.badge}
          </span>
          <div className="inline-flex items-center gap-1 rounded-full bg-white/90 border border-slate-200 px-2.5 py-0.5 text-[11px] font-bold text-slate-600">
            <span>Tienda:</span>
            <button
              type="button"
              onClick={() => changeRegion("US")}
              className={`px-1.5 py-0.5 rounded-full transition cursor-pointer ${
                region === "US"
                  ? "bg-amber-500 text-slate-950 font-extrabold"
                  : "hover:text-slate-900"
              }`}
              title={`Ver en Amazon Estados Unidos (${AMAZON_TAG_US})`}
            >
              🇺🇸 US
            </button>
            <span>/</span>
            <button
              type="button"
              onClick={() => changeRegion("ES")}
              className={`px-1.5 py-0.5 rounded-full transition cursor-pointer ${
                region === "ES"
                  ? "bg-amber-500 text-slate-950 font-extrabold"
                  : "hover:text-slate-900"
              }`}
              title={`Ver en Amazon España (${AMAZON_TAG_ES})`}
            >
              🇪🇸 ES
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-start gap-4">
            <ProductVisual
              imageUrl={primaryLive.imageUrl}
              alt={primaryProduct.title}
              categoryType={primaryProduct.categoryType}
              sizeClass="h-20 w-20"
              onImageError={markImageFailed}
            />
            <div className="min-w-0">
              <h3 className="font-display text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
                {primaryProduct.title}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-slate-700 leading-relaxed">
                {primaryProduct.subtitle}
              </p>
              {renderLivePriceBlock(
                primaryLive,
                "light",
                "inline",
                primaryProduct
              )}
              {renderVariationsSelector("light")}
              {(!primaryLive.isLive || !primaryLive.isOutOfStock) && (
                <div className="mt-2 flex flex-wrap items-center gap-3 text-xs">
                  <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
                    ✓ Disponible con Envío Rápido en {shortStore}
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="sm:shrink-0">
            <a
              href={primaryLive.url}
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              onClick={() =>
                onAmazonClick(primaryProduct, "inline", primaryLive.url)
              }
              className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 px-5 py-3.5 text-sm font-extrabold text-slate-950 shadow-sm transition hover:from-amber-400 hover:to-amber-500 hover:shadow-md"
            >
              <span>{primaryProduct.ctaLabel}</span>
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                />
              </svg>
            </a>
          </div>
        </div>

        {legalPriceFooter && (
          <p className="mt-3 text-[11px] text-slate-500">{legalPriceFooter}</p>
        )}
      </aside>
    );
  }

  // 4. SIDEBAR VARIANT (Sticky right column on desktop)
  if (variant === "sidebar") {
    return (
      <div className="rounded-2xl border-2 border-amber-400/70 bg-gradient-to-b from-[#fffdf8] to-[#f8fafc] p-5 shadow-xs">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-900">
            🛒 Top en {shortStore}
          </span>
          <div className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-600 bg-white/90 px-2 py-0.5 rounded-full border border-slate-200">
            <button
              type="button"
              onClick={() => changeRegion("US")}
              className={`cursor-pointer ${
                region === "US" ? "text-amber-700 font-extrabold underline" : ""
              }`}
            >
              🇺🇸 US
            </button>
            <span>·</span>
            <button
              type="button"
              onClick={() => changeRegion("ES")}
              className={`cursor-pointer ${
                region === "ES" ? "text-amber-700 font-extrabold underline" : ""
              }`}
            >
              🇪🇸 ES
            </button>
          </div>
        </div>

        <div className="space-y-3.5">
          {products.slice(0, 2).map((prod, idx) => {
            const live = resolveProductState(prod, idx === 0);
            return (
              <div
                key={prod.id + idx}
                className="rounded-xl border border-slate-200 bg-white p-3 shadow-2xs"
              >
                <span className="inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                  {prod.badge}
                </span>
                <div className="mt-2 flex items-start gap-2.5">
                  {live.imageUrl && (
                    <ProductVisual
                      imageUrl={live.imageUrl}
                      alt={prod.title}
                      categoryType={prod.categoryType}
                      sizeClass="h-14 w-14"
                      onImageError={markImageFailed}
                    />
                  )}
                  <div className="min-w-0">
                    <h4 className="font-display text-xs font-extrabold text-slate-900 leading-snug line-clamp-2">
                      {prod.title}
                    </h4>
                    {region === "ES" && live.isLive && (
                      <div className="mt-1 flex flex-wrap items-center gap-1.5">
                        {live.isOutOfStock ? (
                          <span className="text-[10px] font-bold text-amber-700">
                            ⚠️ Temporalmente sin stock
                          </span>
                        ) : (
                          <>
                            {live.priceDisplay && (
                              <span className="font-display text-sm font-extrabold text-slate-950">
                                {live.priceDisplay}
                              </span>
                            )}
                            {live.savingsPercentage && (
                              <span className="rounded-full bg-emerald-600 px-1.5 py-0.5 text-[10px] font-extrabold text-white">
                                -{live.savingsPercentage}%
                              </span>
                            )}
                          </>
                        )}
                      </div>
                    )}
                  </div>
                </div>
                <a
                  href={live.url}
                  target="_blank"
                  rel="nofollow sponsored noopener noreferrer"
                  onClick={() =>
                    onAmazonClick(prod, `sidebar-${idx}`, live.url)
                  }
                  className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-lg bg-amber-500 px-3 py-2 text-xs font-extrabold text-slate-950 transition hover:bg-amber-400"
                >
                  <span>Ver en {shortStore}</span>
                  <span>→</span>
                </a>
              </div>
            );
          })}
        </div>
        <p className="mt-3 text-[10px] text-slate-500 leading-tight text-center">
          Afiliado oficial Amazon ({activeTag}).
          {legalPriceFooter ? ` ${legalPriceFooter}` : ""}
        </p>
      </div>
    );
  }

  // 5. SHOWCASE VARIANT (Full 3-product comparison grid)
  return (
    <section
      aria-label="Selección de accesorios y herramientas para auto recomendados en Amazon"
      className="my-12 rounded-3xl border-2 border-amber-400/80 bg-gradient-to-br from-[#0b0f17] via-[#111827] to-[#1e293b] p-6 sm:p-8 text-white shadow-xl"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-3 py-1 text-xs font-extrabold text-amber-300">
            🛒 Selección Oficial GarajeListo.com · Disponible en {storeName}
          </span>
          <h2 className="mt-2.5 font-display text-xl sm:text-2xl font-extrabold text-white">
            {sectionTitle}
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-white/75">
            {sectionSubtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0 self-start sm:self-center">
          {renderViewToggle("dark")}
          <div className="rounded-xl bg-white/10 p-1.5 border border-white/15 text-xs">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => changeRegion("US")}
                className={`rounded-lg px-2.5 py-1.5 font-bold transition cursor-pointer ${
                  region === "US"
                    ? "bg-amber-400 text-slate-950 shadow-2xs"
                    : "text-white/75 hover:text-white"
                }`}
              >
                🇺🇸 Amazon.com
              </button>
              <button
                type="button"
                onClick={() => changeRegion("ES")}
                className={`rounded-lg px-2.5 py-1.5 font-bold transition cursor-pointer ${
                  region === "ES"
                    ? "bg-amber-400 text-slate-950 shadow-2xs"
                    : "text-white/75 hover:text-white"
                }`}
              >
                🇪🇸 Amazon.es
              </button>
            </div>
          </div>
        </div>
      </div>

      {viewMode === "table" ? (
        renderComparisonTable(products, "dark")
      ) : (
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {products.map((product, index) => {
            const live = resolveProductState(product, index === 0);
            const isFeatured = index === 0;

            return (
              <div
                key={product.id + index}
                className={`flex flex-col justify-between rounded-2xl p-5 transition ${
                  isFeatured
                    ? "border-2 border-amber-400 bg-gradient-to-b from-amber-500/15 via-white/[0.06] to-white/[0.04] shadow-lg"
                    : "border border-white/15 bg-white/[0.05] hover:border-amber-400/50"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-block rounded-full px-2.5 py-1 text-[11px] font-extrabold ${
                        isFeatured
                          ? "bg-amber-400 text-slate-950"
                          : "bg-white/10 text-amber-300"
                      }`}
                    >
                      {product.badge}
                    </span>
                  </div>

                  {live.imageUrl && (
                    <div className="mt-3.5 h-36 w-full rounded-xl bg-white p-2.5 flex items-center justify-center overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={live.imageUrl}
                        alt={product.title}
                        loading="lazy"
                        decoding="async"
                        onError={() => markImageFailed(live.imageUrl!)}
                        className="h-full w-full object-contain"
                      />
                    </div>
                  )}

                  <h3 className="mt-3.5 font-display text-base sm:text-lg font-extrabold text-white leading-snug">
                    {product.title}
                  </h3>

                  {renderLivePriceBlock(
                    live,
                    "dark",
                    `showcase-${index}`,
                    product
                  )}

                  {index === 0 && renderVariationsSelector("dark")}

                  <p className="mt-2 text-xs text-white/75 leading-relaxed">
                    {product.subtitle}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-white/10 pt-3.5 text-xs text-white/85">
                    {product.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-0.5 text-amber-400 font-bold">
                          ✓
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 border-t border-white/10 pt-4">
                  <a
                    href={live.url}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    onClick={() =>
                      onAmazonClick(product, `showcase-${index}`, live.url)
                    }
                    className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs sm:text-sm font-extrabold transition ${
                      isFeatured
                        ? "bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 hover:from-amber-300 hover:to-amber-400 shadow-md"
                        : "bg-white/15 text-white hover:bg-amber-400 hover:text-slate-950"
                    }`}
                  >
                    <span>{product.ctaLabel}</span>
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <p className="mt-5 text-center text-[11px] text-white/55">
        En calidad de Afiliado de Amazon ({activeTag}), GarajeListo.com obtiene
        ingresos por las compras adscritas que cumplen los requisitos aplicables
        sin ningún sobrecoste para ti.
        {legalPriceFooter ? ` ${legalPriceFooter}` : ""}
      </p>
    </section>
  );
}
