"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";

export default function Navbar() {
  const pathname = usePathname();
  const { locale, toggleLocale, t } = useLanguage();

  const isActive = (href: string) => pathname === href;

  const linkClass = (href: string) =>
    isActive(href)
      ? "text-primary dark:text-primary-fixed font-bold border-b-2 border-primary dark:border-primary-fixed pb-1 font-body-md text-body-md"
      : "text-on-surface-variant dark:text-on-surface-variant hover:text-primary transition-colors font-body-md text-body-md";

  return (
    <nav className="fixed top-0 left-0 right-0 bg-surface-container-lowest dark:bg-surface-container-lowest shadow-sm h-16 z-50">
      <div className="flex justify-between items-center w-full h-full px-md max-w-container-max mx-auto">
        <div className="flex items-center gap-lg">
        <Link href="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
          <img
            src="/logo.png"
            alt="Balsam Logo"
            className="h-14 w-auto object-contain"
          />
          <span className="text-headline-md font-headline-md font-bold text-primary dark:text-primary-fixed">
            Balsam
          </span>
        </Link>
        <div className="hidden md:flex items-center gap-md">
          <Link className={linkClass("/")} href="/">
            {t("navClinics")}
          </Link>
          <Link className={linkClass("/map")} href="/map">
            {t("navMap")}
          </Link>
          <Link className={linkClass("/myhealth-ai")} href="/myhealth-ai">
            {t("navMedicalAi")}
          </Link>
          <Link className={linkClass("/#health-id-section")} href="/#health-id-section">
            {t("navHealthId")}
          </Link>
          <Link className={linkClass("/admin")} href="/admin">
            {t("navAdmin")}
          </Link>
        </div>
      </div>
      <div className="flex items-center gap-md">
        <div className="hidden lg:flex items-center bg-surface-container-low rounded-full px-4 py-2 w-64">
          <span className="material-symbols-outlined text-outline text-[20px] me-2">search</span>
          <input
            className="bg-transparent border-none focus:ring-0 text-label-md font-label-md w-full"
            placeholder={t("searchPlaceholder")}
            type="text"
          />
        </div>
        <div className="flex items-center gap-sm">
          <button
            onClick={toggleLocale}
            className="flex items-center gap-1.5 px-3 py-1.5 text-on-surface-variant hover:bg-surface-container-low rounded-full transition-all active:scale-95 duration-150 border border-outline-variant/30 font-semibold text-xs bg-surface-container-lowest shadow-sm"
            title={locale === "ar" ? "Switch to English" : "تغيير إلى العربية"}
          >
            <span className="material-symbols-outlined text-[16px]">translate</span>
            <span>{locale === "ar" ? "EN" : "عربي"}</span>
          </button>
          <button className="p-2 text-on-surface-variant hover:bg-surface-container-low rounded-full transition-colors active:scale-95 duration-150">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <button className="p-2 text-on-surface-variant hover:bg-surface-container-low rounded-full transition-colors active:scale-95 duration-150">
            <span className="material-symbols-outlined">help</span>
          </button>
          <div className="w-8 h-8 rounded-full overflow-hidden ms-2 ring-2 ring-outline-variant">
            <img
              alt="User profile avatar"
              className="w-full h-full object-cover"
              data-alt="A professional headshot of a healthcare administrator in a bright, modern medical setting. The lighting is soft and natural, emphasizing a calm and trustworthy demeanor. The background shows a clean, blurred clinical environment with soft blues and whites to match the professional healthcare AI aesthetic."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEcscWdaFFswz-6D5ty-2rwCzzuOD4ra9DKHtLogcmH9O1KnvAsDKwGiZU_kaOMwd0RZpLHJlxJNgvmAj9n8h3UOc1v7uuCC4-odkqqlee3tfiK8GUbUQnXrXFDbQSyGBiF03ffvoyD3VG-paVGsAq6iW2wnTSgPJ6l7ZqqJX6HHxEwgw0LUazilxR9G4z7DA_tAu3nmhAe-vkpflMlMJSLA_ACAwECI3aaBVf9aToNWQ9Gvy3AL6k37L6RWODbzQghFv9cWij7tc"
            />
          </div>
        </div>
      </div>
      </div>
    </nav>
  );
}
