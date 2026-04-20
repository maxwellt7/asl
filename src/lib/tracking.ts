import { createHash } from "crypto";
import { nanoid } from "nanoid";

export function generateClickId(): string {
  return nanoid(21);
}

export function generateVisitorId(): string {
  return nanoid(16);
}

export function hashIp(ip: string): string {
  return createHash("sha256").update(ip).digest("hex").slice(0, 16);
}

export function detectDeviceType(
  userAgent: string
): "mobile" | "tablet" | "desktop" {
  const ua = userAgent.toLowerCase();
  if (/mobile|android.*mobile|iphone|ipod/.test(ua)) return "mobile";
  if (/tablet|ipad|android(?!.*mobile)/.test(ua)) return "tablet";
  return "desktop";
}

export function parseUtmParams(params: URLSearchParams) {
  return {
    source: params.get("utm_source") || params.get("source") || null,
    medium: params.get("utm_medium") || params.get("medium") || null,
    campaign: params.get("utm_campaign") || params.get("campaign") || null,
    content: params.get("utm_content") || params.get("content") || null,
    term: params.get("utm_term") || params.get("term") || null,
    sub1: params.get("sub1") || params.get("s1") || null,
    sub2: params.get("sub2") || params.get("s2") || null,
    sub3: params.get("sub3") || params.get("s3") || null,
    sub4: params.get("sub4") || params.get("s4") || null,
    sub5: params.get("sub5") || params.get("s5") || null,
    offer_id: params.get("offer_id") || params.get("oid") || null,
    network: params.get("network") || params.get("nw") || null,
  };
}

const TRANSPARENT_PIXEL = Buffer.from(
  "R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",
  "base64"
);

export function getTransparentPixel(): Buffer {
  return TRANSPARENT_PIXEL;
}
