import { AMAZON_TAG_ES } from "@/lib/amazon";

export const AMAZON_PRODUCTS_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/amazon-products";

const ASIN_RE = /^[A-Z0-9]{10}$/;
const MEMORY_CACHE_TTL_MS = 10 * 60 * 1000;
const REQUEST_TIMEOUT_MS = 8000;

export interface LiveAmazonProduct {
  asin: string;
  country: string;
  partner_tag: string;
  marketplace: string;
  title: string | null;
  detail_page_url: string | null;
  image_large_url: string | null;
  image_medium_url: string | null;
  price_amount: number | null;
  price_currency: string | null;
  price_display: string | null;
  savings_amount: number | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  availability_type: string | null;
  availability_message: string | null;
  is_buy_box_winner: boolean | null;
  merchant_name: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
  fetched_at: string;
  expires_at: string;
}

export interface LiveAmazonVariation {
  asin: string;
  title: string | null;
  label: string;
  attributes: Record<string, string>;
  detail_page_url: string;
  image_url: string | null;
  price_amount: number | null;
  price_display: string | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
}

export interface AmazonBundleRequest {
  country?: "ES" | "US";
  partnerTag?: string;
  asins?: string[];
  searchQueries?: string[];
  variationAsin?: string;
}

export interface AmazonBundleResponse {
  ok: boolean;
  action: "bundle";
  country: "ES" | "US";
  partner_tag: string;
  live: boolean;
  reason?: string;
  items: Record<string, LiveAmazonProduct>;
  searches: Record<string, LiveAmazonProduct[]>;
  dimensions: string[];
  variations: LiveAmazonVariation[];
}

const responseCache = new Map<
  string,
  { expiresAt: number; data: AmazonBundleResponse }
>();
const inflightCache = new Map<string, Promise<AmazonBundleResponse>>();

function emptyBundle(
  country: "ES" | "US",
  partnerTag: string,
  reason?: string
): AmazonBundleResponse {
  return {
    ok: false,
    action: "bundle",
    country,
    partner_tag: partnerTag,
    live: false,
    reason,
    items: {},
    searches: {},
    dimensions: [],
    variations: [],
  };
}

export function normalizeAsin(raw?: string | null): string {
  const clean = String(raw || "").trim().toUpperCase();
  return ASIN_RE.test(clean) ? clean : "";
}

export function ensurePartnerTag(
  rawUrl: string | null | undefined,
  fallbackUrl: string,
  partnerTag: string = AMAZON_TAG_ES
): string {
  const candidate = (rawUrl || "").trim();
  if (!candidate) return fallbackUrl;
  try {
    const parsed = new URL(candidate);
    if (!parsed.searchParams.get("tag")) {
      parsed.searchParams.set("tag", partnerTag);
    }
    return parsed.toString();
  } catch {
    return fallbackUrl;
  }
}

export function formatAmazonFetchedAt(iso?: string | null): string {
  if (!iso) return "";
  try {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "";
    return new Intl.DateTimeFormat("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  } catch {
    return "";
  }
}

export async function fetchAmazonBundle(
  req: AmazonBundleRequest
): Promise<AmazonBundleResponse> {
  const country = req.country === "US" ? "US" : "ES";
  const partnerTag = (req.partnerTag || AMAZON_TAG_ES).trim().toLowerCase();

  // Creators API live enrichment is enabled strictly for Amazon Spain (ES).
  if (country !== "ES") {
    return emptyBundle(country, partnerTag, "us_disabled");
  }

  const asins = Array.from(
    new Set((req.asins || []).map((a) => normalizeAsin(a)).filter(Boolean))
  ).slice(0, 10);

  const searchQueries = Array.from(
    new Set(
      (req.searchQueries || [])
        .map((q) => String(q || "").trim())
        .filter(Boolean)
    )
  ).slice(0, 6);

  const variationAsin = normalizeAsin(req.variationAsin);

  if (asins.length === 0 && searchQueries.length === 0 && !variationAsin) {
    return emptyBundle(country, partnerTag, "empty_request");
  }

  const cacheKey = JSON.stringify({
    c: country,
    t: partnerTag,
    a: [...asins].sort(),
    q: [...searchQueries].sort(),
    v: variationAsin,
  });

  const now = Date.now();
  const cached = responseCache.get(cacheKey);
  if (cached && cached.expiresAt > now) {
    return cached.data;
  }

  const inflight = inflightCache.get(cacheKey);
  if (inflight) {
    return inflight;
  }

  const promise = (async (): Promise<AmazonBundleResponse> => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "bundle",
          country: "ES",
          partner_tag: partnerTag,
          asins,
          search_queries: searchQueries,
          variation_asin: variationAsin || undefined,
        }),
        signal: controller.signal,
      });

      if (!res.ok) {
        return emptyBundle(country, partnerTag, `http_${res.status}`);
      }

      const raw = (await res.json().catch(() => null)) as
        | Partial<AmazonBundleResponse>
        | null;

      if (!raw || typeof raw !== "object") {
        return emptyBundle(country, partnerTag, "invalid_json");
      }

      const normalized: AmazonBundleResponse = {
        ok: Boolean(raw.ok),
        action: "bundle",
        country: "ES",
        partner_tag: raw.partner_tag || partnerTag,
        live: Boolean(raw.live),
        reason: raw.reason,
        items: raw.items && typeof raw.items === "object" ? raw.items : {},
        searches:
          raw.searches && typeof raw.searches === "object" ? raw.searches : {},
        dimensions: Array.isArray(raw.dimensions) ? raw.dimensions : [],
        variations: Array.isArray(raw.variations) ? raw.variations : [],
      };

      if (normalized.live) {
        responseCache.set(cacheKey, {
          expiresAt: Date.now() + MEMORY_CACHE_TTL_MS,
          data: normalized,
        });
      }

      return normalized;
    } catch {
      return emptyBundle(country, partnerTag, "network_error");
    } finally {
      clearTimeout(timer);
      inflightCache.delete(cacheKey);
    }
  })();

  inflightCache.set(cacheKey, promise);
  return promise;
}
