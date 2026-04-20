import { NextRequest, NextResponse } from "next/server";
import { getAttributionReport } from "@/lib/attribution";
import { supabaseAdmin } from "@/lib/supabase";

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;

  const now = new Date();
  const startDate =
    params.get("start") ||
    new Date(now.getFullYear(), now.getMonth(), now.getDate() - 7).toISOString();
  const endDate = params.get("end") || now.toISOString();
  const groupBy =
    (params.get("group_by") as "source" | "campaign" | "landing_page" | "variant" | "device_type") ||
    "source";

  const [report, clickCount, conversionCount] = await Promise.all([
    getAttributionReport(startDate, endDate, groupBy),
    supabaseAdmin
      .from("clicks")
      .select("id", { count: "exact", head: true })
      .gte("created_at", startDate)
      .lte("created_at", endDate),
    supabaseAdmin
      .from("conversions")
      .select("id", { count: "exact", head: true })
      .gte("created_at", startDate)
      .lte("created_at", endDate)
      .eq("status", "approved"),
  ]);

  if (report.error) {
    return NextResponse.json(
      { error: "Failed to generate report" },
      { status: 500 }
    );
  }

  return NextResponse.json({
    period: { start: startDate, end: endDate },
    summary: {
      total_clicks: clickCount.count || 0,
      total_conversions: conversionCount.count || 0,
      conversion_rate:
        clickCount.count && clickCount.count > 0
          ? (
              ((conversionCount.count || 0) / clickCount.count) *
              100
            ).toFixed(2) + "%"
          : "0%",
    },
    breakdown: report.data,
    grouped_by: groupBy,
  });
}
