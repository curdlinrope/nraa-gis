"use client";

import { useMemo, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";
import { landUse } from "@/lib/dataUtils";

const CLASSIFICATIONS = [
  "Forests",
  "Net area sown",
  "Not available for cultivation",
  "Fallow land",
  "Gross cropped area",
  "Net irrigated area",
];

const COLORS: Record<string, string> = {
  Forests: "#16a34a",
  "Net area sown": "#2563eb",
  "Not available for cultivation": "#dc2626",
  "Fallow land": "#d97706",
  "Gross cropped area": "#7c3aed",
  "Net irrigated area": "#0891b2",
};

export default function LandUseTab() {
  const [chartType, setChartType] = useState<"line" | "area">("area");
  const [selectedClassifications, setSelectedClassifications] = useState<string[]>([
    "Forests",
    "Net area sown",
    "Net irrigated area",
  ]);

  const years = useMemo(() => {
    return Array.from(new Set(landUse.map((d) => d.year)));
  }, []);

  const chartData = useMemo(() => {
    return years.map((year) => {
      const row: Record<string, string | number> = { year };
      CLASSIFICATIONS.forEach((cls) => {
        const entry = landUse.find(
          (d) => d.year === year && d.classification === cls
        );
        row[cls] = entry?.value_million_ha ?? 0;
      });
      return row;
    });
  }, [years]);

  function toggleClassification(cls: string) {
    setSelectedClassifications((prev) =>
      prev.includes(cls) ? prev.filter((c) => c !== cls) : [...prev, cls]
    );
  }

  return (
    <div className="h-full flex flex-col p-4 gap-4 overflow-y-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-800">
            Land Use Classification Trends
          </h2>
          <p className="text-sm text-slate-500">
            India (1950-51 to 2019-20), million hectares
          </p>
        </div>
        <div className="flex gap-1 bg-slate-100 rounded-lg p-1">
          <button
            onClick={() => setChartType("area")}
            className={`px-3 py-1 text-xs rounded-md transition ${
              chartType === "area"
                ? "bg-white text-slate-800 shadow-sm"
                : "text-slate-500"
            }`}
          >
            Area
          </button>
          <button
            onClick={() => setChartType("line")}
            className={`px-3 py-1 text-xs rounded-md transition ${
              chartType === "line"
                ? "bg-white text-slate-800 shadow-sm"
                : "text-slate-500"
            }`}
          >
            Line
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {CLASSIFICATIONS.map((cls) => (
          <button
            key={cls}
            onClick={() => toggleClassification(cls)}
            className={`px-3 py-1.5 text-xs rounded-full border transition ${
              selectedClassifications.includes(cls)
                ? "border-current font-medium"
                : "border-slate-200 text-slate-400"
            }`}
            style={{
              color: selectedClassifications.includes(cls)
                ? COLORS[cls]
                : undefined,
              borderColor: selectedClassifications.includes(cls)
                ? COLORS[cls]
                : undefined,
              backgroundColor: selectedClassifications.includes(cls)
                ? `${COLORS[cls]}10`
                : undefined,
            }}
          >
            {cls}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-4 flex-1 min-h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === "area" ? (
            <AreaChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis
                dataKey="year"
                tick={{ fontSize: 11 }}
                tickLine={false}
                angle={-45}
                textAnchor="end"
                height={60}
              />
              <YAxis tick={{ fontSize: 11 }} tickLine={false} />
              <Tooltip
                contentStyle={{
                  borderRadius: 8,
                  border: "1px solid #e2e8f0",
                  fontSize: 12,
                }}
              />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              {selectedClassifications.map((cls) => (
                <Area
                  key={cls}
                  type="monotone"
                  dataKey={cls}
                  stroke={COLORS[cls]}
                  fill={COLORS[cls]}
                  fillOpacity={0.15}
                  strokeWidth={2}
                />
              ))}
            </AreaChart>
          ) : (
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis
                dataKey="year"
                tick={{ fontSize: 11 }}
                tickLine={false}
                angle={-45}
                textAnchor="end"
                height={60}
              />
              <YAxis tick={{ fontSize: 11 }} tickLine={false} />
              <Tooltip
                contentStyle={{
                  borderRadius: 8,
                  border: "1px solid #e2e8f0",
                  fontSize: 12,
                }}
              />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              {selectedClassifications.map((cls) => (
                <Line
                  key={cls}
                  type="monotone"
                  dataKey={cls}
                  stroke={COLORS[cls]}
                  strokeWidth={2}
                  dot={{ r: 3 }}
                />
              ))}
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {CLASSIFICATIONS.map((cls) => {
          const latest = landUse.find(
            (d) => d.classification === cls && d.year === "2019-20"
          );
          const earliest = landUse.find(
            (d) => d.classification === cls && d.year === "1950-51"
          );
          const change =
            latest && earliest
              ? latest.value_million_ha - earliest.value_million_ha
              : 0;
          return (
            <div
              key={cls}
              className="bg-white rounded-xl border border-slate-200 p-3"
            >
              <p className="text-[10px] text-slate-500 mb-1 truncate">{cls}</p>
              <p className="text-lg font-bold text-slate-800">
                {latest?.value_million_ha ?? "—"}
              </p>
              <p
                className={`text-xs ${
                  change >= 0 ? "text-emerald-600" : "text-red-600"
                }`}
              >
                {change >= 0 ? "+" : ""}
                {change.toFixed(1)} M ha since 1950
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
