"use client";

import { getLatestNetSownArea, getLatestForestCover, droughtYears } from "@/lib/dataUtils";

const cards = [
  {
    label: "Total Reporting Area",
    value: "306.54",
    unit: "million ha",
    icon: "M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z",
    color: "bg-emerald-50 text-emerald-700",
    iconBg: "bg-emerald-100",
  },
  {
    label: "Net Sown Area",
    value: null,
    unit: "million ha",
    icon: "M12 6v6l4 2",
    color: "bg-blue-50 text-blue-700",
    iconBg: "bg-blue-100",
    dynamic: "netSown",
  },
  {
    label: "Forest Cover",
    value: null,
    unit: "million ha",
    icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0",
    color: "bg-green-50 text-green-700",
    iconBg: "bg-green-100",
    dynamic: "forest",
  },
  {
    label: "Rainfed Area",
    value: "86",
    unit: "million ha",
    icon: "M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z",
    color: "bg-amber-50 text-amber-700",
    iconBg: "bg-amber-100",
  },
  {
    label: "Drought Years Recorded",
    value: null,
    unit: "events",
    icon: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z",
    color: "bg-red-50 text-red-700",
    iconBg: "bg-red-100",
    dynamic: "drought",
  },
];

export default function SummaryCards() {
  const netSown = getLatestNetSownArea();
  const forest = getLatestForestCover();
  const droughtCount = droughtYears.length;

  function getValue(card: (typeof cards)[0]): string {
    if (card.dynamic === "netSown") return netSown.toFixed(2);
    if (card.dynamic === "forest") return forest.toFixed(2);
    if (card.dynamic === "drought") return droughtCount.toString();
    return card.value || "0";
  }

  return (
    <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
      {cards.map((card) => (
        <div
          key={card.label}
          className={`${card.color} rounded-xl p-3 md:p-4 border border-current/5`}
        >
          <div className="flex items-start gap-3">
            <div className={`${card.iconBg} p-2 rounded-lg flex-shrink-0`}>
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d={card.icon} />
              </svg>
            </div>
            <div className="min-w-0">
              <p className="text-xs opacity-70 truncate">{card.label}</p>
              <p className="text-lg md:text-xl font-bold leading-tight">
                {getValue(card)}
              </p>
              <p className="text-[10px] opacity-60">{card.unit}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
