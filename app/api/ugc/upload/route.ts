import { NextResponse } from "next/server";
import { shopifyAdminFetch } from "@/lib/shopify-admin";
import {
  UGC_ALLOWED_ORIGINS, UGC_IMAGE_TYPES, UGC_VIDEO_TYPES, UGC_MAX_IMAGE_BYTES, UGC_MAX_VIDEO_BYTES,
  corsHeaders, rateLimited, clientIp, clean,
} from "@/lib/ugc";

export const dynamic = "force-dynamic";

export function OPTIONS(req: Request) {
  return new NextResponse(null, { status: 204, headers: corsHeaders(req.headers.get("origin")) });
}

// Returns a one-time Shopify upload slot; the browser uploads the file to it directly.
export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  const headers = corsHeaders(origin);
  if (!origin || !UGC_ALLOWED_ORIGINS.has(origin)) {
    return NextResponse.json({ error: "Not allowed" }, { status: 403, headers });
  }
  if (rateLimited(`up:${clientIp(req)}`, 10, 60 * 60 * 1000)) {
    return NextResponse.json({ error: "Too many uploads, try again later." }, { status: 429, headers });
  }

  let body: { filename?: string; mimeType?: string; fileSize?: number };
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Bad request" }, { status: 400, headers }); }

  const mimeType = clean(body.mimeType, 40).toLowerCase();
  const size = Number(body.fileSize);
  const isImage = UGC_IMAGE_TYPES.has(mimeType);
  const isVideo = UGC_VIDEO_TYPES.has(mimeType);
  if (!isImage && !isVideo) {
    return NextResponse.json({ error: "Please choose a photo (JPG, PNG, WEBP, HEIC) or a video (MP4, MOV)." }, { status: 400, headers });
  }
  const max = isImage ? UGC_MAX_IMAGE_BYTES : UGC_MAX_VIDEO_BYTES;
  if (!Number.isFinite(size) || size <= 0 || size > max) {
    return NextResponse.json({ error: `That file is too big. Max ${isImage ? "10" : "50"} MB.` }, { status: 400, headers });
  }
  const ext = (clean(body.filename, 120).match(/\.[a-z0-9]{2,5}$/i)?.[0] ?? "").toLowerCase();
  const filename = `ugc-upload${ext || (isImage ? ".jpg" : ".mp4")}`;

  try {
    const data = await shopifyAdminFetch<{
      stagedUploadsCreate: {
        stagedTargets: { url: string; resourceUrl: string; parameters: { name: string; value: string }[] }[];
        userErrors: { message: string }[];
      };
    }>(
      `mutation($input: [StagedUploadInput!]!) {
        stagedUploadsCreate(input: $input) {
          stagedTargets { url resourceUrl parameters { name value } }
          userErrors { message }
        }
      }`,
      { input: [{ filename, mimeType, fileSize: String(Math.round(size)), resource: isImage ? "IMAGE" : "VIDEO", httpMethod: "POST" }] },
    );
    const target = data.stagedUploadsCreate.stagedTargets[0];
    if (!target || data.stagedUploadsCreate.userErrors.length) {
      throw new Error(data.stagedUploadsCreate.userErrors.map((e) => e.message).join("; ") || "no target");
    }
    return NextResponse.json({ ...target, kind: isImage ? "image" : "video" }, { headers });
  } catch (err) {
    console.error("[ugc/upload]", err);
    return NextResponse.json({ error: "Upload isn't available right now, please try again." }, { status: 500, headers });
  }
}
