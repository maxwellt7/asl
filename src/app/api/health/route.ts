import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export async function GET() {
  const checks: Record<string, { status: string; latency_ms?: number }> = {};

  // Database check
  const dbStart = Date.now();
  const { error: dbError } = await supabaseAdmin
    .from("clicks")
    .select("id", { count: "exact", head: true })
    .limit(1);
  checks.database = {
    status: dbError ? "unhealthy" : "healthy",
    latency_ms: Date.now() - dbStart,
  };

  const allHealthy = Object.values(checks).every(
    (c) => c.status === "healthy"
  );

  return NextResponse.json(
    {
      status: allHealthy ? "healthy" : "degraded",
      timestamp: new Date().toISOString(),
      version: process.env.NEXT_PUBLIC_APP_VERSION || "0.1.0",
      checks,
    },
    { status: allHealthy ? 200 : 503 }
  );
}
