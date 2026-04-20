import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import {
  generateClickId,
  generateVisitorId,
  hashIp,
  detectDeviceType,
  parseUtmParams,
} from "@/lib/tracking";

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const utmData = parseUtmParams(params);
  const redirectUrl = params.get("url") || params.get("redirect");

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  const userAgent = request.headers.get("user-agent") || "";
  const referrer = request.headers.get("referer") || null;

  const clickId = params.get("click_id") || generateClickId();
  const visitorId =
    request.cookies.get("_vid")?.value || generateVisitorId();
  const ipHash = hashIp(ip);
  const deviceType = detectDeviceType(userAgent);
  const landingPage = params.get("lp") || params.get("landing_page") || null;

  const clickData = {
    click_id: clickId,
    visitor_id: visitorId,
    ...utmData,
    landing_page: landingPage,
    user_agent: userAgent,
    ip_hash: ipHash,
    referrer,
    device_type: deviceType,
  };

  const { error } = await supabaseAdmin.from("clicks").insert(clickData);

  if (error) {
    console.error("Click tracking error:", error);
    if (redirectUrl) {
      return NextResponse.redirect(redirectUrl);
    }
    return NextResponse.json({ error: "Tracking failed" }, { status: 500 });
  }

  const response = redirectUrl
    ? NextResponse.redirect(redirectUrl)
    : NextResponse.json({ click_id: clickId, visitor_id: visitorId });

  response.cookies.set("_vid", visitorId, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 365,
    path: "/",
  });

  response.cookies.set("_cid", clickId, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 30,
    path: "/",
  });

  return response;
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  const userAgent = request.headers.get("user-agent") || "";

  const clickId = body.click_id || generateClickId();
  const visitorId =
    request.cookies.get("_vid")?.value ||
    body.visitor_id ||
    generateVisitorId();

  const clickData = {
    click_id: clickId,
    visitor_id: visitorId,
    source: body.source || null,
    medium: body.medium || null,
    campaign: body.campaign || null,
    content: body.content || null,
    term: body.term || null,
    sub1: body.sub1 || null,
    sub2: body.sub2 || null,
    sub3: body.sub3 || null,
    sub4: body.sub4 || null,
    sub5: body.sub5 || null,
    landing_page: body.landing_page || null,
    variant: body.variant || null,
    offer_id: body.offer_id || null,
    network: body.network || null,
    user_agent: userAgent,
    ip_hash: hashIp(ip),
    referrer: body.referrer || request.headers.get("referer") || null,
    device_type: detectDeviceType(userAgent),
  };

  const { error } = await supabaseAdmin.from("clicks").insert(clickData);

  if (error) {
    console.error("Click tracking error:", error);
    return NextResponse.json({ error: "Tracking failed" }, { status: 500 });
  }

  const response = NextResponse.json({
    click_id: clickId,
    visitor_id: visitorId,
  });

  response.cookies.set("_vid", visitorId, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 365,
    path: "/",
  });

  response.cookies.set("_cid", clickId, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 30,
    path: "/",
  });

  return response;
}
