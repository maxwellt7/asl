import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;

  const clickId = params.get("click_id") || params.get("cid");
  if (!clickId) {
    return NextResponse.json(
      { error: "click_id is required" },
      { status: 400 }
    );
  }

  const conversionData = {
    click_id: clickId,
    offer_id: params.get("offer_id") || params.get("oid") || null,
    payout: parseFloat(params.get("payout") || "0"),
    revenue: parseFloat(params.get("revenue") || params.get("amount") || "0"),
    status: params.get("status") || "approved",
    network: params.get("network") || params.get("nw") || null,
    transaction_id: params.get("transaction_id") || params.get("tid") || null,
    postback_data: Object.fromEntries(params.entries()),
  };

  const { error } = await supabaseAdmin
    .from("conversions")
    .insert(conversionData);

  if (error) {
    console.error("Postback tracking error:", error);
    return NextResponse.json({ error: "Postback failed" }, { status: 500 });
  }

  // Update variant conversion count if we can match the click
  const { data: click } = await supabaseAdmin
    .from("clicks")
    .select("variant, landing_page")
    .eq("click_id", clickId)
    .single();

  if (click?.variant && click?.landing_page) {
    const { data: page } = await supabaseAdmin
      .from("landing_pages")
      .select("id")
      .eq("slug", click.landing_page)
      .single();

    if (page) {
      await supabaseAdmin.rpc("increment_variant_conversions", {
        p_page_id: page.id,
        p_variant_key: click.variant,
      });
    }
  }

  return new NextResponse("OK", { status: 200 });
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  const clickId = body.click_id || body.cid;
  if (!clickId) {
    return NextResponse.json(
      { error: "click_id is required" },
      { status: 400 }
    );
  }

  const conversionData = {
    click_id: clickId,
    offer_id: body.offer_id || null,
    payout: parseFloat(body.payout || "0"),
    revenue: parseFloat(body.revenue || body.amount || "0"),
    status: body.status || "approved",
    network: body.network || null,
    transaction_id: body.transaction_id || null,
    postback_data: body,
  };

  const { error } = await supabaseAdmin
    .from("conversions")
    .insert(conversionData);

  if (error) {
    console.error("Postback tracking error:", error);
    return NextResponse.json({ error: "Postback failed" }, { status: 500 });
  }

  return NextResponse.json({ status: "ok" });
}
