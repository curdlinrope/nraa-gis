import landUseData from "@/data/land_use.json";
import agroZonesData from "@/data/agro_zones.json";
import stateHoldingsData from "@/data/state_holdings.json";
import rainfallData from "@/data/rainfall.json";
import droughtYearsData from "@/data/drought_years.json";
import electricityAgriData from "@/data/electricity_agri.json";

export interface LandUseEntry {
  classification: string;
  year: string;
  value_million_ha: number;
}

export interface AgroZone {
  zone_no: number;
  zone_name: string;
  states: string[];
}

export interface StateHolding {
  state: string;
  census_year: string;
  marginal_no: number;
  marginal_area: number;
  small_no: number;
  small_area: number;
  semi_med_no: number;
  semi_med_area: number;
  medium_no: number;
  medium_area: number;
  large_no: number;
  large_area: number;
  total_no: number;
  total_area: number;
}

export interface RainfallEntry {
  year: string;
  monsoon_actual: number;
  monsoon_normal: number;
  monsoon_dep_pct: number;
  post_monsoon_actual: number;
  winter_actual: number;
  pre_monsoon_actual: number;
  overall_actual: number;
}

export interface DroughtYear {
  year: number;
  area_affected_msqkm: number | null;
  pct_country_affected: number | null;
  category: string;
}

export interface ElectricityEntry {
  state: string;
  agri_gwh_2021: number;
  total_gwh_2021: number;
  agri_share_pct_2021: number;
  agri_gwh_2022: number;
  total_gwh_2022: number;
  agri_share_pct_2022: number;
}

export const landUse: LandUseEntry[] = landUseData;
export const agroZones: AgroZone[] = agroZonesData;
export const stateHoldings: StateHolding[] = stateHoldingsData;
export const rainfall: RainfallEntry[] = rainfallData;
export const droughtYears: DroughtYear[] = droughtYearsData;
export const electricityAgri: ElectricityEntry[] = electricityAgriData;

export function getLandUseByClassification(classification: string): LandUseEntry[] {
  return landUse.filter((d) => d.classification === classification);
}

export function getHoldingsByYear(year: string): StateHolding[] {
  return stateHoldings.filter((d) => d.census_year === year);
}

export function getHoldingsByState(state: string): StateHolding[] {
  return stateHoldings.filter((d) => d.state === state);
}

export function getElectricityByState(state: string): ElectricityEntry | undefined {
  return electricityAgri.find((d) => d.state === state);
}

export function getZoneForState(state: string): AgroZone[] {
  return agroZones.filter((z) => z.states.includes(state));
}

export function getStatesInZone(zoneNo: number): string[] {
  const zone = agroZones.find((z) => z.zone_no === zoneNo);
  return zone ? zone.states : [];
}

export function getLatestNetSownArea(): number {
  const entries = getLandUseByClassification("Net area sown");
  return entries[entries.length - 1]?.value_million_ha ?? 0;
}

export function getLatestForestCover(): number {
  const entries = getLandUseByClassification("Forests");
  return entries[entries.length - 1]?.value_million_ha ?? 0;
}
