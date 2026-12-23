// Customer photo & video uploads from the Shopify store (shop.amnehofficial.com).
// Flow: the store asks /api/ugc/upload for a one-time Shopify upload slot, the
// customer's browser sends the file straight to Shopify's storage, then
// /api/ugc/submit saves it into Shopify Files (named "ugc-…") for the owner to
// review. Nothing shows on the site until the owner adds the file to the
// product's "Customer photos & videos" field in Shopify admin.

export const UGC_ALLOWED_ORIGINS = new Set([
  "https://shop.amnehofficial.com",
  "https://pnghcx-hg.myshopify.com",
]);

export const UGC_IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"]);
export const UGC_VIDEO_TYPES = new Set(["video/mp4", "video/quicktime", "video/webm"]);
export const UGC_MAX_IMAGE_BYTES = 10 * 1024 * 1024;
export const UGC_MAX_VIDEO_BYTES = 50 * 1024 * 1024;
export const UGC_STAGED_PREFIX = "https://shopify-staged-uploads.storage.googleapis.com/";

export function corsHeaders(origin: string | null): Record<string, string> {
  const allowed = origin && UGC_ALLOWED_ORIGINS.has(origin) ? origin : "https://shop.amnehofficial.com";
  return {
    "Access-Control-Allow-Origin": allowed,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

// Best-effort per-instance rate limit (serverless instances don't share memory,
// so this only blunts bursts from one visitor).
const hits = new Map<string, number[]>();
export function rateLimited(key: string, max: number, windowMs: number): boolean {
  const now = Date.now();
  const list = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  list.push(now);
  hits.set(key, list);
  if (hits.size > 5000) hits.clear();
  return list.length > max;
}

export function clientIp(req: Request): string {
  return (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
}

export function clean(value: unknown, max: number): string {
  return String(value ?? "")
    .replace(/[\u0000-\u001f\u007f|]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}
