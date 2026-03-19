"use client";

interface NavbarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "landuse", label: "Land Use" },
  { id: "holdings", label: "Holdings" },
  { id: "rainfall", label: "Rainfall" },
  { id: "agrozones", label: "Agro-Zones" },
];

export default function Navbar({ activeTab, onTabChange }: NavbarProps) {
  return (
    <header className="bg-[#1a5c2a] text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-[1920px] mx-auto">
        <div className="flex items-center justify-between px-4 md:px-6 h-14">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
            <div className="min-w-0">
              <h1 className="text-sm md:text-base font-semibold truncate leading-tight">
                Agricultural Data Analytics
              </h1>
              <p className="text-[10px] md:text-xs text-white/70 truncate leading-tight">
                NRAA &middot; Government of India
              </p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`px-3 py-1.5 text-sm rounded-md transition-all ${
                  activeTab === tab.id
                    ? "bg-white/20 text-white font-medium"
                    : "text-white/70 hover:text-white hover:bg-white/10"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      <nav className="md:hidden flex overflow-x-auto border-t border-white/10">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex-shrink-0 px-4 py-2.5 text-xs font-medium transition-all ${
              activeTab === tab.id
                ? "text-white border-b-2 border-white bg-white/10"
                : "text-white/60 hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </nav>
    </header>
  );
}
