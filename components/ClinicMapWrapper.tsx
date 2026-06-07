"use client";

import dynamic from "next/dynamic";
import type { MapClinic, MapHospital } from "@/components/ClinicMap";

const ClinicMap = dynamic(() => import("@/components/ClinicMap"), {
  ssr: false,
  loading: () => (
    <div className="h-[600px] w-full bg-slate-100 animate-pulse rounded-xl flex items-center justify-center border border-slate-200">
      <span className="text-slate-400 font-label-md">جاري تحميل الخريطة...</span>
    </div>
  ),
});

interface Props {
  clinics: MapClinic[];
  hospitals?: MapHospital[];
}

export default function ClinicMapWrapper({ clinics, hospitals = [] }: Props) {
  return <ClinicMap clinics={clinics} hospitals={hospitals} />;
}
