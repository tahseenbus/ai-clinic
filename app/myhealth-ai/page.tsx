"use client";

import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import type { ChatMessage, ChatResponseBody, HealthProfile, RecommendedClinic, RecommendedHospital } from "@/types/chat";
import BookingModal from "@/components/BookingModal";
import DirectionsModal from "@/components/DirectionsModal";
import { useLanguage } from "@/context/LanguageContext";
import { translateSpecialty } from "@/data/translations";

const QUICK_QUESTIONS_AR = [
  "أشعر بصداع شديد",
  "عندي ألم في البطن",
  "لدي كحة مستمرة",
  "أشعر بتعب عام",
  "عندي ارتفاع في ضغط الدم",
  "أريد عيادة جلدية",
];

const QUICK_QUESTIONS_EN = [
  "I have a severe headache",
  "I have abdominal pain",
  "I have a persistent cough",
  "I feel general fatigue",
  "I have high blood pressure",
  "I want a dermatology clinic",
];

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

function getIcon(specialty: string): string {
  const lower = specialty.toLowerCase();
  for (const [key, icon] of Object.entries(SPECIALTY_ICON_MAP)) {
    if (lower.includes(key)) return icon;
  }
  return "local_hospital";
}

function isEmergencyMessage(text: string): boolean {
  const keywords = [
    "طارئ", "طوارئ", "إسعاف", "ألم صدر", "ضيق تنفس", "شلل", "إغماء",
    "نزيف شديد", "لا أتنفس", "سكتة", "جلطة", "غيبوبة",
    "emergency", "chest pain", "breathing difficulty", "stroke", "coma", "ambulance"
  ];
  return keywords.some(k => text.toLowerCase().includes(k));
}

