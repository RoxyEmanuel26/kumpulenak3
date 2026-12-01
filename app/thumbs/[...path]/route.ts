import { NextRequest, NextResponse } from "next/server";
import { EPORNER_THUMB_PATH_REGEX } from "@/lib/video/thumb-url";

const UPSTREAM_THUMB_ORIGINS = [
  "https://static-ca-cdn.eporner.com/thumbs",
  "https://static-eu-cdn.eporner.com/thumbs",
  "https://static-sg-cdn.eporner.com/thumbs",
] as const;
const THIRTY_DAYS_SECONDS = 2_592_000;

type ThumbFetchResult =
  | { ok: true; body: Uint8Array; contentType: string }
  | { ok: false; status: 404 | 502; message: string };

const globalForThumbProxy = globalThis as unknown as {
  thumbInFlight?: Map<string, Promise<ThumbFetchResult>>;
};
const thumbInFlight = globalForThumbProxy.thumbInFlight ?? new Map<string, Promise<ThumbFetchResult>>();
globalForThumbProxy.thumbInFlight = thumbInFlight;

async function fetchUpstreamThumbWithMirrors(joinedPath: string): Promise<ThumbFetchResult> {
  for (const origin of UPSTREAM_THUMB_ORIGINS) {
    const upstreamUrl = `${origin}/${joinedPath}`;
    try {
      const upstreamRes = await fetch(upstreamUrl, {
        signal: AbortSignal.timeout(5000),
        headers: {
          "Accept": "image/jpeg,image/*;q=0.8",
        },
      });

      // Authoritative upstream deletion — do not waste retries on mirrors
      if (upstreamRes.status === 404 || upstreamRes.status === 410) {
        return { ok: false, status: 404, message: "Thumbnail not found" };
      }

      const contentType = upstreamRes.headers.get("content-type") || "";
      if (!upstreamRes.ok || !contentType.toLowerCase().startsWith("image/")) {
        continue;
      }

      const body = new Uint8Array(await upstreamRes.arrayBuffer());
      if (body.byteLength === 0) {
        continue;
      }

      return {
        ok: true,
        body,
        contentType: contentType.split(";")[0] || "image/jpeg",
      };
    } catch {
      // Transient timeout / connection hiccup — try next CDN mirror
      continue;
    }
  }

  return { ok: false, status: 502, message: "Upstream thumbnail unavailable" };
}

/**
 * First-party Cloudflare-cached thumbnail proxy: `/thumbs/[...path]`
 *
 * Why this exists:
 * Serving `.jpg` paths from our own domain lets Cloudflare cache them automatically
 * across 300+ global edge POPs (US, Europe, Asia) for 30 days with ~0% origin CPU
 * (pure stream pass-through, no sharp decoding), while multi-mirror fallback +
 * in-flight coalescing prevent transient upstream hiccups from returning 502s to Googlebot.
 */
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const resolved = await params;
  const segments = resolved.path;

  if (!Array.isArray(segments) || segments.length === 0) {
    return new NextResponse("Invalid thumbnail path", {
      status: 400,
      headers: { "Cache-Control": "no-store" },
    });
  }

  // Reject traversal or malformed segments strictly before joining
  if (segments.some((seg) => !seg || seg.includes("..") || seg.includes("\\") || seg.includes("/"))) {
    return new NextResponse("Invalid thumbnail path", {
      status: 400,
      headers: { "Cache-Control": "no-store" },
    });
  }

  const joinedPath = segments.join("/");
  if (!EPORNER_THUMB_PATH_REGEX.test(joinedPath)) {
    return new NextResponse("Invalid thumbnail path", {
      status: 400,
      headers: { "Cache-Control": "no-store" },
    });
  }

  let pending = thumbInFlight.get(joinedPath);
  if (!pending) {
    pending = fetchUpstreamThumbWithMirrors(joinedPath).finally(() => {
      thumbInFlight.delete(joinedPath);
    });
    thumbInFlight.set(joinedPath, pending);
  }

  const result = await pending;
  if (!result.ok) {
    return new NextResponse(result.message, {
      status: result.status,
      headers: { "Cache-Control": "no-store" },
    });
  }

  return new NextResponse(Buffer.from(result.body), {
    status: 200,
    headers: {
      "Content-Type": result.contentType,
      "Content-Length": String(result.body.byteLength),
      "Cache-Control": `public, max-age=${THIRTY_DAYS_SECONDS}, s-maxage=${THIRTY_DAYS_SECONDS}, immutable`,
      "CDN-Cache-Control": `public, max-age=${THIRTY_DAYS_SECONDS}`,
      "X-Content-Type-Options": "nosniff",
    },
  });
}
