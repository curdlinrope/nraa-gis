"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import { MapContainer, TileLayer, GeoJSON, useMap } from "react-leaflet";
import type { Layer, LeafletMouseEvent } from "leaflet";
import {
  normalizeStateName,
  getHoldingsColor,
  getElectricityColor,
  zoneColors,
  INDIA_BOUNDS,
  INDIA_CENTER,
  GEOJSON_URL,
  TILE_URL,
  TILE_ATTRIBUTION,
} from "@/lib/mapUtils";
import {
  getHoldingsByYear,
  electricityAgri,
  agroZones,
  type StateHolding,
} from "@/lib/dataUtils";

interface MapPanelProps {
  layer: "holdings" | "electricity" | "agrozones";
  censusYear: string;
  selectedZone: number | null;
  onStateClick: (stateName: string) => void;
  onZoneClick: (zoneNo: number | null) => void;
}

function FitBounds() {
  const map = useMap();
  useEffect(() => {
    map.fitBounds(INDIA_BOUNDS);
  }, [map]);
  return null;
}

export default function MapPanel({
  layer,
  censusYear,
  selectedZone,
  onStateClick,
  onZoneClick,
}: MapPanelProps) {
  const [geoData, setGeoData] = useState<GeoJSON.FeatureCollection | null>(null);
  const [geoKey, setGeoKey] = useState(0);

  useEffect(() => {
    fetch(GEOJSON_URL)
      .then((res) => res.json())
      .then((data) => setGeoData(data))
      .catch(() => {});
  }, []);

  useEffect(() => {
    setGeoKey((k) => k + 1);
  }, [layer, censusYear, selectedZone]);

  const holdingsMap = useMemo(() => {
    const holdings = getHoldingsByYear(censusYear);
    const map = new Map<string, StateHolding>();
    holdings.forEach((h) => map.set(h.state, h));
    return map;
  }, [censusYear]);

  const electricityMap = useMemo(() => {
    const map = new Map<string, number>();
    electricityAgri.forEach((e) => map.set(e.state, e.agri_share_pct_2021));
    return map;
  }, []);

  const stateZoneMap = useMemo(() => {
    const map = new Map<string, number[]>();
    agroZones.forEach((z) => {
      z.states.forEach((s) => {
        const existing = map.get(s) || [];
        existing.push(z.zone_no);
        map.set(s, existing);
      });
    });
    return map;
  }, []);

  const zoneStates = useMemo(() => {
    if (selectedZone === null) return new Set<string>();
    const zone = agroZones.find((z) => z.zone_no === selectedZone);
    return new Set(zone?.states || []);
  }, [selectedZone]);

  const getStyle = useCallback(
    (feature?: GeoJSON.Feature) => {
      if (!feature?.properties) {
        return { fillColor: "#e2e8f0", weight: 1, color: "#94a3b8", fillOpacity: 0.3 };
      }

      const rawName = feature.properties.NAME_1 || feature.properties.name || "";
      const name = normalizeStateName(rawName);

      let fillColor = "#e2e8f0";
      let fillOpacity = 0.6;

      if (layer === "holdings") {
        const h = holdingsMap.get(name);
        fillColor = h ? getHoldingsColor(h.total_area) : "#e2e8f0";
        fillOpacity = h ? 0.7 : 0.2;
      } else if (layer === "electricity") {
        const pct = electricityMap.get(name);
        fillColor = pct !== undefined ? getElectricityColor(pct) : "#e2e8f0";
        fillOpacity = pct !== undefined ? 0.7 : 0.2;
      } else if (layer === "agrozones") {
        const zones = stateZoneMap.get(name) || [];
        if (selectedZone !== null) {
          if (zoneStates.has(name)) {
            fillColor = zoneColors[selectedZone] || "#6366f1";
            fillOpacity = 0.7;
          } else {
            fillColor = "#e2e8f0";
            fillOpacity = 0.15;
          }
        } else if (zones.length > 0) {
          fillColor = zoneColors[zones[0]] || "#6366f1";
          fillOpacity = 0.5;
        }
      }

      return {
        fillColor,
        weight: 1,
        color: "#64748b",
        fillOpacity,
      };
    },
    [layer, holdingsMap, electricityMap, stateZoneMap, selectedZone, zoneStates]
  );

  const onEachFeature = useCallback(
    (feature: GeoJSON.Feature, featureLayer: Layer) => {
      const rawName =
        feature.properties?.NAME_1 || feature.properties?.name || "Unknown";
      const name = normalizeStateName(rawName);

      let tooltipContent = `<strong>${name}</strong>`;

      if (layer === "holdings") {
        const h = holdingsMap.get(name);
        if (h) {
          tooltipContent += `<br/>Total Area: ${h.total_area.toLocaleString()} ('000 ha)`;
          tooltipContent += `<br/>Total Holdings: ${h.total_no.toLocaleString()} ('000)`;
        }
      } else if (layer === "electricity") {
        const pct = electricityMap.get(name);
        if (pct !== undefined) {
          tooltipContent += `<br/>Agri Electricity Share: ${pct}%`;
        }
      } else if (layer === "agrozones") {
        const zones = stateZoneMap.get(name) || [];
        if (zones.length > 0) {
          const zoneNames = zones.map(
            (z) => agroZones.find((az) => az.zone_no === z)?.zone_name
          );
          tooltipContent += `<br/>Zone: ${zoneNames.join(", ")}`;
        }
      }

      featureLayer.bindTooltip(tooltipContent, {
        sticky: true,
        direction: "auto",
      });

      featureLayer.on({
        mouseover: (e: LeafletMouseEvent) => {
          const target = e.target;
          target.setStyle({
            weight: 2,
            color: "#1a5c2a",
            fillOpacity: 0.85,
          });
          target.bringToFront();
        },
        mouseout: (e: LeafletMouseEvent) => {
          const target = e.target;
          target.setStyle(getStyle(feature));
        },
        click: () => {
          if (layer === "agrozones") {
            const zones = stateZoneMap.get(name) || [];
            if (zones.length > 0) {
              onZoneClick(
                selectedZone === zones[0] ? null : zones[0]
              );
            }
          }
          onStateClick(name);
        },
      });
    },
    [
      layer,
      holdingsMap,
      electricityMap,
      stateZoneMap,
      selectedZone,
      getStyle,
      onStateClick,
      onZoneClick,
    ]
  );

  if (!geoData) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-slate-50 rounded-xl">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-sm text-slate-500">Loading India map...</p>
        </div>
      </div>
    );
  }

  return (
    <MapContainer
      center={INDIA_CENTER}
      zoom={5}
      maxBounds={INDIA_BOUNDS}
      maxBoundsViscosity={1.0}
      minZoom={4}
      maxZoom={8}
      className="w-full h-full rounded-xl"
      zoomControl={true}
      scrollWheelZoom={true}
    >
      <TileLayer url={TILE_URL} attribution={TILE_ATTRIBUTION} />
      <FitBounds />
      <GeoJSON
        key={geoKey}
        data={geoData}
        style={getStyle}
        onEachFeature={onEachFeature}
      />
    </MapContainer>
  );
}
