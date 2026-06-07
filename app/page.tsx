"use client";

import { useEffect, useState } from "react";
import HeroChat from "@/components/HeroChat";
import Navbar from "@/components/Navbar";
import ClinicCardsSection, { type ClinicWithLocation } from "@/components/ClinicCardsSection";
import HealthIDCardWrapper from "@/components/HealthIDCardWrapper";
import { useLanguage } from "@/context/LanguageContext";
import { createSupabaseBrowserClient } from "@/lib/supabase";

export default function Home() {
  const { t } = useLanguage();
  const [clinics, setClinics] = useState<ClinicWithLocation[]>([]);

  useEffect(() => {
    async function fetchClinics() {
      try {
        const supabase = createSupabaseBrowserClient();
        const { data } = await supabase
          .from("clinics")
          .select("id, name, specialty, location, working_hours, pricing_info, lat, lng")
          .limit(5);
        setClinics((data ?? []) as ClinicWithLocation[]);
      } catch {
        setClinics([]);
      }
    }
    void fetchClinics();
  }, []);

  return (
    <>
      <Navbar />
      <main className="pt-16 max-w-[1200px] mx-auto px-margin-mobile md:px-gutter py-lg space-y-xl">
        <section className="relative rounded-xl overflow-hidden py-xl px-md md:px-lg flex flex-col items-center text-center">
        <div className="absolute inset-0 z-0">
          <img
            alt="Modern clinical background"
            className="w-full h-full object-cover opacity-10"
            data-alt="A high-end, futuristic medical laboratory with soft teal and sapphire blue ambient lighting."
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDggw0PVnJFh2CthMO95sz0GMR9mhCCSVoMBP-b6Ai_Zq6pyc7UZ6jdrhpk15lwBn70wlziRuQxcURH5XnHMth8ySGuOzsnUsLP0lvqVcwJ7DEAqygTIdXMNwxeHMexFN9gNDIUUAhKGUDTu5LTOlojac-WluiwVdY_UMBWUjCBGvCOk3opXfe2oCT_4RbJQix0T6s4dkP7K5yQdCpC5KRhuMLVD-oeEJ0a8h3IK6lKNBd9X5ijSgUGUCAO8zFBCCG0G0bV_vebUOw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/40 to-background"></div>
        </div>
        <div className="relative z-10 max-w-2xl w-full">
          <div className="inline-flex items-center gap-2 bg-secondary-container/30 text-on-secondary-container px-4 py-1.5 rounded-full mb-md animate-pulse">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary" />
            </span>
            <span className="font-label-md text-label-md">{t("aiConnected")}</span>
          </div>
          <h1 className="font-display-lg text-[40px] md:text-display-lg text-primary mb-sm leading-tight">
            {t("heroTitle")}
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-lg max-w-xl mx-auto">
            {t("heroSubtitle")}
          </p>
          <HeroChat />
        </div>
      </section>

      <section className="space-y-md">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="font-headline-lg text-headline-lg text-primary">{t("certifiedClinicsTitle")}</h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              {t("certifiedClinicsSubtitle")}
            </p>
          </div>
          <button className="flex items-center gap-1 text-secondary font-label-md text-label-md hover:underline">
            <span className="material-symbols-outlined text-[18px]">tune</span>
            {t("filter")}
          </button>
        </div>

        <ClinicCardsSection clinics={clinics} />

        <div className="flex justify-center pt-md">
          <button className="text-primary font-label-md text-label-md hover:bg-primary/5 px-8 py-3 rounded-full border border-primary/20 transition-all flex items-center gap-2">
            {t("viewMore")}
            <span className="material-symbols-outlined text-[18px]">expand_more</span>
          </button>
        </div>
      </section>

      <HealthIDCardWrapper />

      <section className="grid grid-cols-1 md:grid-cols-3 gap-md">
        <div className="bg-surface-container-low p-md rounded-xl space-y-sm">
          <span className="material-symbols-outlined text-primary text-[32px]">verified_user</span>
          <h4 className="font-headline-md text-body-md font-bold">{t("verifiedDataTitle")}</h4>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {t("verifiedDataDesc")}
          </p>
        </div>
        <div className="bg-surface-container-low p-md rounded-xl space-y-sm">
          <span className="material-symbols-outlined text-secondary text-[32px]">bolt</span>
          <h4 className="font-headline-md text-body-md font-bold">{t("instantInfoTitle")}</h4>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {t("instantInfoDesc")}
          </p>
        </div>
        <div className="bg-surface-container-low p-md rounded-xl space-y-sm">
          <span className="material-symbols-outlined text-tertiary text-[32px]">lock</span>
          <h4 className="font-headline-md text-body-md font-bold">{t("hipaaTitle")}</h4>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {t("hipaaDesc")}
          </p>
        </div>
      </section>

        <button className="fixed bottom-margin-mobile right-margin-mobile bg-secondary-container text-on-secondary-container p-4 rounded-full shadow-lg hover:shadow-xl transition-all active:scale-95 group z-40">
          <div className="flex items-center gap-2 px-1">
            <span className="material-symbols-outlined text-[24px]">chat_bubble</span>
            <span className="font-label-md text-label-md whitespace-nowrap overflow-hidden w-0 group-hover:w-auto transition-all duration-300 opacity-0 group-hover:opacity-100">
              {t("liveSupport")}
            </span>
          </div>
        </button>
      </main>
    </>
  );
}
