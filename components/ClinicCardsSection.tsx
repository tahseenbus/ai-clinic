"use client";

import { useState } from "react";
import Link from "next/link";
import MiniMapWrapper from "@/components/MiniMapWrapper";
import BookingModal from "@/components/BookingModal";
import DirectionsModal from "@/components/DirectionsModal";
import ClinicAIModal from "@/components/ClinicAIModal";

import { useLanguage } from "@/context/LanguageContext";
import { translateSpecialty } from "@/data/translations";

export interface ClinicWithLocation {
  id: string;
  name: string;
  specialty: string;
  location: string;
  working_hours: string;
  pricing_info: string;
  lat: number | null;
  lng: number | null;
}

type ActiveModal = "booking" | "directions" | "ai" | null;

const SPECIALTY_ICON_MAP: Record<string, string> = {
  dent: "dentistry",
  pediatric: "child_care",
  dermatology: "dermatology",
  psych: "psychology",
  eye: "visibility",
  ophthalmology: "visibility",
  cardiology: "favorite",
  neurology: "neurology",
  orthopedic: "orthopedics",
  ent: "hearing",
  gynecology: "female",
  urology: "man",
  gastro: "gastroenterology",
  pulmon: "pulmonology",
  physio: "physical_therapy",
  nephro: "dialysis",
  oncology: "oncology",
  rheumatol: "immunology",
  immunol: "immunology",
  endocrinol: "endocrinology",
  general: "medical_services",
};

const FALLBACK_IMAGES = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBz_SSz9SVPxT6L6tWbYLhd83S-fZfRSwXsQEJdHHENW0KT0Vx6sxID-sMyJCy2wvqNS_QqhI0A20G1fRYnrBiwf1W1NeLfhH3CiNpSE4iQDzkG97CVq_gU2fzqADoHA1NTBW0A1_AyhGTykAGGbsyIxIjHh8IfR2RuDOJnQux01efmrvMxqVBEZmqLPpOFOb8KGCFruz_yhGDWRh7vnE5pBdAMJNhwee28sEidGBsq0vpGj-aTpbUsAHcH_Dh7gctWIvtH8EbhkiM",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuC-hNsCm-F2t61GPkh-SbHFtxaf_d3_cCfVhlzqpXRnPXUxYQinZzU9Xwcwvq0XT5ngjH8uk-sGKqS_oFbiuE32UpC-8p_fsw1d-eAWhTZeajqgVbQwu3ZnGA_Qs395VMXzbTO5vECChDQ4HcgBS3T0YhgFK95ZvYdoVPE7aYHtlz-b9fSHsaiLzHrJYprodL_yZXjZGDa2VZN3PBuy04NPV9oVzfR8MQLnedH_Nq5pMPA4NU6faPFaHmi_QPPrhFZ-J-ntETDvlkI",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCgF0TDBsvG2IRyQyiKd5blh5ZsPs7mAWJ7Ce_Eh_KjpCBsBJ4KrhLKU90K7wBIlSNGw-4nYEyBGBDrxl9uNxfYxvge0TRHEdFsLP8D60Ph89-nw4XghT6AdbL5c9nDVlV7fFTa5bD4MLhUP6bBAsUj75NAOzLq2uJepvuVNhqYgsp9e3owjwz0Mx9iuU621vcqeXN9An78FRwSsm80FEOB6_vy4NGa6_MqeGhAja1OeG1X659aae8i7o5MSDbaSbI49UpOuVrFL9c",
];

function getIcon(specialty: string): string {
  const lower = specialty.toLowerCase();
  for (const [key, icon] of Object.entries(SPECIALTY_ICON_MAP)) {
    if (lower.includes(key)) return icon;
  }
  return "local_hospital";
}

function getFallbackImage(index: number): string {
  return FALLBACK_IMAGES[index % FALLBACK_IMAGES.length];
}

