"use client";

import { useEffect, useState } from "react";
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import type { Place } from "@/lib/types";
import "leaflet/dist/leaflet.css";

export function TravelMap({ places }: { places: Place[] }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  if (!ready) {
    return (
      <div className="flex h-[380px] items-center justify-center rounded-3xl border border-glass-border bg-bg-elevated text-sm text-fg-muted">
        Loading atlas…
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-glass-border">
      <MapContainer
        center={[22.5, 78]}
        zoom={4.5}
        scrollWheelZoom={false}
        className="h-[380px] w-full md:h-[460px]"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        {places.map((place) => (
          <CircleMarker
            key={place.name}
            center={[place.lat, place.lng]}
            radius={8}
            pathOptions={{
              color: "#7ee0ff",
              fillColor: "#7ee0ff",
              fillOpacity: 0.55,
              weight: 1.5,
            }}
          >
            <Popup>
              <strong>{place.name}</strong>
              {place.year ? <div>{place.year}</div> : null}
              {place.note ? <div>{place.note}</div> : null}
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  );
}
