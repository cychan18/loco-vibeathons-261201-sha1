"use client"

import { useEffect, useRef } from "react"
import { MapContainer, Marker, TileLayer, Tooltip } from "react-leaflet"
import L from "leaflet"
import type { Spot } from "@/lib/model"
import { brandLabel, statusLabel } from "@/lib/model"
import "leaflet/dist/leaflet.css"

function iconFor(brand: Spot["brand"]) {
  const background =
    brand === "shared"
      ? "linear-gradient(90deg,#44B0E2 50%,#7359A6 50%)"
      : brand === "harbourgo"
        ? "#7359A6"
        : "#44B0E2"
  return L.divIcon({
    className: "",
    html: `<span style="display:block;width:16px;height:16px;border-radius:999px;background:${background};border:2px solid white;box-shadow:0 1px 2px rgba(20,20,20,.25)"></span>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8],
  })
}

export default function SpotMap({
  spots,
  onSelect,
}: {
  spots: Spot[]
  onSelect: (id: string) => void
}) {
  const mapRef = useRef<L.Map | null>(null)
  useEffect(() => {
    const map = mapRef.current
    if (!map) return
    map.getContainer().setAttribute("aria-label", "泊位地圖")
    const observer = new ResizeObserver(() => map.invalidateSize())
    observer.observe(map.getContainer())
    return () => observer.disconnect()
  }, [])
  return (
    <MapContainer
      ref={mapRef}
      center={[22.33, 114.17]}
      zoom={11}
      className="z-0 h-full w-full"
      scrollWheelZoom
    >
      <TileLayer
        attribution='© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {spots.map((spot) => (
        <Marker
          key={spot.id}
          position={[spot.latitude, spot.longitude]}
          icon={iconFor(spot.brand)}
          eventHandlers={{ click: () => onSelect(spot.id) }}
        >
          <Tooltip direction="top" offset={[0, -8]}>
            {spot.name} · {brandLabel(spot.brand)} · {statusLabel(spot.status)}
          </Tooltip>
        </Marker>
      ))}
    </MapContainer>
  )
}
