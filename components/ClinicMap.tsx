"use client";

import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import Link from "next/link";

// Custom SVG-based marker icons
const createPinIcon = (color: string) =>
  L.divIcon({
    html: `<div style="position:relative;width:28px;height:36px;">
      <svg viewBox="0 0 28 36" xmlns="http://www.w3.org/2000/svg">
        <path d="M14 0C6.268 0 0 6.268 0 14c0 10.5 14 22 14 22s14-11.5 14-22C28 6.268 21.732 0 14 0z"
              fill="${color}" stroke="white" stroke-width="2"/>
        <circle cx="14" cy="13" r="5" fill="white" opacity="0.9"/>
      </svg>
    </div>`,
    iconSize: [28, 36],
    iconAnchor: [14, 36],
    popupAnchor: [0, -36],
    className: "",
  });

const ClinicIcon = createPinIcon("#0891B2");    // Teal for clinics
const HospitalIcon = createPinIcon("#DC2626");  // Red for hospitals

export interface MapClinic {
  id: string;
  name: string;
  specialty: string;
  lat: number | null;
  lng: number | null;
}

export interface MapHospital {
  id: string;
  name: string;
  category: string | null;
  average_rating: number | null;
  phone_number: string | null;
  lat: number;
  lng: number;
}

interface ClinicMapProps {
  clinics: MapClinic[];
  hospitals?: MapHospital[];
}

export default function ClinicMap({ clinics, hospitals = [] }: ClinicMapProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="h-[600px] w-full bg-slate-100 animate-pulse rounded-xl" />;

  const centerLat = 33.3152;
  const centerLng = 44.3661;

  return (
    <div className="space-y-3">
      {/* Legend */}
      <div className="flex items-center gap-6 justify-end px-2" dir="rtl">
        <div className="flex items-center gap-2">
          <span className="inline-block w-3 h-3 rounded-full bg-[#0891B2] border border-white shadow-sm" />
          <span className="text-xs text-on-surface-variant font-medium">عيادات</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-block w-3 h-3 rounded-full bg-[#DC2626] border border-white shadow-sm" />
          <span className="text-xs text-on-surface-variant font-medium">مستشفيات</span>
        </div>
      </div>

      <div className="h-[600px] w-full rounded-xl overflow-hidden border border-slate-200 shadow-sm relative z-0">
        <MapContainer center={[centerLat, centerLng]} zoom={12} className="h-full w-full z-0">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* Clinic Markers (Teal) */}
          {clinics.map((clinic) => {
            if (!clinic.lat || !clinic.lng) return null;
            return (
              <Marker key={`clinic-${clinic.id}`} position={[clinic.lat, clinic.lng]} icon={ClinicIcon}>
                <Popup>
                  <div className="p-1 space-y-1 text-right" dir="rtl">
                    <h3 className="font-bold text-sm text-[#0891B2] m-0">{clinic.name}</h3>
                    <p className="text-xs text-slate-600 m-0">{clinic.specialty}</p>
                    <span className="inline-block text-[10px] bg-teal-50 text-teal-700 px-2 py-0.5 rounded-full font-medium">عيادة</span>
                    <Link href={`/`} className="mt-2 text-xs bg-[#0891B2] text-white px-3 py-1.5 rounded inline-block text-center w-full hover:bg-[#0891B2]/90 transition-colors no-underline">
                      احجز موعداً
                    </Link>
                  </div>
                </Popup>
              </Marker>
            );
          })}

          {/* Hospital Markers (Red) */}
          {hospitals.map((hospital) => {
            if (!hospital.lat || !hospital.lng) return null;
            return (
              <Marker key={`hospital-${hospital.id}`} position={[hospital.lat, hospital.lng]} icon={HospitalIcon}>
                <Popup>
                  <div className="p-1 space-y-1.5 text-right min-w-[180px]" dir="rtl">
                    <h3 className="font-bold text-sm text-[#DC2626] m-0">{hospital.name}</h3>
                    {hospital.category && (
                      <p className="text-xs text-slate-600 m-0">{hospital.category}</p>
                    )}
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="inline-block text-[10px] bg-red-50 text-red-700 px-2 py-0.5 rounded-full font-medium">مستشفى</span>
                      {hospital.average_rating && (
                        <span className="text-[10px] text-amber-600 font-medium">⭐ {hospital.average_rating}</span>
                      )}
                    </div>
                    {hospital.phone_number && (
                      <a
                        href={`tel:${hospital.phone_number.replace(/\s/g, '')}`}
                        className="mt-1 text-xs bg-[#DC2626] text-white px-3 py-1.5 rounded inline-block text-center w-full hover:bg-[#DC2626]/90 transition-colors no-underline"
                      >
                        📞 {hospital.phone_number}
                      </a>
                    )}
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>
      </div>
    </div>
  );
}
