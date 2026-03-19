"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import SummaryCards from "@/components/SummaryCards";
import StatsPanel from "@/components/StatsPanel";

const MapPanel = dynamic(() => import("@/components/MapPanel"), { ssr: false });

export default function OverviewTab() {
  const [selectedState, setSelectedState] = useState<string | null>(null);

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 pb-3">
        <SummaryCards />
      </div>

      <div className="flex-1 flex flex-col lg:flex-row gap-4 px-4 pb-4 min-h-0">
        <div className="w-full lg:w-[60%] h-[400px] lg:h-full rounded-xl overflow-hidden border border-slate-200">
          <MapPanel
            layer="holdings"
            censusYear="2015-16"
            selectedZone={null}
            onStateClick={setSelectedState}
            onZoneClick={() => {}}
          />
        </div>
        <div className="w-full lg:w-[40%] h-[500px] lg:h-full bg-slate-50 rounded-xl border border-slate-200 overflow-hidden">
          <StatsPanel
            selectedState={selectedState}
            censusYear="2015-16"
            layer="holdings"
          />
        </div>
      </div>
    </div>
  );
}
