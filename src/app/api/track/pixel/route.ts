import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import {
  generateVisitorId,
  hashIp,
  getTransparentPixel,
} from "@/lib/tracking";

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  const userAgent = request.headers.get("user-agent") || "";
  const referrer = request.headers.get("referer") || null;

  const visitorId =
    request.cookies.get("_vid")?.value || generateVisitorId();
  const clickId = request.cookies.get("_cid")?.value || params.get("cid") || null;
  const pageUrl = params.get("url") || referrer;

  const pageViewData = {
    visitor_id: visitorId,
    click_id: clickId,
    page_url: pageUrl,
    referrer,
    user_agent: userAgent,
    ip_hash: hashIp(ip),
  };

  supabaseAdmin.from("page_views").insert(pageViewData).then(({ error }) => {
    if (error) console.error("Page view tracking error:", error);
  });

  const pixel = new Uint8Array(getTransparentPixel());
  return new NextResponse(pixel, {
    status: 200,
    headers: {
      "Content-Type": "image/gif",
      "Content-Length": pixel.length.toString(),
      "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
      Pragma: "no-cache",
      Expires: "0",
    },
  });
}
