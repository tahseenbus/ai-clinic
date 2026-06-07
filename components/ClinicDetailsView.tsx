"use client";

import { useState } from "react";
import Link from "next/link";
import MiniMapWrapper from "@/components/MiniMapWrapper";
import HeroChat from "@/components/HeroChat";
import BookingModal from "@/components/BookingModal";

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  availability_schedule: string;
}

interface Clinic {
  id: string;
  name: string;
  specialty: string;
  location: string;
  working_hours: string;
  pricing_info: string;
  lat: number | null;
  lng: number | null;
  doctors: Doctor[];
}

export default function ClinicDetailsView({ clinic }: { clinic: Clinic }) {
  const [showBooking, setShowBooking] = useState(false);

  const clinicContext = `${clinic.name} (${clinic.specialty})، تقع في ${clinic.location}، أوقات العمل: ${clinic.working_hours}، الأسعار: ${clinic.pricing_info}، الأطباء المتاحون: ${clinic.doctors.map(d => `${d.name} (${d.specialty})`).join(", ")}`;

  return (
    <div className="space-y-lg animate-fade-in" dir="rtl" id="clinic-details-view">
      {/* Back to Home and Breadcrumbs */}
      <div className="flex items-center gap-2 text-on-surface-variant" id="clinic-breadcrumbs">
        <Link href="/" className="hover:text-primary transition-colors flex items-center gap-1 text-sm">
          <span className="material-symbols-outlined text-[18px]">home</span>
          الرئيسية
        </Link>
        <span className="text-xs">/</span>
        <span className="text-sm font-semibold text-primary">{clinic.name}</span>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
        {/* Left Side: Clinic details & doctors (8 cols on lg) */}
        <div className="lg:col-span-8 space-y-lg">
          {/* Main Card */}
          <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-2xl p-6 md:p-8 shadow-sm space-y-md">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div className="space-y-1">
                <span className="inline-block text-xs bg-primary/10 text-primary px-2.5 py-0.5 rounded-full font-medium">
                  {clinic.specialty}
                </span>
                <h1 className="text-[26px] md:text-headline-lg font-bold text-on-surface mt-1">{clinic.name}</h1>
              </div>
              <button
                id="btn-clinic-book"
                onClick={() => setShowBooking(true)}
                className="bg-primary hover:bg-primary/95 text-on-primary font-medium px-6 py-3 rounded-xl transition-all shadow-sm flex items-center gap-2 active:scale-95 text-sm"
              >
                <span className="material-symbols-outlined">calendar_add_on</span>
                احجز موعداً الآن
              </button>
            </div>

            {/* Meta details list */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-outline-variant/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary flex-shrink-0">
                  <span className="material-symbols-outlined">schedule</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-on-surface-variant">أوقات العمل</span>
                  <span className="text-sm font-bold text-on-surface">{clinic.working_hours}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-secondary flex-shrink-0">
                  <span className="material-symbols-outlined">payments</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-on-surface-variant">معلومات الأسعار</span>
                  <span className="text-sm font-bold text-on-surface">{clinic.pricing_info || "غير محدد"}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-tertiary flex-shrink-0">
                  <span className="material-symbols-outlined">distance</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-on-surface-variant">الموقع</span>
                  <span className="text-sm font-bold text-on-surface text-ellipsis overflow-hidden whitespace-nowrap max-w-[150px]" title={clinic.location}>{clinic.location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Doctors Section */}
          <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-2xl p-6 shadow-sm space-y-md">
            <h2 className="text-headline-md font-bold text-primary flex items-center gap-2">
              <span className="material-symbols-outlined">group</span>
              الكادر الطبي والأطباء
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {clinic.doctors.length === 0 ? (
                <p className="text-on-surface-variant text-sm col-span-2 text-center py-6">
                  لا يوجد أطباء مضافون لهذه العيادة حالياً.
                </p>
              ) : (
                clinic.doctors.map((doctor) => (
                  <div key={doctor.id} className="border border-outline-variant/20 rounded-xl p-4 flex gap-3 hover:border-primary/20 transition-all bg-surface-container-low/30">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold flex-shrink-0">
                      {doctor.name.slice(0, 2)}
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-bold text-sm text-on-surface">{doctor.name}</h4>
                      <p className="text-xs text-on-surface-variant font-medium">{doctor.specialty}</p>
                      <div className="flex items-center gap-1 text-[10px] text-primary bg-primary/5 px-2 py-0.5 rounded-md mt-1 w-fit">
                        <span className="material-symbols-outlined text-[12px]">calendar_today</span>
                        <span>{doctor.availability_schedule}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Map Location Section */}
          <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-2xl p-6 shadow-sm space-y-md">
            <h2 className="text-headline-md font-bold text-primary flex items-center gap-2">
              <span className="material-symbols-outlined">map</span>
              موقع العيادة على الخريطة
            </h2>
            <div className="h-[350px] w-full rounded-xl overflow-hidden border border-outline-variant/30 relative z-0">
              <MiniMapWrapper lat={clinic.lat} lng={clinic.lng} name={clinic.name} />
            </div>
          </div>
        </div>

        {/* Right Side: AI Assistant Panel (4 cols on lg) */}
        <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-md">
          <div className="bg-gradient-to-b from-primary/5 via-surface-container-lowest to-surface-container-lowest border border-primary/20 rounded-2xl p-6 shadow-md space-y-md">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white">
                <span className="material-symbols-outlined text-[18px]">auto_awesome</span>
              </div>
              <div>
                <h3 className="font-bold text-on-surface text-base">استشارة ذكية خاصة بالعيادة</h3>
                <span className="text-[10px] text-green-700 bg-green-50 px-2 py-0.5 rounded-full font-bold">نشط بالكامل</span>
              </div>
            </div>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              مرحباً بك! أنا مساعد العيادة الذكي، يمكنني إجابتك بخصوص أطباء العيادة، الخدمات المتاحة، الحجز، أو أي استفسار آخر ترغب به بخصوص هذه العيادة.
            </p>
            <div className="pt-2">
              <HeroChat clinicContext={clinicContext} />
            </div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {showBooking && (
        <BookingModal
          clinic={{
            id: clinic.id,
            name: clinic.name,
            specialty: clinic.specialty,
            location: clinic.location,
          }}
          onClose={() => setShowBooking(false)}
        />
      )}
    </div>
  );
}
