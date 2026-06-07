"use client";

import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Polyline, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

const DefaultIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const StartIcon = L.icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-blue.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const EndIcon = L.icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

// Fixed start: University of Baghdad, Al-Jadriya
const START_LAT = 33.2721;
const START_LNG = 44.3850;

interface Props {
  clinicLat: number;
  clinicLng: number;
  clinicName: string;
}

export default function DirectionsMapInner({ clinicLat, clinicLng, clinicName }: Props) {
  const [route, setRoute] = useState<[number, number][]>([]);
  const [distance, setDistance] = useState<string>("");
  const [duration, setDuration] = useState<string>("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const url = `https://router.project-osrm.org/route/v1/driving/${START_LNG},${START_LAT};${clinicLng},${clinicLat}?overview=full&geometries=geojson`;
    fetch(url)
      .then((r) => r.json())
      .then((data) => {
        if (data.routes?.[0]) {
          const coords: [number, number][] = data.routes[0].geometry.coordinates.map(
            ([lng, lat]: [number, number]) => [lat, lng]
          );
          setRoute(coords);
          const d = (data.routes[0].distance / 1000).toFixed(1);
          const t = Math.round(data.routes[0].duration / 60);
          setDistance(`${d} كم`);
          setDuration(`${t} دقيقة`);
        }
      })
      .catch(() => {
        // Fallback: straight line
        setRoute([
          [START_LAT, START_LNG],
          [clinicLat, clinicLng],
        ]);
      })
      .finally(() => setLoading(false));
  }, [clinicLat, clinicLng]);

  const boundsCenter: [number, number] = [
    (START_LAT + clinicLat) / 2,
    (START_LNG + clinicLng) / 2,
  ];

  return (
    <div className="flex flex-col gap-3">
      {/* Stats bar */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-primary/5 border border-primary/20 rounded-xl p-3 text-center">
          <span className="material-symbols-outlined text-primary text-[20px]">location_on</span>
          <p className="text-[10px] text-on-surface-variant mt-0.5">نقطة البداية</p>
          <p className="text-xs font-bold text-on-surface leading-tight mt-0.5">جامعة بغداد<br />الجادرية</p>
        </div>
        <div className="bg-surface-container-low border border-slate-200 rounded-xl p-3 text-center">
          <span className="material-symbols-outlined text-secondary text-[20px]">route</span>
          <p className="text-[10px] text-on-surface-variant mt-0.5">المسافة</p>
          <p className="text-sm font-bold text-on-surface mt-0.5">
            {loading ? "..." : distance || "—"}
          </p>
        </div>
        <div className="bg-surface-container-low border border-slate-200 rounded-xl p-3 text-center">
          <span className="material-symbols-outlined text-tertiary text-[20px]">schedule</span>
          <p className="text-[10px] text-on-surface-variant mt-0.5">الوقت المتوقع</p>
          <p className="text-sm font-bold text-on-surface mt-0.5">
            {loading ? "..." : duration || "—"}
          </p>
        </div>
      </div>

      {/* Map */}
      <div className="h-[380px] rounded-xl overflow-hidden border border-slate-200 relative z-0">
        {loading && (
          <div className="absolute inset-0 bg-slate-100 animate-pulse flex items-center justify-center z-10">
            <p className="text-slate-400 text-sm">جاري حساب المسار...</p>
          </div>
        )}
        <MapContainer center={boundsCenter} zoom={12} className="h-full w-full z-0">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {/* Start marker */}
          <Marker position={[START_LAT, START_LNG]} icon={StartIcon}>
            <Popup>
              <div dir="rtl" className="text-right">
                <p className="font-bold text-sm m-0">🔵 نقطة البداية</p>
                <p className="text-xs m-0 mt-1">جامعة بغداد – الجادرية</p>
              </div>
            </Popup>
          </Marker>
          {/* Clinic marker */}
          <Marker position={[clinicLat, clinicLng]} icon={EndIcon}>
            <Popup>
              <div dir="rtl" className="text-right">
                <p className="font-bold text-sm m-0">🔴 الوجهة</p>
                <p className="text-xs m-0 mt-1">{clinicName}</p>
              </div>
            </Popup>
          </Marker>
          {/* Route polyline */}
          {route.length > 0 && (
            <Polyline
              positions={route}
              pathOptions={{ color: "#4a7cf7", weight: 5, opacity: 0.85 }}
            />
          )}
        </MapContainer>
      </div>
    </div>
  );
}