export default function MyHealthAIPage() {
  const { locale, t } = useLanguage();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [healthProfile, setHealthProfile] = useState<HealthProfile | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Modal states
  const [activeModal, setActiveModal] = useState<"booking" | "directions" | null>(null);
  const [selectedClinic, setSelectedClinic] = useState<RecommendedClinic | RecommendedHospital | null>(null);

  // Text to Speech states
  const [speakingMsgIndex, setSpeakingMsgIndex] = useState<number | null>(null);

  const quickQuestions = locale === "ar" ? QUICK_QUESTIONS_AR : QUICK_QUESTIONS_EN;

  // Load health profile from localStorage
  useEffect(() => {
    function load() {
      const saved = localStorage.getItem("balsam_health_id");
      if (saved) {
        try { setHealthProfile(JSON.parse(saved)); } catch { setHealthProfile(null); }
      }
    }
    load();
    window.addEventListener("balsam_profile_updated", load);
    return () => window.removeEventListener("balsam_profile_updated", load);
  }, []);

  // Cancel speech on unmount
  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatMessage = { role: "user", content: trimmed };
    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");
    setError(null);
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages,
          mode: "medical",
          healthProfile: healthProfile || undefined,
          lang: locale,
        }),
      });

      const data = (await res.json()) as ChatResponseBody & { error?: string };
      if (!res.ok) throw new Error(data.error ?? t("connectionError"));

      setMessages(prev => [
        ...prev,
        {
          role: "assistant",
          content: data.reply,
          recommendedClinics: data.recommendedClinics,
          recommendedHospitals: data.recommendedHospitals,
        },
      ]);
    } catch {
      setError(t("msgSendError"));
    } finally {
      setIsLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    void sendMessage(input);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void sendMessage(input);
    }
  }

  function speakText(text: string, index: number) {
    if (typeof window === "undefined" || !window.speechSynthesis) return;

    if (speakingMsgIndex === index) {
      window.speechSynthesis.cancel();
      setSpeakingMsgIndex(null);
      return;
    }

    window.speechSynthesis.cancel();
    const cleanText = text
      .replace(/[⚕️✨•*#\-_[\]()]/g, "")
      .trim();
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = locale === "ar" ? "ar-SA" : "en-US";
    
    utterance.onend = () => {
      setSpeakingMsgIndex(null);
    };
    utterance.onerror = () => {
      setSpeakingMsgIndex(null);
    };

    setSpeakingMsgIndex(index);
    window.speechSynthesis.speak(utterance);
  }

  function openBooking(clinic: RecommendedClinic) {
    setSelectedClinic(clinic);
    setActiveModal("booking");
  }

  function openDirections(clinic: RecommendedClinic | RecommendedHospital) {
    setSelectedClinic(clinic);
    setActiveModal("directions");
  }

  function closeModal() {
    setActiveModal(null);
    setSelectedClinic(null);
  }

  const hasProfile = Boolean(healthProfile?.name || healthProfile?.age);

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white pt-16" dir={locale === "ar" ? "rtl" : "ltr"}>
        <main className="max-w-[1200px] mx-auto px-4 md:px-6 py-8">
        {/* Page Header */}
        <div className="mb-8 text-center space-y-2">
          <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200/60 text-emerald-800 px-4 py-1.5 rounded-full text-xs font-semibold mb-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            {t("advisorInService")}
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-on-surface">
            <span className="text-primary">MyHealth</span> AI
          </h1>
          <p className="text-on-surface-variant text-sm max-w-xl mx-auto leading-relaxed">
            {t("advisorDesc")}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

          {/* ── Sidebar: Health ID Summary ── */}
          <aside className="lg:col-span-3 space-y-4 lg:sticky lg:top-24">
            {/* Health ID Card */}
            <div className={`rounded-2xl border p-4 space-y-3 ${hasProfile ? "bg-gradient-to-b from-primary/5 to-white border-primary/20" : "bg-surface-container-low border-outline-variant/30"}`}>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${hasProfile ? "bg-primary text-white" : "bg-slate-200 text-slate-500"}`}>
                  <span className="material-symbols-outlined text-[18px]">badge</span>
                </div>
                <div>
                  <p className="text-xs font-bold text-on-surface">{t("navHealthId")}</p>
                  <p className={`text-[10px] font-semibold ${hasProfile ? "text-emerald-600" : "text-slate-400"}`}>
                    {hasProfile ? t("cardStatusActive") : t("cardStatusIncomplete")}
                  </p>
                </div>
              </div>

              {hasProfile ? (
                <div className="space-y-1.5 text-xs">
                  {healthProfile?.name && (
                    <div className="flex items-center gap-1.5 text-on-surface">
                      <span className="material-symbols-outlined text-primary text-[14px]">person</span>
                      <span className="font-semibold">{healthProfile.name}</span>
                    </div>
                  )}
                  {healthProfile?.age && (
                    <div className="flex items-center gap-1.5 text-on-surface-variant">
                      <span className="material-symbols-outlined text-[14px]">cake</span>
                      <span>{healthProfile.age} {t("cardAgeSuffix")} • {healthProfile.gender === "male" ? t("genderMale") : healthProfile.gender === "female" ? t("genderFemale") : ""}</span>
                    </div>
                  )}
                  {healthProfile?.chronicDiseases && (
                    <div className="flex items-start gap-1.5 text-on-surface-variant">
                      <span className="material-symbols-outlined text-[14px] mt-0.5 flex-shrink-0">medication</span>
                      <span className="leading-relaxed">{healthProfile.chronicDiseases}</span>
                    </div>
                  )}
                  {healthProfile?.location && (
                    <div className="flex items-center gap-1.5 text-on-surface-variant">
                      <span className="material-symbols-outlined text-[14px]">location_on</span>
                      <span>{healthProfile.location}</span>
                    </div>
                  )}
                  <p className="text-[10px] text-primary/70 pt-1 border-t border-primary/10">
                    {t("cardUsageDesc")}
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  <p className="text-[11px] text-on-surface-variant leading-relaxed">
                    {t("cardPromptDesc")}
                  </p>
                  <Link
                    href="/#health-id-section"
                    className="block text-center bg-primary text-on-primary text-xs font-medium py-2 px-3 rounded-lg hover:bg-primary/90 transition-colors"
                  >
                    {t("cardPromptBtn")}
                  </Link>
                </div>
              )}
            </div>

            {/* Tips Card */}
            <div className="bg-amber-50 border border-amber-200/60 rounded-2xl p-4 space-y-2">
              <p className="text-xs font-bold text-amber-900 flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">lightbulb</span>
                {t("tipsTitle")}
              </p>
              <ul className="text-[11px] text-amber-800 space-y-1.5 leading-relaxed">
                <li>• {t("tipsDesc1")}</li>
                <li>• {t("tipsDesc2")}</li>
                <li>• {t("tipsDesc3")}</li>
              </ul>
            </div>

            {/* Emergency Note */}
            <div className="bg-red-50 border border-red-200/60 rounded-2xl p-4 space-y-1.5">
              <p className="text-xs font-bold text-red-800 flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">emergency</span>
                {t("emergencyAlertTitle")}
              </p>
              <p className="text-[11px] text-red-700 leading-relaxed">
                {t("emergencyAlertDesc")}
              </p>
            </div>
          </aside>

          {/* ── Main Chat Area ── */}
          <section className="lg:col-span-9 flex flex-col" style={{ height: "calc(100vh - 220px)", minHeight: "560px" }}>
            <div className="flex-1 flex flex-col bg-white rounded-2xl border border-outline-variant/30 shadow-sm overflow-hidden">

              {/* Chat Header */}
              <div className="flex items-center gap-3 p-4 border-b border-outline-variant/20 bg-gradient-to-l from-primary/5 to-white flex-shrink-0">
                <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white flex-shrink-0">
                  <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    health_and_safety
                  </span>
                </div>
                <div>
                  <p className="font-bold text-sm text-on-surface">{t("advisorDescHeader")}</p>
                  <p className="text-[11px] text-on-surface-variant">{t("advisorDescHeaderSub")}</p>
                </div>
                {hasProfile && (
                  <div className="mr-auto flex items-center gap-1 text-[10px] text-emerald-700 bg-emerald-50 border border-emerald-200/50 px-2.5 py-1 rounded-full">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
                    </span>
                    {t("cardStatusAiConnected")}
                  </div>
                )}
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {messages.length === 0 && (
                  <div className="flex flex-col items-center justify-center h-full space-y-6 text-center py-8">
                    <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="material-symbols-outlined text-primary text-[40px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                        health_and_safety
                      </span>
                    </div>
                    <div className="space-y-2 max-w-md">
                      <h2 className="font-bold text-lg text-on-surface">{t("chatWelcomeTitle")}</h2>
                      <p className="text-sm text-on-surface-variant leading-relaxed">
                        {t("chatWelcomeDesc")}
                      </p>
                    </div>

                    {/* Quick Questions */}
                    <div className="w-full max-w-lg space-y-2">
                      <p className="text-xs text-on-surface-variant font-semibold uppercase tracking-wider">{t("commonQuestionsTitle")}</p>
                      <div className="flex flex-wrap justify-center gap-2">
                        {quickQuestions.map(q => (
                          <button
                            key={q}
                            onClick={() => void sendMessage(q)}
                            disabled={isLoading}
                            className="bg-surface-container hover:bg-primary/10 hover:text-primary hover:border-primary/30 text-on-surface-variant text-xs px-3 py-2 rounded-full border border-outline-variant/40 transition-all disabled:opacity-50"
                          >
                            {q}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {messages.map((msg, i) => {
                  const isUser = msg.role === "user";
                  const showEmergency = !isUser && isEmergencyMessage(msg.content);
                  return (
                    <div key={i} className={`flex gap-3 ${isUser ? "justify-end" : "justify-start"}`}>
                      {!isUser && (
                        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-1">
                          <span className="material-symbols-outlined text-white text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                            health_and_safety
                          </span>
                        </div>
                      )}
                      <div className={`flex flex-col gap-1.5 max-w-[82%]`}>
                        {showEmergency && (
                          <div className="flex items-center gap-1.5 bg-red-50 border border-red-300 text-red-700 text-xs font-bold px-3 py-1.5 rounded-lg animate-pulse">
                            <span className="material-symbols-outlined text-[16px]">emergency</span>
                            {t("emergencyWarningInline")}
                          </div>
                        )}
                        <div className="flex items-start gap-2">
                          <div className={`rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm whitespace-pre-wrap ${
                            isUser
                              ? "bg-primary text-on-primary rounded-es-sm"
                              : "bg-surface-container-low text-on-surface border border-outline-variant/20 rounded-ee-sm"
                          }`}>
                            {msg.content}
                          </div>
                          {!isUser && (
                            <button
                              onClick={() => speakText(msg.content, i)}
                              className={`w-7 h-7 rounded-full flex items-center justify-center transition-all flex-shrink-0 mt-2 ${
                                speakingMsgIndex === i
                                  ? "bg-primary/10 text-primary animate-pulse"
                                  : "text-on-surface-variant/40 hover:bg-slate-100 hover:text-primary"
                              }`}
                              title={speakingMsgIndex === i ? t("stopReading") : t("readText")}
                            >
                              <span className="material-symbols-outlined text-[16px]">
                                {speakingMsgIndex === i ? "volume_off" : "volume_up"}
                              </span>
                            </button>
                          )}
                        </div>

                        {/* Inline Recommended Clinics */}
                        {!isUser && msg.recommendedClinics && msg.recommendedClinics.length > 0 && (
                          <div className="mt-2 space-y-2 max-w-lg">
                            <p className="text-[11px] font-bold text-primary flex items-center gap-1">
                              <span className="material-symbols-outlined text-[14px]">local_hospital</span>
                              {t("suggestedClinics")}
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {msg.recommendedClinics.map((clinic) => {
                                const icon = getIcon(clinic.specialty);
                                return (
                                  <div key={clinic.id} className="bg-white border border-outline-variant/20 rounded-xl p-3 shadow-sm flex flex-col justify-between gap-3">
                                    <div className="space-y-1">
                                      <h4 className="font-bold text-xs text-on-surface">{clinic.name}</h4>
                                      <p className="text-[10px] text-on-surface-variant flex items-center gap-1">
                                        <span className="material-symbols-outlined text-[12px] text-secondary">{icon}</span>
                                        {translateSpecialty(clinic.specialty, locale)}
                                      </p>
                                      <p className="text-[10px] text-on-surface-variant flex items-center gap-1">
                                        <span className="material-symbols-outlined text-[12px] text-primary">distance</span>
                                        {clinic.location}
                                      </p>
                                      {clinic.working_hours && (
                                        <p className="text-[9px] text-on-surface-variant/70 flex items-center gap-1">
                                          <span className="material-symbols-outlined text-[11px]">schedule</span>
                                          {clinic.working_hours}
                                        </p>
                                      )}
                                    </div>
                                    <div className="flex gap-2 border-t border-slate-100 pt-2">
                                      <button
                                        onClick={() => openBooking(clinic)}
                                        className="flex-1 bg-primary text-on-primary text-[10px] font-medium py-1.5 px-2 rounded-lg hover:bg-primary/95 transition-all text-center flex items-center justify-center gap-1"
                                      >
                                        <span className="material-symbols-outlined text-[12px]">calendar_add_on</span>
                                        {t("bookAppointment")}
                                      </button>
                                      {clinic.lat && clinic.lng && (
                                        <button
                                          onClick={() => openDirections(clinic)}
                                          className="border border-outline/30 hover:bg-slate-50 text-[10px] py-1.5 px-2 rounded-lg transition-all text-center flex items-center justify-center gap-1"
                                        >
                                          <span className="material-symbols-outlined text-[12px]">directions</span>
                                          {t("directions")}
                                        </button>
                                      )}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}

                        {/* Inline Recommended Hospitals */}
                        {!isUser && msg.recommendedHospitals && msg.recommendedHospitals.length > 0 && (
                          <div className="mt-2 space-y-2 max-w-lg">
                            <p className="text-[11px] font-bold text-red-600 flex items-center gap-1">
                              <span className="material-symbols-outlined text-[14px]">emergency</span>
                              {t("suggestedHospitals")}
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {msg.recommendedHospitals.map((hosp) => (
                                <div key={hosp.id} className="bg-red-50/50 border border-red-100 rounded-xl p-3 shadow-sm flex flex-col justify-between gap-3">
                                  <div className="space-y-1">
                                    <h4 className="font-bold text-xs text-red-950">{hosp.name}</h4>
                                    <p className="text-[10px] text-red-900 flex items-center gap-1">
                                      <span className="material-symbols-outlined text-[12px]">local_hospital</span>
                                      {locale === "en" ? (hosp.category === "مستشفى طوارئ" ? "Emergency Hospital" : hosp.category) : (hosp.category || "مستشفى طوارئ")}
                                    </p>
                                    {hosp.address && (
                                      <p className="text-[10px] text-red-900 flex items-center gap-1">
                                        <span className="material-symbols-outlined text-[12px]">location_on</span>
                                        {hosp.address}
                                      </p>
                                    )}
                                  </div>
                                  {hosp.lat && hosp.lng && (
                                    <button
                                      onClick={() => openDirections(hosp)}
                                      className="w-full bg-red-600 hover:bg-red-700 text-white text-[10px] font-medium py-1.5 rounded-lg transition-all flex items-center justify-center gap-1"
                                    >
                                      <span className="material-symbols-outlined text-[12px]">directions</span>
                                      {t("emergencyMapBtn")}
                                    </button>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                      {isUser && (
                        <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0 mt-1">
                          <span className="material-symbols-outlined text-secondary text-[16px]">person</span>
                        </div>
                      )}
                    </div>
                  );
                })}

                {isLoading && (
                  <div className="flex gap-3 justify-start">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="material-symbols-outlined text-white text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                        health_and_safety
                      </span>
                    </div>
                    <div className="bg-surface-container-low border border-outline-variant/20 rounded-2xl rounded-ee-sm px-4 py-3 shadow-sm flex items-center gap-1.5">
                      <span className="h-2 w-2 animate-bounce rounded-full bg-primary/60 [animation-delay:0ms]" />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-primary/60 [animation-delay:150ms]" />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-primary/60 [animation-delay:300ms]" />
                    </div>
                  </div>
                )}

                {error && (
                  <p className="text-center text-xs text-error bg-error/10 py-2 px-4 rounded-full">
                    {error}
                  </p>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="border-t border-outline-variant/20 p-4 bg-white flex-shrink-0 space-y-3">
                <form onSubmit={handleSubmit} className="flex gap-3 items-end">
                  <textarea
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={t("chatTextareaPlaceholder")}
                    rows={2}
                    disabled={isLoading}
                    className="flex-1 resize-none border border-outline/30 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 bg-surface-container-lowest disabled:opacity-60 leading-relaxed"
                  />
                  <button
                    type="submit"
                    disabled={isLoading || !input.trim()}
                    className="bg-primary hover:bg-primary/90 text-on-primary w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all shadow-sm active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span className="material-symbols-outlined text-[22px] rtl:rotate-180">send</span>
                  </button>
                </form>
                <p className="text-[10px] text-on-surface-variant text-center leading-relaxed">
                  {t("medicalDisclaimer")}
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Interactive Booking & Directions Modals */}
      {activeModal === "booking" && selectedClinic && "specialty" in selectedClinic && (
        <BookingModal clinic={selectedClinic as RecommendedClinic} onClose={closeModal} />
      )}
      {activeModal === "directions" && selectedClinic && selectedClinic.lat && selectedClinic.lng && (
        <DirectionsModal
          clinic={{
            name: selectedClinic.name,
            specialty: ("specialty" in selectedClinic ? translateSpecialty(selectedClinic.specialty, locale) : (locale === "en" ? "Emergency Hospital" : "مستشفى طوارئ")) || "عيادة",
            location: ("location" in selectedClinic ? selectedClinic.location : (selectedClinic as RecommendedHospital).address) || "",
            lat: selectedClinic.lat,
            lng: selectedClinic.lng,
          }}
          onClose={closeModal}
        />
      )}
    </div>
    </>
  );
}
