export const stateNameMap: Record<string, string> = {
  "Orissa": "Odisha",
  "Uttaranchal": "Uttarakhand",
  "Pondicherry": "Puducherry",
  "Andaman and Nicobar": "Andaman & Nicobar Islands",
  "Andaman and Nicobar Islands": "Andaman & Nicobar Islands",
  "NCT of Delhi": "Delhi",
  "Telengana": "Telangana",
  "Dadra and Nagar Haveli": "Dadra & Nagar Haveli and Daman & Diu",
  "Daman and Diu": "Dadra & Nagar Haveli and Daman & Diu",
};

export function normalizeStateName(name: string): string {
  return stateNameMap[name] || name;
}

export function getHoldingsColor(value: number): string {
  if (value > 20000) return "#1a5c2a";
  if (value > 15000) return "#267d3a";
  if (value > 10000) return "#34a04b";
  if (value > 5000) return "#5cb85c";
  if (value > 2000) return "#8fd19e";
  if (value > 500) return "#b8e6c1";
  return "#e0f5e4";
}

export function getElectricityColor(value: number): string {
  if (value > 40) return "#7c2d12";
  if (value > 30) return "#c2410c";
  if (value > 20) return "#ea580c";
  if (value > 10) return "#f97316";
  if (value > 5) return "#fb923c";
  if (value > 1) return "#fdba74";
  return "#fed7aa";
}

export const zoneColors: Record<number, string> = {
  1: "#2563eb",
  2: "#16a34a",
  3: "#dc2626",
  4: "#9333ea",
  5: "#ea580c",
  6: "#0891b2",
  7: "#4f46e5",
  8: "#be185d",
  9: "#65a30d",
  10: "#c026d3",
  11: "#0d9488",
  12: "#e11d48",
  13: "#7c3aed",
  14: "#ca8a04",
  15: "#059669",
};

export function formatNumber(num: number): string {
  if (num >= 10000) return (num / 1000).toFixed(1) + "K";
  if (num >= 1000) return (num / 1000).toFixed(1) + "K";
  return num.toString();
}

export const INDIA_BOUNDS: [[number, number], [number, number]] = [
  [6.5, 68.0],
  [37.5, 97.5],
];

export const INDIA_CENTER: [number, number] = [22.5, 82.0];

export const GEOJSON_URL =
  "https://raw.githubusercontent.com/geohacker/india/master/state/india_telengana.geojson";

export const TILE_URL =
  "https://cartodb-basemaps-{s}.global.ssl.fastly.net/light_all/{z}/{x}/{y}.png";

export const TILE_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>';
