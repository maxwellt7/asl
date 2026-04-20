import { supabaseAdmin } from "./supabase";

export interface AttributionResult {
  click_id: string;
  visitor_id: string;
  source: string | null;
  medium: string | null;
  campaign: string | null;
  landing_page: string | null;
  variant: string | null;
  device_type: string | null;
  clicked_at: string;
  converted_at: string;
  payout: number;
  revenue: number;
  time_to_convert_seconds: number;
}

export async function getAttributionReport(
  startDate: string,
  endDate: string,
  groupBy: "source" | "campaign" | "landing_page" | "variant" | "device_type" = "source"
) {
  const { data, error } = await supabaseAdmin
    .from("conversions")
    .select(
      `
      click_id,
      payout,
      revenue,
      status,
      created_at
    `
    )
    .gte("created_at", startDate)
    .lte("created_at", endDate)
    .eq("status", "approved");

  if (error || !data) return { data: null, error };

  const clickIds = data.map((c) => c.click_id);
  if (clickIds.length === 0) return { data: [], error: null };

  const { data: clicks, error: clickError } = await supabaseAdmin
    .from("clicks")
    .select("click_id, visitor_id, source, medium, campaign, landing_page, variant, device_type, created_at")
    .in("click_id", clickIds);

  if (clickError || !clicks) return { data: null, error: clickError };

  const clickMap = new Map(clicks.map((c) => [c.click_id, c]));

  const attributed: AttributionResult[] = data
    .map((conv) => {
      const click = clickMap.get(conv.click_id);
      if (!click) return null;
      return {
        click_id: conv.click_id,
        visitor_id: click.visitor_id,
        source: click.source,
        medium: click.medium,
        campaign: click.campaign,
        landing_page: click.landing_page,
        variant: click.variant,
        device_type: click.device_type,
        clicked_at: click.created_at,
        converted_at: conv.created_at,
        payout: conv.payout,
        revenue: conv.revenue,
        time_to_convert_seconds: Math.round(
          (new Date(conv.created_at).getTime() -
            new Date(click.created_at).getTime()) /
            1000
        ),
      };
    })
    .filter((r): r is AttributionResult => r !== null);

  const grouped = new Map<
    string,
    { clicks: number; conversions: number; revenue: number; payout: number }
  >();

  for (const result of attributed) {
    const key = result[groupBy] || "unknown";
    const existing = grouped.get(key) || {
      clicks: 0,
      conversions: 0,
      revenue: 0,
      payout: 0,
    };
    existing.conversions++;
    existing.revenue += result.revenue;
    existing.payout += result.payout;
    grouped.set(key, existing);
  }

  // Get total clicks per group for conversion rate
  const { data: allClicks } = await supabaseAdmin
    .from("clicks")
    .select(groupBy)
    .gte("created_at", startDate)
    .lte("created_at", endDate);

  if (allClicks) {
    for (const click of allClicks) {
      const key = (click as Record<string, string>)[groupBy] || "unknown";
      const existing = grouped.get(key);
      if (existing) {
        existing.clicks++;
      }
    }
  }

  const report = Array.from(grouped.entries()).map(([key, stats]) => ({
    [groupBy]: key,
    clicks: stats.clicks,
    conversions: stats.conversions,
    conversion_rate:
      stats.clicks > 0
        ? ((stats.conversions / stats.clicks) * 100).toFixed(2) + "%"
        : "0%",
    revenue: stats.revenue,
    payout: stats.payout,
    profit: stats.revenue - stats.payout,
    roas:
      stats.payout > 0
        ? ((stats.revenue / stats.payout) * 100).toFixed(0) + "%"
        : "N/A",
  }));

  return { data: report, error: null };
}
