"use client";

import { useMemo, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
  ScatterChart,
  Scatter,
  ZAxis,
  Cell,
} from "recharts";
import { rainfall, droughtYears } from "@/lib/dataUtils";

const SEVERITY_COLORS: Record<string, string> = {
  Slight: "#eab308",
  Moderate: "#f97316",
  Severe: "#dc2626",
  Calamitous: "#7f1d1d",
};

export default function RainfallTab() {
  const [yearRange, setYearRange] = useState<[number, number]>([0, rainfall.length - 1]);

  const filteredRainfall = useMemo(() => {
    return rainfall.slice(yearRange[0], yearRange[1] + 1);
  }, [yearRange]);

  const avgNormal = useMemo(() => {
    const norms = filteredRainfall.map((d) => d.monsoon_normal);
    return norms.reduce((a, b) => a + b, 0) / norms.length;
  }, [filteredRainfall]);

  const droughtScatter = useMemo(() => {
    return droughtYears.map((d) => ({
      year: d.year,
      pct: d.pct_country_affected ?? 10,
      area: d.area_affected_msqkm ?? 0.5,
      category: d.category,
    }));
  }, []);

  return (
    <div className="h-full flex flex-col p-4 gap-4 overflow-y-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-800">
            Rainfall Analysis
          </h2>
          <p className="text-sm text-slate-500">
            All-India rainfall by season (1996–2022)
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-medium text-slate-700">
            Monsoon Rainfall: Actual vs Normal
          </h3>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span>{rainfall[yearRange[0]]?.year}</span>
            <input
              type="range"
              min={0}
              max={rainfall.length - 1}
              value={yearRange[0]}
              onChange={(e) =>
                setYearRange([
                  Math.min(Number(e.target.value), yearRange[1]),
                  yearRange[1],
                ])
              }
              className="w-20 accent-emerald-600"
            />
            <input
              type="range"
              min={0}
              max={rainfall.length - 1}
              value={yearRange[1]}
              onChange={(e) =>
                setYearRange([
                  yearRange[0],
                  Math.max(Number(e.target.value), yearRange[0]),
                ])
              }
              className="w-20 accent-emerald-600"
            />
            <span>{rainfall[yearRange[1]]?.year}</span>
          </div>
        </div>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={filteredRainfall} barGap={2}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis
                dataKey="year"
                tick={{ fontSize: 10 }}
                tickLine={false}
                angle={-45}
                textAnchor="end"
                height={60}
              />
              <YAxis
                tick={{ fontSize: 10 }}
                tickLine={false}
                domain={[600, 1000]}
                label={{
                  value: "mm",
                  angle: -90,
                  position: "insideLeft",
                  style: { fontSize: 10 },
                }}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: 8,
                  border: "1px solid #e2e8f0",
                  fontSize: 12,
                }}
              />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <ReferenceLine
                y={avgNormal}
                stroke="#94a3b8"
                strokeDasharray="5 5"
                label={{
                  value: `Avg Normal: ${avgNormal.toFixed(0)} mm`,
                  position: "right",
                  style: { fontSize: 10, fill: "#94a3b8" },
                }}
              />
              <Bar
                dataKey="monsoon_actual"
                name="Actual Monsoon"
                fill="#1a5c2a"
                radius={[3, 3, 0, 0]}
              />
              <Bar
                dataKey="monsoon_normal"
                name="Normal"
                fill="#d97706"
                radius={[3, 3, 0, 0]}
                opacity={0.6}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <h3 className="text-sm font-medium text-slate-700 mb-3">
            Overall Rainfall Trend
          </h3>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={filteredRainfall}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis
                  dataKey="year"
                  tick={{ fontSize: 9 }}
                  tickLine={false}
                  angle={-45}
                  textAnchor="end"
                  height={55}
                />
                <YAxis tick={{ fontSize: 10 }} tickLine={false} />
                <Tooltip
                  contentStyle={{ borderRadius: 8, fontSize: 12 }}
                />
                <Bar
                  dataKey="overall_actual"
                  name="Overall (mm)"
                  radius={[3, 3, 0, 0]}
                >
                  {filteredRainfall.map((entry, index) => (
                    <Cell
                      key={index}
                      fill={
                        entry.monsoon_dep_pct < -10
                          ? "#dc2626"
                          : entry.monsoon_dep_pct < 0
                          ? "#f97316"
                          : "#1a5c2a"
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <h3 className="text-sm font-medium text-slate-700 mb-3">
            Monsoon Departure %
          </h3>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={filteredRainfall}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis
                  dataKey="year"
                  tick={{ fontSize: 9 }}
                  tickLine={false}
                  angle={-45}
                  textAnchor="end"
                  height={55}
                />
                <YAxis tick={{ fontSize: 10 }} tickLine={false} />
                <Tooltip
                  contentStyle={{ borderRadius: 8, fontSize: 12 }}
                />
                <ReferenceLine y={0} stroke="#64748b" />
                <Bar
                  dataKey="monsoon_dep_pct"
                  name="Departure %"
                  radius={[3, 3, 0, 0]}
                >
                  {filteredRainfall.map((entry, index) => (
                    <Cell
                      key={index}
                      fill={
                        entry.monsoon_dep_pct < -10
                          ? "#dc2626"
                          : entry.monsoon_dep_pct < 0
                          ? "#f97316"
                          : "#16a34a"
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-medium text-slate-700">
            Drought Years Timeline (1876–2009)
          </h3>
          <div className="flex items-center gap-3">
            {Object.entries(SEVERITY_COLORS).map(([cat, color]) => (
              <span
                key={cat}
                className="flex items-center gap-1 text-xs text-slate-600"
              >
                <span
                  className="w-2.5 h-2.5 rounded-full inline-block"
                  style={{ background: color }}
                />
                {cat}
              </span>
            ))}
          </div>
        </div>
        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 10, right: 10, bottom: 10, left: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis
                dataKey="year"
                type="number"
                domain={[1870, 2015]}
                tick={{ fontSize: 10 }}
                tickLine={false}
              />
              <YAxis
                dataKey="pct"
                name="% Affected"
                tick={{ fontSize: 10 }}
                tickLine={false}
                label={{
                  value: "% Country Affected",
                  angle: -90,
                  position: "insideLeft",
                  style: { fontSize: 10 },
                }}
              />
              <ZAxis dataKey="area" range={[40, 200]} />
              <Tooltip
                content={({ active, payload }) => {
                  if (!active || !payload?.length) return null;
                  const d = payload[0].payload;
                  return (
                    <div className="bg-white rounded-lg p-2 shadow-md border text-xs">
                      <p className="font-semibold">{d.year}</p>
                      <p>Category: {d.category}</p>
                      {d.area > 0 && <p>Area: {d.area} M sq km</p>}
                      <p>{d.pct}% country affected</p>
                    </div>
                  );
                }}
              />
              <Scatter data={droughtScatter}>
                {droughtScatter.map((d, i) => (
                  <Cell
                    key={i}
                    fill={SEVERITY_COLORS[d.category] || "#94a3b8"}
                  />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          {
            label: "Highest Monsoon",
            value: `${Math.max(...rainfall.map((r) => r.monsoon_actual)).toFixed(1)} mm`,
            sub: rainfall.reduce((a, b) =>
              b.monsoon_actual > a.monsoon_actual ? b : a
            ).year,
          },
          {
            label: "Lowest Monsoon",
            value: `${Math.min(...rainfall.map((r) => r.monsoon_actual)).toFixed(1)} mm`,
            sub: rainfall.reduce((a, b) =>
              b.monsoon_actual < a.monsoon_actual ? b : a
            ).year,
          },
          {
            label: "Total Drought Events",
            value: droughtYears.length.toString(),
            sub: "1876–2009",
          },
          {
            label: "Calamitous Droughts",
            value: droughtYears
              .filter((d) => d.category === "Calamitous")
              .length.toString(),
            sub: "Worst: 1918 (68.7%)",
          },
        ].map((card) => (
          <div
            key={card.label}
            className="bg-white rounded-xl border border-slate-200 p-3"
          >
            <p className="text-xs text-slate-500">{card.label}</p>
            <p className="text-lg font-bold text-slate-800">{card.value}</p>
            <p className="text-[10px] text-slate-400">{card.sub}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
