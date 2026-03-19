"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { agroZones } from "@/lib/dataUtils";
import { zoneColors } from "@/lib/mapUtils";

const MapPanel = dynamic(() => import("@/components/MapPanel"), { ssr: false });

export default function AgroZonesTab() {
  const [selectedZone, setSelectedZone] = useState<number | null>(null);
  const [selectedState, setSelectedState] = useState<string | null>(null);

  return (
    <div className="h-full flex flex-col">
      <div className="px-4 pt-4 pb-2">
        <h2 className="text-lg font-semibold text-slate-800">
          Agro-Climatic Zones of India
        </h2>
        <p className="text-sm text-slate-500">
          15 zones as defined by Planning Commission &middot; Click to highlight
        </p>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row gap-4 px-4 pb-4 min-h-0">
        <div className="w-full lg:w-[60%] h-[400px] lg:h-full rounded-xl overflow-hidden border border-slate-200">
          <MapPanel
            layer="agrozones"
            censusYear="2015-16"
            selectedZone={selectedZone}
            onStateClick={setSelectedState}
            onZoneClick={setSelectedZone}
          />
        </div>

        <div className="w-full lg:w-[40%] h-[500px] lg:h-full overflow-y-auto scrollbar-thin space-y-2">
          {selectedState && (
            <div className="bg-white rounded-xl border border-slate-200 p-3 mb-2">
              <p className="text-sm font-medium text-slate-700">
                Selected: <strong>{selectedState}</strong>
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Zones:{" "}
                {agroZones
                  .filter((z) => z.states.includes(selectedState))
                  .map((z) => z.zone_name)
                  .join(", ") || "N/A"}
              </p>
            </div>
          )}

          {agroZones.map((zone) => {
            const isSelected = selectedZone === zone.zone_no;
            return (
              <button
                key={zone.zone_no}
                onClick={() =>
                  setSelectedZone(isSelected ? null : zone.zone_no)
                }
                className={`w-full text-left rounded-xl border p-3 transition-all ${
                  isSelected
                    ? "border-slate-400 bg-white shadow-md ring-2 ring-offset-1"
                    : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm"
                }`}
                style={
                  isSelected
                    ? { boxShadow: `0 0 0 2px ${zoneColors[zone.zone_no]}` }
                    : undefined
                }
              >
                <div className="flex items-start gap-3">
                  <span
                    className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white flex-shrink-0 mt-0.5"
                    style={{ background: zoneColors[zone.zone_no] }}
                  >
                    {zone.zone_no}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-800 leading-tight">
                      {zone.zone_name}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      {zone.states.join(", ")}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
