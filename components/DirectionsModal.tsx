"use client";

import dynamic from "next/dynamic";

const DirectionsMapInner = dynamic(() => import("@/components/DirectionsMapInner"), {
  ssr: false,
  loading: () => (
    <div className="h-[380px] bg-slate-100 animate-pulse rounded-xl flex items-center justify-center">
      <p className="text-slate-400 text-sm">جاري تحميل الخريطة...</p>
    </div>
  ),
});

export interface DirectionsClinic {
  name: string;
  lat: number;
  lng: number;
  location: string;
  specialty: string;
}

interface DirectionsModalProps {
  clinic: DirectionsClinic;
  onClose: () => void;
}

export default function DirectionsModal({ clinic, onClose }: DirectionsModalProps) {
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      dir="rtl"
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-l from-secondary to-secondary/80 p-5 flex items-start justify-between gap-4 flex-shrink-0">
          <div>
            <h2 className="text-on-secondary font-bold text-lg leading-tight flex items-center gap-2">
              <span className="material-symbols-outlined text-[20px]">directions</span>
              الاتجاهات إلى العيادة
            </h2>
            <p className="text-on-secondary/80 text-sm mt-0.5">
              {clinic.name} • {clinic.specialty} • {clinic.location}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-on-secondary/70 hover:text-on-secondary transition-colors p-1 rounded-full hover:bg-white/10 flex-shrink-0"
          >
            <span className="material-symbols-outlined text-[22px]">close</span>
          </button>
        </div>

        {/* Map */}
        <div className="p-5 overflow-y-auto">
          <DirectionsMapInner
            clinicLat={clinic.lat}
            clinicLng={clinic.lng}
            clinicName={clinic.name}
          />

          <p className="text-center text-[11px] text-on-surface-variant mt-3">
            نقطة البداية ثابتة على جامعة بغداد – الجادرية. الخريطة مقدمة من OpenStreetMap و OSRM.
          </p>
        </div>
      </div>
    </div>
  );
}
