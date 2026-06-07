"use client";

import { useEffect, useState } from "react";
import type { HealthProfile } from "@/types/chat";
import { useLanguage } from "@/context/LanguageContext";

export default function HealthIDCard() {
  const { locale, t } = useLanguage();
  const [profile, setProfile] = useState<HealthProfile>({
    name: "",
    phone: "",
    age: undefined,
    gender: "",
    chronicDiseases: "",
    location: "",
    otherDetails: "",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [showMedicalSide, setShowMedicalSide] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [cardNo, setCardNo] = useState("BID-7489-0291-3829");

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("balsam_health_id");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setProfile(parsed);
      } catch (e) {
        console.error("Failed to parse health profile", e);
      }
    }

    // Generate a persistent mock card number based on name/length or a random key
    const savedCardNo = localStorage.getItem("balsam_card_no");
    if (savedCardNo) {
      setCardNo(savedCardNo);
    } else {
      const num = `BID-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}`;
      localStorage.setItem("balsam_card_no", num);
      setCardNo(num);
    }
  }, []);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setProfile((prev) => ({
      ...prev,
      [name]: name === "age" ? (value ? Number(value) : undefined) : value,
    }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem("balsam_health_id", JSON.stringify(profile));
    
    // Notify chat components of the update
    window.dispatchEvent(new Event("balsam_profile_updated"));
    
    setIsSaved(true);
    setIsEditing(false);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handleReset = () => {
    if (confirm(t("confirmClearProfile"))) {
      const resetProfile = {
        name: "",
        phone: "",
        age: undefined,
        gender: "",
        chronicDiseases: "",
        location: "",
        otherDetails: "",
      };
      setProfile(resetProfile);
      localStorage.removeItem("balsam_health_id");
      window.dispatchEvent(new Event("balsam_profile_updated"));
    }
  };

  const exportCardAsImage = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 1012;
    canvas.height = 638;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isArabic = locale === "ar";

    // Draw background gradient (Teal-based)
    const gradient = ctx.createLinearGradient(0, 0, 1012, 638);
    gradient.addColorStop(0, "#0d9488");
    gradient.addColorStop(0.5, "#0f766e");
    gradient.addColorStop(1, "#115e59");
    ctx.fillStyle = gradient;

    // Draw rounded card corners
    const x = 0;
    const y = 0;
    const width = 1012;
    const height = 638;
    const radius = 40;
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
    ctx.fill();

    // Draw subtle border
    ctx.lineWidth = 4;
    ctx.strokeStyle = "rgba(255, 255, 255, 0.15)";
    ctx.stroke();

    // Draw branding logo emblem (shield with inner cross)
    const logoX = isArabic ? 80 : 932;
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(logoX, 80, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#0f766e";
    ctx.fillRect(logoX - 5, 66, 10, 28);
    ctx.fillRect(logoX - 14, 75, 28, 10);

    // Draw branding text in Arabic & English
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 32px sans-serif";
    ctx.textAlign = isArabic ? "right" : "left";
    const brandX = isArabic ? 930 : 80;
    ctx.fillText(isArabic ? "بلسم | Balsam" : "Balsam | بلسم", brandX, 80);

    ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
    ctx.font = "bold 16px monospace";
    ctx.fillText("HEALTH NETWORK", brandX, 110);

    // Draw Card ID
    const cardIdX = isArabic ? 280 : 732;
    ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
    ctx.font = "16px monospace";
    ctx.fillText(t("digitalCardId"), cardIdX, 75);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 20px monospace";
    ctx.fillText(cardNo, cardIdX, 105);

    // Draw horizontal line
    ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(80, 160);
    ctx.lineTo(932, 160);
    ctx.stroke();

    // Draw personal metadata fields (RTL/LTR text rendering)
    ctx.textAlign = isArabic ? "right" : "left";

    const col1X = isArabic ? 932 : 80;
    const col2X = isArabic ? 500 : 512;
    const col3X = isArabic ? 180 : 750;

    // Column 1: Patient details
    ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
    ctx.font = "18px sans-serif";
    ctx.fillText(t("fullNameLabel"), col1X, 210);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 34px sans-serif";
    ctx.fillText(profile.name || (isArabic ? "لم يتم تعبئة الاسم" : "Name not filled"), col1X, 260);

    ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
    ctx.font = "18px sans-serif";
    ctx.fillText(t("phoneLabel"), col1X, 330);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 26px sans-serif";
    ctx.fillText(profile.phone || "—", col1X, 380);

    // Column 2: Age/Gender, Location
    ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
    ctx.font = "18px sans-serif";
    ctx.fillText(isArabic ? "العمر والنوع" : "Age & Gender", col2X, 210);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 26px sans-serif";
    const genderStr = profile.gender === "male" ? t("genderMale") : profile.gender === "female" ? t("genderFemale") : "—";
    const ageStr = profile.age ? `${profile.age} ${t("cardAgeSuffix")}` : "—";
    ctx.fillText(`${ageStr} • ${genderStr}`, col2X, 260);

    ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
    ctx.font = "18px sans-serif";
    ctx.fillText(t("locationLabel"), col2X, 330);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 26px sans-serif";
    ctx.fillText(profile.location || t("cardDetailsNone"), col2X, 380);

    // Column 3: Medical Notes
    ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
    ctx.font = "18px sans-serif";
    ctx.fillText(t("chronicLabel"), col3X, 210);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 22px sans-serif";
    ctx.fillText(profile.chronicDiseases || t("cardChronicNone"), col3X, 260);

    ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
    ctx.font = "18px sans-serif";
    ctx.fillText(t("medicalNotesLabel"), col3X, 330);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 18px sans-serif";
    ctx.fillText(profile.otherDetails || t("cardDetailsNone"), col3X, 380);

    // Draw barcode container at the bottom
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(80, 480, 852, 90);

    // Draw barcode pattern lines
    ctx.fillStyle = "#000000";
    let currX = 120;
    const endX = 890;
    while (currX < endX) {
      const w = [2, 4, 6, 8][Math.floor(Math.random() * 4)];
      ctx.fillRect(currX, 495, w, 60);
      currX += w + [2, 4, 6][Math.floor(Math.random() * 3)];
    }

    ctx.fillStyle = "#000000";
    ctx.font = "bold 16px monospace";
    ctx.textAlign = "center";
    ctx.fillText(`* ${cardNo} *`, 506, 575);

    // Download file
    const link = document.createElement("a");
    link.download = `Balsam_Health_ID_${profile.name ? profile.name.replace(/\s+/g, "_") : "Card"}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const hasData = profile.name || profile.phone || profile.age || profile.gender;

  return (
    <section 
      id="health-id-section" 
      className="bg-surface-container-low/40 border border-outline-variant/20 rounded-2xl p-6 md:p-8 space-y-md scroll-mt-24 transition-all duration-300"
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-headline-lg font-bold text-primary flex items-center gap-2">
            <span className="material-symbols-outlined text-[32px] text-primary">badge</span>
            {t("healthIdTitle")}
          </h2>
          <p className="text-body-sm text-on-surface-variant">
            {t("healthIdDesc")}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {hasData && (
            <>
              <button
                onClick={exportCardAsImage}
                className="bg-emerald-50 border border-emerald-200 text-emerald-800 hover:bg-emerald-100/50 font-label-md px-4 py-2 rounded-xl transition-all text-xs flex items-center gap-1 active:scale-95 shadow-sm"
              >
                <span className="material-symbols-outlined text-[16px]">download</span>
                {t("exportImage")}
              </button>
              <button
                onClick={handleReset}
                className="text-error border border-error/20 hover:bg-error/5 font-label-md px-4 py-2 rounded-xl transition-all text-xs"
              >
                {t("clearData")}
              </button>
            </>
          )}
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="bg-primary hover:bg-primary/95 text-on-primary font-medium px-5 py-2.5 rounded-xl transition-all shadow-sm flex items-center gap-1.5 active:scale-95 text-sm"
          >
            <span className="material-symbols-outlined text-[18px]">
              {isEditing ? "visibility" : "edit"}
            </span>
            {isEditing ? t("viewCard") : t("editData")}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-md items-start">
        {/* Visual ID Card Preview (Left Side) */}
        <div className="lg:col-span-6 xl:col-span-5 flex flex-col items-center justify-center space-y-4">
          <div className="w-full max-w-[420px] aspect-[1.6/1] relative rounded-2xl overflow-hidden shadow-xl border border-white/20 transition-all duration-500 group select-none hover:shadow-2xl hover:scale-[1.02] perspective-[1000px]">
            {/* Front Side Graphic */}
            <div 
              className={`absolute inset-0 bg-gradient-to-tr from-teal-900 via-primary to-teal-600 p-6 flex flex-col justify-between text-white transition-all duration-700 backface-hidden [transform-style:preserve-3d] ${
                showMedicalSide ? "[transform:rotateY(180deg)] opacity-0 pointer-events-none" : "[transform:rotateY(0deg)] opacity-100"
              }`}
            >
              {/* Overlay Pattern */}
              <div className="absolute inset-0 opacity-10 mix-blend-overlay bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white via-slate-100 to-black pointer-events-none" />
              
              {/* Card Header */}
              <div className="flex justify-between items-start z-10">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 bg-white rounded-lg flex items-center justify-center p-1 shadow-sm">
                    <img src="/logo.png" alt="Balsam" className="w-full h-auto object-contain" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xs leading-none">{locale === "ar" ? "بلسم | Balsam" : "Balsam | بلسم"}</h3>
                    <p className="text-[8px] text-white/70 tracking-widest mt-0.5">HEALTH NETWORK</p>
                  </div>
                </div>
                <div className={`flex flex-col ${locale === "ar" ? "items-end" : "items-start"}`}>
                  <span className="text-[8px] uppercase tracking-wider text-teal-200">{t("digitalCardId")}</span>
                  <span className="font-mono text-[9px] font-semibold">{cardNo}</span>
                </div>
              </div>

              {/* Card Body with holographic chip */}
              <div className="flex items-end gap-4 my-auto z-10">
                {/* Holographic Chip */}
                <div className="w-10 h-8 bg-gradient-to-br from-yellow-300 via-yellow-500 to-amber-600 rounded-md relative overflow-hidden shadow-inner flex-shrink-0 flex items-center justify-center">
                  <div className="absolute inset-0.5 border border-white/20 rounded-sm grid grid-cols-3 grid-rows-3 gap-0.5 opacity-60">
                    <div className="border-r border-b border-white/30" />
                    <div className="border-r border-b border-white/30" />
                    <div className="border-b border-white/30" />
                    <div className="border-r border-b border-white/30" />
                    <div className="border-r border-b border-white/30" />
                    <div className="border-b border-white/30" />
                    <div className="border-r border-white/30" />
                    <div className="border-r border-white/30" />
                    <div />
                  </div>
                </div>
                <div className="flex-1 space-y-1">
                  <p className="text-[9px] text-teal-200/80 leading-none">{t("fullNameLabel")}</p>
                  <p className="text-sm font-bold truncate tracking-wide min-h-[20px] max-w-[220px]">
                    {profile.name || t("fullNamePlaceholder")}
                  </p>
                </div>
              </div>

              {/* Card Footer */}
              <div className="grid grid-cols-3 gap-2 border-t border-white/10 pt-3 z-10 text-[9px]">
                <div>
                  <span className="block text-teal-200/80">{t("phoneLabel")}</span>
                  <span className="font-bold truncate block min-h-[14px]">
                    {profile.phone || "—"}
                  </span>
                </div>
                <div>
                  <span className="block text-teal-200/80">{t("ageLabel")}</span>
                  <span className="font-bold block min-h-[14px]">
                    {profile.age ? `${profile.age} ${t("cardAgeSuffix")}` : "—"}
                  </span>
                </div>
                <div>
                  <span className="block text-teal-200/80">{t("genderLabel")}</span>
                  <span className="font-bold block min-h-[14px]">
                    {profile.gender === "male" ? t("genderMale") : profile.gender === "female" ? t("genderFemale") : "—"}
                  </span>
                </div>
              </div>
            </div>

            {/* Back Side (Medical Details) */}
            <div 
              className={`absolute inset-0 bg-gradient-to-tr from-slate-900 to-teal-800 p-6 flex flex-col justify-between text-white transition-all duration-700 backface-hidden [transform-style:preserve-3d] ${
                showMedicalSide ? "[transform:rotateY(0deg)] opacity-100" : "[transform:rotateY(-180deg)] opacity-0 pointer-events-none"
              }`}
            >
              <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent pointer-events-none" />
              
              {/* Card Header Back */}
              <div className="flex justify-between items-center z-10 border-b border-white/10 pb-2">
                <span className="text-xs font-bold text-teal-300 flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px]">medical_information</span>
                  {t("medicalProfile")}
                </span>
                <span className="text-[9px] text-white/60">{t("balsamNetwork")}</span>
              </div>

              {/* Card Body Back */}
              <div className="flex-1 py-3 space-y-2 z-10 text-[10px] overflow-hidden">
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-0.5">
                    <span className="block text-teal-300/80">{t("chronicLabel")}</span>
                    <span className="font-medium truncate block max-w-[150px] min-h-[15px]" title={profile.chronicDiseases}>
                      {profile.chronicDiseases || t("cardChronicNone")}
                    </span>
                  </div>
                  <div className="space-y-0.5">
                    <span className="block text-teal-300/80">{t("locationLabel")}</span>
                    <span className="font-medium truncate block max-w-[150px] min-h-[15px]" title={profile.location}>
                      {profile.location || t("cardChronicNone")}
                    </span>
                  </div>
                </div>
                <div className="space-y-0.5">
                  <span className="block text-teal-300/80">{t("medicalNotesLabel")}</span>
                  <p className="font-medium truncate max-w-[340px] min-h-[15px]" title={profile.otherDetails}>
                    {profile.otherDetails || t("cardDetailsNone")}
                  </p>
                </div>
              </div>

              {/* Card Footer Back (QR Code / Barcode Strip) */}
              <div className="flex justify-between items-center z-10 border-t border-white/10 pt-3">
                <div className="flex items-center gap-1.5">
                  <span className="relative flex h-2 w-2">
                    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${hasData ? "bg-emerald-400" : "bg-red-400"}`} />
                    <span className={`relative inline-flex rounded-full h-2 w-2 ${hasData ? "bg-emerald-500" : "bg-red-500"}`} />
                  </span>
                  <span className="text-[9px] text-white/80">
                    {hasData ? t("cardStatusAiConnected") : t("cardStatusIncompleteShort")}
                  </span>
                </div>

                {/* Mock Barcode */}
                <div className="h-6 bg-white rounded px-1.5 py-0.5 flex gap-[1px] items-center opacity-85">
                  <div className="h-full w-[1px] bg-black" />
                  <div className="h-full w-[2px] bg-black" />
                  <div className="h-full w-[1px] bg-black" />
                  <div className="h-full w-[3px] bg-black" />
                  <div className="h-full w-[1px] bg-black" />
                  <div className="h-full w-[2px] bg-black" />
                  <div className="h-full w-[1px] bg-black" />
                  <div className="h-full w-[4px] bg-black" />
                  <div className="h-full w-[1px] bg-black" />
                  <div className="h-full w-[2px] bg-black" />
                  <div className="h-full w-[1px] bg-black" />
                </div>
              </div>
            </div>
          </div>

          {/* Toggle Sides Button */}
          <button
            onClick={() => setShowMedicalSide(!showMedicalSide)}
            className="flex items-center gap-1 bg-surface-container hover:bg-surface-container-high px-4 py-1.5 rounded-full text-xs text-on-surface-variant transition-colors border border-outline-variant/10 shadow-sm"
          >
            <span className="material-symbols-outlined text-[16px] animate-spin-slow">sync</span>
            <span>{showMedicalSide ? t("showIdSide") : t("showMedicalSide")}</span>
          </button>

          {isSaved && (
            <div className="bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs px-4 py-2 rounded-xl text-center flex items-center gap-1.5 animate-bounce">
              <span className="material-symbols-outlined text-[18px]">verified</span>
              <span>{t("savedSuccess")}</span>
            </div>
          )}
        </div>

        {/* Inputs Panel / Form (Right Side) */}
        <div className="lg:col-span-6 xl:col-span-7 bg-surface-container-lowest border border-outline-variant/30 rounded-2xl p-5 shadow-sm">
          {!isEditing ? (
            <div className="h-full flex flex-col justify-center py-6 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto text-primary">
                <span className="material-symbols-outlined text-[32px]">health_and_safety</span>
              </div>
              <div className="space-y-1 max-w-md mx-auto">
                <h4 className="font-bold text-on-surface">{t("howItWorksTitle")}</h4>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  {t("howItWorksDesc")}
                </p>
              </div>
              {hasData ? (
                <div className="pt-2">
                  <span className="inline-flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs px-4 py-2 rounded-full font-semibold">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                    </span>
                    {t("idReady")}
                  </span>
                </div>
              ) : (
                <div className="pt-2">
                  <button
                    onClick={() => setIsEditing(true)}
                    className="bg-primary/10 hover:bg-primary/15 text-primary font-bold px-6 py-2.5 rounded-xl text-xs transition-colors border border-primary/20"
                  >
                    {t("idStart")}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <form onSubmit={handleSave} className="space-y-4">
              <h3 className="font-bold text-on-surface text-base border-b border-outline-variant/20 pb-2">
                {t("editTitle")}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-on-surface-variant block">{t("fullNameLabel")}</label>
                  <input
                    type="text"
                    name="name"
                    value={profile.name || ""}
                    onChange={handleInputChange}
                    required
                    placeholder={t("fullNamePlaceholder")}
                    className="w-full border border-outline/30 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 bg-surface-container-lowest"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-on-surface-variant block">{t("phoneLabel")}</label>
                  <input
                    type="tel"
                    name="phone"
                    value={profile.phone || ""}
                    onChange={handleInputChange}
                    required
                    placeholder={t("phonePlaceholder")}
                    className="w-full border border-outline/30 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 bg-surface-container-lowest"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-on-surface-variant block">{t("ageLabel")}</label>
                  <input
                    type="number"
                    name="age"
                    value={profile.age || ""}
                    onChange={handleInputChange}
                    required
                    min="1"
                    max="120"
                    placeholder={t("agePlaceholder")}
                    className="w-full border border-outline/30 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 bg-surface-container-lowest"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-on-surface-variant block">{t("genderLabel")}</label>
                  <select
                    name="gender"
                    value={profile.gender || ""}
                    onChange={handleInputChange}
                    required
                    className="w-full border border-outline/30 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 bg-surface-container-lowest"
                  >
                    <option value="">{t("genderSelect")}</option>
                    <option value="male">{t("genderMale")}</option>
                    <option value="female">{t("genderFemale")}</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-on-surface-variant block">{t("locationLabel")}</label>
                  <input
                    type="text"
                    name="location"
                    value={profile.location || ""}
                    onChange={handleInputChange}
                    placeholder={t("locationPlaceholder")}
                    className="w-full border border-outline/30 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 bg-surface-container-lowest"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-on-surface-variant block">{t("chronicLabel")}</label>
                  <input
                    type="text"
                    name="chronicDiseases"
                    value={profile.chronicDiseases || ""}
                    onChange={handleInputChange}
                    placeholder={t("chronicPlaceholder")}
                    className="w-full border border-outline/30 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 bg-surface-container-lowest"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-on-surface-variant block">{t("medicalNotesLabel")}</label>
                <textarea
                  name="otherDetails"
                  value={profile.otherDetails || ""}
                  onChange={handleInputChange}
                  rows={2}
                  placeholder={t("medicalNotesPlaceholder")}
                  className="w-full border border-outline/30 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 bg-surface-container-lowest resize-none"
                />
              </div>

              <div className="flex gap-2 justify-end pt-2 border-t border-outline-variant/10">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="border border-outline/40 hover:bg-slate-50 text-on-surface-variant font-medium px-5 py-2 rounded-xl text-xs transition-colors"
                >
                  {t("cancel")}
                </button>
                <button
                  type="submit"
                  className="bg-primary hover:bg-primary/95 text-on-primary font-medium px-6 py-2 rounded-xl text-xs transition-all shadow-sm active:scale-95 flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-[16px]">save</span>
                  {t("save")}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
