"use client";

import { useMemo } from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import {
  getHoldingsByState,
  getElectricityByState,
  getZoneForState,
} from "@/lib/dataUtils";

interface StatsPanelProps {
  selectedState: string | null;
  censusYear: string;
  layer: "holdings" | "electricity" | "agrozones";
}

const PIE_COLORS = ["#1a5c2a", "#34a04b", "#65a30d", "#d97706", "#dc2626"];

export default function StatsPanel({ selectedState, censusYear, layer }: StatsPanelProps) {
  const holdings = useMemo(() => {
    if (!selectedState) return null;
    const all = getHoldingsByState(selectedState);
    return all.find((h) => h.census_year === censusYear) || null;
  }, [selectedState, censusYear]);

  const electricity = useMemo(() => {
    if (!selectedState) return null;
    return getElectricityByState(selectedState) || null;
  }, [selectedState]);

  const zones = useMemo(() => {
    if (!selectedState) return [];
    return getZoneForState(selectedState);
  }, [selectedState]);

  if (!selectedState) {
    return (
      <div className="h-full flex items-center justify-center text-center p-6">
        <div>
          <svg
            className="w-12 h-12 text-slate-300 mx-auto mb-3"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122"
            />
          </svg>
          <p className="text-sm text-slate-500">
            Click a state on the map to view details
          </p>
        </div>
      </div>
    );
  }

  const pieData = holdings
    ? [
        { name: "Marginal", value: holdings.marginal_area },
        { name: "Small", value: holdings.small_area },
        { name: "Semi-medium", value: holdings.semi_med_area },
        { name: "Medium", value: holdings.medium_area },
        { name: "Large", value: holdings.large_area },
      ]
    : [];

  const holdingsBarData = holdings
    ? [
        { name: "Marginal", holdings: holdings.marginal_no, area: holdings.marginal_area },
        { name: "Small", holdings: holdings.small_no, area: holdings.small_area },
        { name: "Semi-med", holdings: holdings.semi_med_no, area: holdings.semi_med_area },
        { name: "Medium", holdings: holdings.medium_no, area: holdings.medium_area },
        { name: "Large", holdings: holdings.large_no, area: holdings.large_area },
      ]
    : [];

  return (
    <div className="h-full overflow-y-auto scrollbar-thin p-4 space-y-4">
      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <h3 className="font-semibold text-base text-slate-800 mb-1">
          {selectedState}
        </h3>
        {zones.length > 0 && (
          <p className="text-xs text-slate-500">
            Agro Zone: {zones.map((z) => z.zone_name).join(", ")}
          </p>
        )}
      </div>

      {(layer === "holdings" || layer === "agrozones") && holdings && (
        <>
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <h4 className="text-sm font-medium text-slate-700 mb-1">
              Holdings Breakdown ({censusYear})
            </h4>
            <p className="text-xs text-slate-400 mb-3">Area in &apos;000 hectares</p>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={70}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {pieData.map((_, index) => (
                      <Cell key={index} fill={PIE_COLORS[index]} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) => [
                      `${Number(value).toLocaleString()} ('000 ha)`,
                    ]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {pieData.map((d, i) => (
                <span
                  key={d.name}
                  className="flex items-center gap-1 text-xs text-slate-600"
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full inline-block"
                    style={{ background: PIE_COLORS[i] }}
                  />
                  {d.name}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <h4 className="text-sm font-medium text-slate-700 mb-3">
              Holdings Count (&apos;000)
            </h4>
            <div className="h-44">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={holdingsBarData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 10 }}
                    tickLine={false}
                  />
                  <YAxis tick={{ fontSize: 10 }} tickLine={false} />
                  <Tooltip
                    formatter={(value) => [Number(value).toLocaleString()]}
                  />
                  <Bar dataKey="holdings" fill="#1a5c2a" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <h4 className="text-sm font-medium text-slate-700 mb-3">Summary</h4>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div className="bg-slate-50 rounded-lg p-2">
                <p className="text-xs text-slate-500">Total Holdings</p>
                <p className="font-semibold">
                  {holdings.total_no.toLocaleString()}K
                </p>
              </div>
              <div className="bg-slate-50 rounded-lg p-2">
                <p className="text-xs text-slate-500">Total Area</p>
                <p className="font-semibold">
                  {holdings.total_area.toLocaleString()}K ha
                </p>
              </div>
            </div>
          </div>
        </>
      )}

      {layer === "electricity" && electricity && (
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <h4 className="text-sm font-medium text-slate-700 mb-3">
            Agricultural Electricity
          </h4>
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-amber-50 rounded-lg p-3">
                <p className="text-xs text-amber-700">Agri GWh (2020-21)</p>
                <p className="text-lg font-bold text-amber-800">
                  {electricity.agri_gwh_2021.toLocaleString()}
                </p>
              </div>
              <div className="bg-amber-50 rounded-lg p-3">
                <p className="text-xs text-amber-700">Agri Share %</p>
                <p className="text-lg font-bold text-amber-800">
                  {electricity.agri_share_pct_2021}%
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-blue-50 rounded-lg p-3">
                <p className="text-xs text-blue-700">Agri GWh (2021-22)</p>
                <p className="text-lg font-bold text-blue-800">
                  {electricity.agri_gwh_2022.toLocaleString()}
                </p>
              </div>
              <div className="bg-blue-50 rounded-lg p-3">
                <p className="text-xs text-blue-700">Agri Share %</p>
                <p className="text-lg font-bold text-blue-800">
                  {electricity.agri_share_pct_2022}%
                </p>
              </div>
            </div>
            <div className="bg-slate-50 rounded-lg p-3">
              <p className="text-xs text-slate-500">Total Consumption (2021-22)</p>
              <p className="font-semibold">
                {electricity.total_gwh_2022.toLocaleString()} GWh
              </p>
            </div>
          </div>
        </div>
      )}

      {!holdings && layer !== "electricity" && (
        <div className="bg-slate-50 rounded-xl p-4 text-center">
          <p className="text-sm text-slate-400">
            No holdings data available for {selectedState} ({censusYear})
          </p>
        </div>
      )}
    </div>
  );
}
