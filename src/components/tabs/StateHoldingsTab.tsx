"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import StatsPanel from "@/components/StatsPanel";

const MapPanel = dynamic(() => import("@/components/MapPanel"), { ssr: false });

type MapLayer = "holdings" | "electricity";

export default function StateHoldingsTab() {
  const [selectedState, setSelectedState] = useState<string | null>(null);
  const [censusYear, setCensusYear] = useState<string>("2015-16");
  const [mapLayer, setMapLayer] = useState<MapLayer>("holdings");

  return (
    <div className="h-full flex flex-col">
      <div className="px-4 pt-4 pb-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-800">
            {mapLayer === "holdings"
              ? "State-wise Operational Holdings"
              : "Agricultural Electricity Consumption"}
          </h2>
          <p className="text-sm text-slate-500">
            {mapLayer === "holdings"
              ? "Colored by total operational area ('000 ha)"
              : "Colored by % share of electricity for agriculture (2020-21)"}
          </p>
        </div>
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex gap-1 bg-slate-100 rounded-lg p-1">
            <button
              onClick={() => setMapLayer("holdings")}
              className={`px-3 py-1 text-xs rounded-md transition ${
                mapLayer === "holdings"
                  ? "bg-white text-slate-800 shadow-sm font-medium"
                  : "text-slate-500"
              }`}
            >
              Holdings
            </button>
            <button
              onClick={() => setMapLayer("electricity")}
              className={`px-3 py-1 text-xs rounded-md transition ${
                mapLayer === "electricity"
                  ? "bg-white text-slate-800 shadow-sm font-medium"
                  : "text-slate-500"
              }`}
            >
              Electricity
            </button>
          </div>
          {mapLayer === "holdings" && (
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500">Census:</span>
              <div className="flex gap-1 bg-slate-100 rounded-lg p-1">
                {["2010-11", "2015-16"].map((y) => (
                  <button
                    key={y}
                    onClick={() => setCensusYear(y)}
                    className={`px-3 py-1 text-xs rounded-md transition ${
                      censusYear === y
                        ? "bg-white text-slate-800 shadow-sm font-medium"
                        : "text-slate-500"
                    }`}
                  >
                    {y}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row gap-4 px-4 pb-4 min-h-0">
        <div className="w-full lg:w-[60%] h-[400px] lg:h-full rounded-xl overflow-hidden border border-slate-200">
          <MapPanel
            layer={mapLayer}
            censusYear={censusYear}
            selectedZone={null}
            onStateClick={setSelectedState}
            onZoneClick={() => {}}
          />
        </div>
        <div className="w-full lg:w-[40%] h-[500px] lg:h-full bg-slate-50 rounded-xl border border-slate-200 overflow-hidden">
          <StatsPanel
            selectedState={selectedState}
            censusYear={censusYear}
            layer={mapLayer}
          />
        </div>
      </div>

      <div className="px-4 pb-4">
        <div className="flex items-center gap-2 text-xs text-slate-500 flex-wrap">
          <span>Legend:</span>
          {mapLayer === "holdings" ? (
            <div className="flex items-center gap-1 flex-wrap">
              {[
                { color: "#e0f5e4", label: "< 500" },
                { color: "#b8e6c1", label: "500–2K" },
                { color: "#8fd19e", label: "2K–5K" },
                { color: "#5cb85c", label: "5K–10K" },
                { color: "#34a04b", label: "10K–15K" },
                { color: "#267d3a", label: "15K–20K" },
                { color: "#1a5c2a", label: "> 20K" },
              ].map((l) => (
                <span key={l.label} className="flex items-center gap-1">
                  <span
                    className="w-3 h-3 rounded inline-block"
                    style={{ background: l.color }}
                  />
                  <span>{l.label}</span>
                </span>
              ))}
              <span className="ml-1 text-slate-400">(&apos;000 ha)</span>
            </div>
          ) : (
            <div className="flex items-center gap-1 flex-wrap">
              {[
                { color: "#fed7aa", label: "< 1%" },
                { color: "#fdba74", label: "1–5%" },
                { color: "#fb923c", label: "5–10%" },
                { color: "#f97316", label: "10–20%" },
                { color: "#ea580c", label: "20–30%" },
                { color: "#c2410c", label: "30–40%" },
                { color: "#7c2d12", label: "> 40%" },
              ].map((l) => (
                <span key={l.label} className="flex items-center gap-1">
                  <span
                    className="w-3 h-3 rounded inline-block"
                    style={{ background: l.color }}
                  />
                  <span>{l.label}</span>
                </span>
              ))}
              <span className="ml-1 text-slate-400">(% agri share)</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
