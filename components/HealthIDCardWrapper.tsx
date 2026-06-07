"use client";

import dynamic from "next/dynamic";

// HealthIDCard uses localStorage/window — must never run on the server
const HealthIDCard = dynamic(() => import("@/components/HealthIDCard"), {
  ssr: false,
  loading: () => (
    <div className="bg-surface-container-low/40 border border-outline-variant/20 rounded-2xl p-8 animate-pulse">
      <div className="h-6 w-48 bg-slate-200 rounded-full mb-4" />
      <div className="h-4 w-64 bg-slate-100 rounded-full" />
    </div>
  ),
});

export default function HealthIDCardWrapper() {
  return <HealthIDCard />;
}
