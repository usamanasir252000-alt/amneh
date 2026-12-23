import { NextResponse } from "next/server";
import { shopifyAdminFetch } from "@/lib/shopify-admin";
import { UGC_ALLOWED_ORIGINS, UGC_STAGED_PREFIX, corsHeaders, rateLimited, clientIp, clean } from "@/lib/ugc";

export const dynamic = "force-dynamic";

export function OPTIONS(req: Request) {
  return new NextResponse(null, { status: 204, headers: corsHeaders(req.headers.get("origin")) });
}

// Saves an uploaded photo/video into Shopify Files as "ugc-<product>-<name>-<date>".
// It stays hidden until the owner adds it to the product's
// "Customer photos & videos" field in Shopify admin.
export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  const headers = corsHeaders(origin);
  if (!origin || !UGC_ALLOWED_ORIGINS.has(origin)) {
    return NextResponse.json({ error: "Not allowed" }, { status: 403, headers });
  }
  if (rateLimited(`sub:${clientIp(req)}`, 10, 60 * 60 * 1000)) {
    return NextResponse.json({ error: "Too many uploads, try again later." }, { status: 429, headers });
  }

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Bad request" }, { status: 400, headers }); }

  // honeypot: real customers never fill this hidden field
  if (clean(body.website, 50)) return NextResponse.json({ ok: true }, { headers });

  const resourceUrl = String(body.resourceUrl ?? "");
  const kind = body.kind === "video" ? "video" : "image";
  const name = clean(body.name, 40);
  const product = clean(body.product, 80).toLowerCase().replace(/[^a-z0-9-]/g, "");
  const text = clean(body.text, 300);
  const ratingNum = Math.round(Number(body.rating));
  const rating = ratingNum >= 1 && ratingNum <= 5 ? ratingNum : 0;

  if (!resourceUrl.startsWith(UGC_STAGED_PREFIX)) {
    return NextResponse.json({ error: "Upload not found, please try again." }, { status: 400, headers });
  }
  if (!name) return NextResponse.json({ error: "Please add your name." }, { status: 400, headers });

  // alt text carries the caption: amneh-ugc|name|rating|text
  const alt = ["amneh-ugc", name, String(rating), text].join("|").slice(0, 500);
  const date = new Date().toISOString().slice(0, 10);
  const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 30) || "x";
  const ext = resourceUrl.match(/\.[a-z0-9]{2,5}$/i)?.[0] ?? (kind === "image" ? ".jpg" : ".mp4");
  const filename = `ugc-${slug(product)}-${slug(name)}-${date}${ext}`;

  try {
    const data = await shopifyAdminFetch<{ fileCreate: { files: { id: string }[]; userErrors: { message: string }[] } }>(
      `mutation($files: [FileCreateInput!]!) {
        fileCreate(files: $files) { files { id } userErrors { message } }
      }`,
      { files: [{ originalSource: resourceUrl, contentType: kind === "image" ? "IMAGE" : "VIDEO", alt, filename }] },
    );
    if (data.fileCreate.userErrors.length || !data.fileCreate.files.length) {
      throw new Error(data.fileCreate.userErrors.map((e) => e.message).join("; ") || "no file");
    }
    return NextResponse.json({ ok: true }, { headers });
  } catch (err) {
    console.error("[ugc/submit]", err);
    return NextResponse.json({ error: "Couldn't save your upload, please try again." }, { status: 500, headers });
  }
}
