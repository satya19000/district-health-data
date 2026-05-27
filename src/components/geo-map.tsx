import { useEffect, useState } from "react";
import { mandalGeo } from "@/lib/sample-data";

type Layer = "risk" | "anc" | "imm";

function color(v: number, layer: Layer) {
  const bad = layer === "risk" ? v > 60 : v < 70;
  const mid = layer === "risk" ? v > 35 : v < 85;
  return bad ? "#ef4444" : mid ? "#f59e0b" : "#10b981";
}

type RL = typeof import("react-leaflet");

export function GeoMap({ layer }: { layer: Layer }) {
  const [RL, setRL] = useState<RL | null>(null);

  useEffect(() => {
    let mounted = true;
    Promise.all([
      import("react-leaflet"),
      import("leaflet/dist/leaflet.css"),
    ]).then(([rl]) => { if (mounted) setRL(rl); });
    return () => { mounted = false; };
  }, []);

  if (!RL) {
    return <div className="grid h-[520px] place-items-center text-sm text-muted-foreground">Loading map…</div>;
  }

  const { MapContainer, TileLayer, CircleMarker, Tooltip } = RL;

  return (
    <MapContainer center={[17.2, 78.4]} zoom={10} style={{ height: 520, width: "100%" }} scrollWheelZoom>
      <TileLayer
        attribution='&copy; OpenStreetMap'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {mandalGeo.map(m => {
        const v = m[layer];
        const radius = layer === "risk" ? 8 + v / 4 : 8 + (100 - v) / 4;
        return (
          <CircleMarker
            key={m.mandal}
            center={[m.lat, m.lng]}
            radius={radius}
            pathOptions={{ color: color(v, layer), fillColor: color(v, layer), fillOpacity: 0.55, weight: 2 }}
          >
            <Tooltip>
              <div className="text-xs">
                <div className="font-semibold">{m.mandal}</div>
                <div>Risk: {m.risk} · ANC: {m.anc}% · Imm: {m.imm}%</div>
              </div>
            </Tooltip>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
}
