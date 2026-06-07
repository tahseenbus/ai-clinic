"use client";

import dynamic from "next/dynamic";

const MiniClinicMap = dynamic(() => import("@/components/MiniClinicMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-slate-100 animate-pulse flex items-center justify-center">
      <span className="material-symbols-outlined text-slate-300 text-[24px]">map</span>
    </div>
  ),
});

interface MiniMapWrapperProps {
  lat: number | null;
  lng: number | null;
  name: string;
}

export default function MiniMapWrapper({ lat, lng, name }: MiniMapWrapperProps) {
  if (!lat || !lng) {
    return (
      <div className="w-full h-full bg-slate-100 flex flex-col items-center justify-center gap-1">
        <span className="material-symbols-outlined text-slate-300 text-[24px]">location_off</span>
        <span className="text-slate-400 text-[10px]">لا يوجد موقع</span>
      </div>
    );
  }
  return <MiniClinicMap lat={lat} lng={lng} name={name} />;
}
