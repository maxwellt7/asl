"use client";

import { useState, useEffect, useCallback } from "react";

type GroupBy = "source" | "campaign" | "landing_page" | "variant" | "device_type";
type DateRange = "1d" | "7d" | "30d" | "custom";

interface Summary {
  total_clicks: number;
  total_conversions: number;
  conversion_rate: string;
}

interface BreakdownRow {
  [key: string]: string | number;
  clicks: number;
  conversions: number;
  conversion_rate: string;
  revenue: number;
  payout: number;
  profit: number;
  roas: string;
}

interface ReportData {
  period: { start: string; end: string };
  summary: Summary;
  breakdown: BreakdownRow[] | null;
  grouped_by: string;
}

function getDateRange(range: DateRange): { start: string; end: string } {
  const now = new Date();
  const end = now.toISOString();
  const days = range === "1d" ? 1 : range === "7d" ? 7 : 30;
  const start = new Date(now.getTime() - days * 86400000).toISOString();
  return { start, end };
}

function fmt(n: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);
}

export default function DashboardPage() {
  const [data, setData] = useState<ReportData | null>(null);
  const [loading, setLoading] = useState(true);
  const [groupBy, setGroupBy] = useState<GroupBy>("source");
  const [dateRange, setDateRange] = useState<DateRange>("7d");

  const fetchReport = useCallback(async () => {
    setLoading(true);
    const { start, end } = getDateRange(dateRange);
    const params = new URLSearchParams({ start, end, group_by: groupBy });
    const res = await fetch(`/api/reporting?${params}`);
    const json = await res.json();
    setData(json);
    setLoading(false);
  }, [groupBy, dateRange]);

  useEffect(() => {
    fetchReport();
  }, [fetchReport]);

  useEffect(() => {
    const interval = setInterval(fetchReport, 30000);
    return () => clearInterval(interval);
  }, [fetchReport]);

  const totalRevenue = data?.breakdown?.reduce((s, r) => s + (r.revenue || 0), 0) ?? 0;
  const totalPayout = data?.breakdown?.reduce((s, r) => s + (r.payout || 0), 0) ?? 0;
  const totalProfit = totalRevenue - totalPayout;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white px-6 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Performance Dashboard</h1>
          <div className="flex items-center gap-3">
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value as DateRange)}
              className="rounded-md border border-gray-300 px-3 py-2 text-sm"
            >
              <option value="1d">Last 24h</option>
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
            </select>
            <select
              value={groupBy}
              onChange={(e) => setGroupBy(e.target.value as GroupBy)}
              className="rounded-md border border-gray-300 px-3 py-2 text-sm"
            >
              <option value="source">By Source</option>
              <option value="campaign">By Campaign</option>
              <option value="landing_page">By Landing Page</option>
              <option value="variant">By Variant</option>
              <option value="device_type">By Device</option>
            </select>
            <button
              onClick={fetchReport}
              className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              Refresh
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8">
        {/* KPI Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          <KPICard
            label="Total Clicks"
            value={data?.summary.total_clicks?.toLocaleString() ?? "—"}
            loading={loading}
          />
          <KPICard
            label="Conversions"
            value={data?.summary.total_conversions?.toLocaleString() ?? "—"}
            loading={loading}
          />
          <KPICard
            label="CVR"
            value={data?.summary.conversion_rate ?? "—"}
            loading={loading}
          />
          <KPICard
            label="Revenue"
            value={fmt(totalRevenue)}
            loading={loading}
          />
          <KPICard
            label="Profit"
            value={fmt(totalProfit)}
            highlight={totalProfit > 0}
            loading={loading}
          />
        </div>

        {/* Breakdown Table */}
        <div className="mt-8 overflow-hidden rounded-xl bg-white shadow ring-1 ring-gray-200">
          <div className="border-b border-gray-200 px-6 py-4">
            <h2 className="text-lg font-semibold text-gray-900">
              Breakdown by {groupBy.replace("_", " ")}
            </h2>
          </div>
          {loading ? (
            <div className="px-6 py-12 text-center text-gray-500">Loading...</div>
          ) : !data?.breakdown?.length ? (
            <div className="px-6 py-12 text-center text-gray-500">
              No data for this period
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                      {groupBy.replace("_", " ")}
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">Clicks</th>
                    <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">Conv</th>
                    <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">CVR</th>
                    <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">Revenue</th>
                    <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">Payout</th>
                    <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">Profit</th>
                    <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">ROAS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {data.breakdown.map((row, i) => (
                    <tr key={i} className="hover:bg-gray-50">
                      <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-gray-900">
                        {String(row[groupBy] ?? "unknown")}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-right text-sm text-gray-600">
                        {row.clicks.toLocaleString()}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-right text-sm text-gray-600">
                        {row.conversions.toLocaleString()}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-right text-sm text-gray-600">
                        {row.conversion_rate}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-right text-sm text-gray-600">
                        {fmt(row.revenue)}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-right text-sm text-gray-600">
                        {fmt(row.payout)}
                      </td>
                      <td className={`whitespace-nowrap px-6 py-4 text-right text-sm font-medium ${row.profit > 0 ? "text-green-600" : "text-red-600"}`}>
                        {fmt(row.profit)}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-right text-sm text-gray-600">
                        {row.roas}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function KPICard({
  label,
  value,
  highlight,
  loading,
}: {
  label: string;
  value: string;
  highlight?: boolean;
  loading: boolean;
}) {
  return (
    <div className="rounded-xl bg-white p-6 shadow ring-1 ring-gray-200">
      <p className="text-sm font-medium text-gray-500">{label}</p>
      <p
        className={`mt-2 text-2xl font-bold ${
          loading ? "animate-pulse text-gray-300" : highlight ? "text-green-600" : "text-gray-900"
        }`}
      >
        {loading ? "—" : value}
      </p>
    </div>
  );
}
