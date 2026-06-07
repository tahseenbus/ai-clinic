"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { translateSpecialty } from "@/data/translations";

export interface BookingClinic {
  id: string;
  name: string;
  specialty: string;
  location: string;
}

interface BookingModalProps {
  clinic: BookingClinic;
  onClose: () => void;
}

export default function BookingModal({ clinic, onClose }: BookingModalProps) {
  const { locale, t } = useLanguage();
  const [form, setForm] = useState({
    patient_name: "",
    phone: "",
    age: "",
    gender: "",
    reason: "",
    appointment_time: "",
  });
  const [loading, setLoading] = useState(false);
  const [trackingId, setTrackingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPreFilled, setIsPreFilled] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("balsam_health_id");
    if (saved) {
      try {
        const profile = JSON.parse(saved);
        if (profile.name || profile.phone || profile.age || profile.gender) {
          setForm((prev) => ({
            ...prev,
            patient_name: profile.name || "",
            phone: profile.phone || "",
            age: profile.age ? String(profile.age) : "",
            gender: profile.gender || "",
          }));
          setIsPreFilled(true);
        }
      } catch (e) {
        console.error("Failed to prefill form", e);
      }
    }
  }, []);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, clinic_id: clinic.id }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || t("msgSendError"));
      } else {
        setTrackingId(data.tracking_id);
      }
    } catch {
      setError(t("connectionError"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" dir={locale === "ar" ? "rtl" : "ltr"}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className={`bg-gradient-to-l from-primary to-primary/80 p-5 flex items-start justify-between gap-4 ${locale === "ar" ? "text-right" : "text-left"}`}>
          <div>
            <h2 className="text-on-primary font-bold text-lg leading-tight">{t("bookingTitle")}</h2>
            <p className="text-on-primary/80 text-sm mt-0.5">{clinic.name} • {translateSpecialty(clinic.specialty, locale)}</p>
          </div>
          <button
            onClick={onClose}
            className="text-on-primary/70 hover:text-on-primary transition-colors p-1 rounded-full hover:bg-white/10"
            title={t("close")}
          >
            <span className="material-symbols-outlined text-[22px]">close</span>
          </button>
        </div>

        {/* Success State */}
        {trackingId ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <span className="material-symbols-outlined text-green-600 text-[36px]">check_circle</span>
            </div>
            <h3 className="font-bold text-lg text-on-surface">{t("bookingSuccessTitle")}</h3>
            <p className="text-on-surface-variant text-sm">{t("bookingSuccessDesc")}</p>
            <div className="bg-surface-container-low rounded-xl p-4">
              <p className="text-xs text-on-surface-variant mb-1">{t("trackingCodeLabel")}</p>
              <p className="font-bold font-mono text-primary text-xl tracking-widest">{trackingId}</p>
            </div>
            <button
              onClick={onClose}
              className="bg-primary text-on-primary px-8 py-3 rounded-xl font-medium hover:bg-primary/90 transition-colors"
            >
              {t("close")}
            </button>
          </div>
        ) : (
          /* Form State */
          <form onSubmit={handleSubmit} className="p-5 space-y-4 max-h-[70vh] overflow-y-auto">
            {isPreFilled && (
              <div className="p-2.5 bg-emerald-50 border border-emerald-200/50 rounded-xl flex items-center gap-2 text-xs text-emerald-800">
                <span className="material-symbols-outlined text-[18px] text-emerald-600">badge</span>
                <span>{t("bookingPrefilledAlert")}</span>
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-sm font-medium text-on-surface-variant">{t("fullNameLabel")}</label>
                <input
                  name="patient_name"
                  value={form.patient_name}
                  onChange={handleChange}
                  required
                  className="w-full border border-outline/40 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 bg-surface-container-lowest"
                  placeholder={t("fullNamePlaceholder")}
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-on-surface-variant">{t("phoneLabel")}</label>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  type="tel"
                  className="w-full border border-outline/40 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 bg-surface-container-lowest"
                  placeholder={t("phonePlaceholder")}
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-on-surface-variant">{t("ageLabel")}</label>
                <input
                  name="age"
                  value={form.age}
                  onChange={handleChange}
                  required
                  type="number"
                  min="1"
                  max="120"
                  className="w-full border border-outline/40 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 bg-surface-container-lowest"
                  placeholder={t("agePlaceholder")}
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-on-surface-variant">{t("genderLabel")}</label>
                <select
                  name="gender"
                  value={form.gender}
                  onChange={handleChange}
                  required
                  className="w-full border border-outline/40 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 bg-surface-container-lowest"
                >
                  <option value="">{t("genderSelect")}</option>
                  <option value="male">{t("genderMale")}</option>
                  <option value="female">{t("genderFemale")}</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-on-surface-variant">{t("preferredTimeLabel")}</label>
              <input
                name="appointment_time"
                value={form.appointment_time}
                onChange={handleChange}
                type="datetime-local"
                className="w-full border border-outline/40 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 bg-surface-container-lowest"
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-on-surface-variant">{t("reasonVisitLabel")}</label>
              <textarea
                name="reason"
                value={form.reason}
                onChange={handleChange}
                required
                rows={3}
                className="w-full border border-outline/40 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 bg-surface-container-lowest resize-none"
                placeholder={t("reasonVisitPlaceholder")}
              />
            </div>

            {error && (
              <p className="text-sm text-error bg-error/10 rounded-lg px-4 py-2">{error}</p>
            )}

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 border border-outline/40 text-on-surface-variant hover:bg-surface-container-low px-4 py-3 rounded-xl text-sm font-medium transition-colors"
              >
                {t("cancel")}
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-primary text-on-primary hover:bg-primary/90 px-4 py-3 rounded-xl text-sm font-medium transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <span className="h-4 w-4 border-2 border-on-primary/30 border-t-on-primary rounded-full animate-spin" />
                    {t("sending")}
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-[18px]">calendar_add_on</span>
                    {t("bookingConfirmBtn")}
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
