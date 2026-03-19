"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import OverviewTab from "@/components/tabs/OverviewTab";
import LandUseTab from "@/components/tabs/LandUseTab";
import StateHoldingsTab from "@/components/tabs/StateHoldingsTab";
import RainfallTab from "@/components/tabs/RainfallTab";
import AgroZonesTab from "@/components/tabs/AgroZonesTab";

export default function Home() {
  const [activeTab, setActiveTab] = useState("overview");

  const renderTab = () => {
    switch (activeTab) {
      case "overview":
        return <OverviewTab />;
      case "landuse":
        return <LandUseTab />;
      case "holdings":
        return <StateHoldingsTab />;
      case "rainfall":
        return <RainfallTab />;
      case "agrozones":
        return <AgroZonesTab />;
      default:
        return <OverviewTab />;
    }
  };

  return (
    <div className="h-screen flex flex-col">
      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="flex-1 min-h-0 overflow-auto">{renderTab()}</main>
    </div>
  );
}