export default function ClinicCardsSection({ clinics }: { clinics: ClinicWithLocation[] }) {
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [selectedClinic, setSelectedClinic] = useState<ClinicWithLocation | null>(null);
  const { locale, t } = useLanguage();

  function openModal(type: ActiveModal, clinic: ClinicWithLocation) {
    setSelectedClinic(clinic);
    setActiveModal(type);
  }

  function closeModal() {
    setActiveModal(null);
    setSelectedClinic(null);
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-md">
        {clinics.map((clinic, index) => {
          const icon = getIcon(clinic.specialty);
          const fallbackImage = getFallbackImage(index);
          const specialtyTranslated = translateSpecialty(clinic.specialty, locale);

          return (
            <div
              key={clinic.id}
              className="clinic-card-hover bg-white rounded-xl border border-slate-100 relative overflow-hidden group shadow-sm hover:shadow-md transition-shadow"
              style={{
                opacity: 1,
                transform: "translateY(0px)",
                transition: "opacity 0.5s, transform 0.5s",
              }}
            >
              <div className="absolute top-0 right-0 w-1 h-full bg-slate-200 group-hover:bg-secondary transition-colors z-10" />

              {/* Top: info + mini map */}
              <div className="flex flex-col md:flex-row">
                {/* Clinic info */}
                <div className="flex items-start gap-md p-md flex-1">
                  <Link href={`/clinics/${clinic.id}`} className="w-14 h-14 rounded-lg bg-surface-container overflow-hidden flex-shrink-0 block hover:opacity-85 transition-opacity">
                    <img
                      alt={clinic.name}
                      className="w-full h-full object-cover"
                      src={fallbackImage}
                    />
                  </Link>
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Link href={`/clinics/${clinic.id}`} className="hover:underline">
                        <h3 className="font-headline-md text-body-lg font-bold text-on-surface hover:text-primary transition-colors">{clinic.name}</h3>
                      </Link>
                      {index === 0 && (
                        <span className="bg-secondary-container/20 text-on-secondary-container px-2 py-0.5 rounded font-label-sm text-[10px] uppercase tracking-tighter font-bold">
                          {t("aiCertified")}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                      <span className="flex items-center gap-1 text-on-surface-variant font-label-md text-label-md">
                        <span className="material-symbols-outlined text-[16px] text-secondary">{icon}</span>
                        {specialtyTranslated}
                      </span>
                      <span className="flex items-center gap-1 text-on-surface-variant font-label-md text-label-md">
                        <span className="material-symbols-outlined text-[16px] text-primary">distance</span>
                        {clinic.location}
                      </span>
                      <span className="flex items-center gap-1 text-on-surface-variant font-label-md text-label-md">
                        <span className="material-symbols-outlined text-[16px]">schedule</span>
                        {clinic.working_hours}
                      </span>
                    </div>
                    {clinic.pricing_info && (
                      <p className="text-[11px] text-on-surface-variant/70 mt-0.5">{clinic.pricing_info}</p>
                    )}
                  </div>
                </div>

                {/* Mini Map */}
                <div className="md:w-56 h-36 md:h-auto flex-shrink-0 relative overflow-hidden md:rounded-none md:rounded-tr-xl md:rounded-br-xl border-t md:border-t-0 md:border-l border-slate-100">
                  <MiniMapWrapper
                    lat={clinic.lat}
                    lng={clinic.lng}
                    name={clinic.name}
                  />
                  <div className="absolute bottom-1 left-1 bg-white/80 backdrop-blur-sm text-[9px] font-bold text-primary px-1.5 py-0.5 rounded z-10 pointer-events-none">
                    OSM
                  </div>
                </div>
              </div>

              {/* Bottom action bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-md pt-3 border-t border-slate-100/80">
                <div>
                  <button
                    onClick={() => openModal("directions", clinic)}
                    className="w-full sm:w-auto border border-slate-200 hover:border-slate-300 text-on-surface-variant hover:bg-slate-50 px-4 py-2 rounded-lg font-label-md text-label-md transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
                  >
                    <span className="material-symbols-outlined text-[18px] text-slate-500">directions</span>
                    {t("directions")}
                  </button>
                </div>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  <button
                    onClick={() => openModal("ai", clinic)}
                    className="flex-1 border border-secondary/30 text-secondary hover:bg-secondary/5 px-4 py-2 rounded-lg font-label-md text-label-md transition-all flex items-center justify-center gap-2 active:scale-[0.98] relative overflow-hidden group"
                  >
                    <span className="absolute inset-0 bg-gradient-to-r from-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                    <span
                      className="material-symbols-outlined text-[18px] text-secondary"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      auto_awesome
                    </span>
                    {t("askClinicAi")}
                  </button>
                  <button
                    onClick={() => openModal("booking", clinic)}
                    className="flex-1 bg-primary hover:bg-primary-container text-on-primary px-5 py-2 rounded-lg font-label-md text-label-md transition-all shadow-sm hover:shadow flex items-center justify-center gap-2 active:scale-[0.98]"
                  >
                    <span className="material-symbols-outlined text-[18px]">calendar_add_on</span>
                    {t("bookAppointment")}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modals */}
      {activeModal === "booking" && selectedClinic && (
        <BookingModal clinic={selectedClinic} onClose={closeModal} />
      )}
      {activeModal === "directions" && selectedClinic && selectedClinic.lat && selectedClinic.lng && (
        <DirectionsModal
          clinic={{
            name: selectedClinic.name,
            specialty: translateSpecialty(selectedClinic.specialty, locale),
            location: selectedClinic.location,
            lat: selectedClinic.lat,
            lng: selectedClinic.lng,
          }}
          onClose={closeModal}
        />
      )}
      {activeModal === "directions" && selectedClinic && (!selectedClinic.lat || !selectedClinic.lng) && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" dir={locale === "ar" ? "rtl" : "ltr"}>
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-sm w-full text-center space-y-4">
            <span className="material-symbols-outlined text-slate-400 text-[48px]">location_off</span>
            <h3 className="font-bold text-on-surface">{t("locationUnavailable")}</h3>
            <p className="text-on-surface-variant text-sm">{t("locationUnavailableDesc")}</p>
            <button onClick={closeModal} className="bg-primary text-on-primary px-6 py-2.5 rounded-xl font-medium">{t("close")}</button>
          </div>
        </div>
      )}
      {activeModal === "ai" && selectedClinic && (
        <ClinicAIModal clinic={selectedClinic} onClose={closeModal} />
      )}
    </>
  );
}
