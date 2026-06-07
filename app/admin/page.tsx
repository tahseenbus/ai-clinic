"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import * as XLSX from "xlsx";

interface Clinic {
  id: string;
  name: string;
  specialty: string;
}

interface Doctor {
  id: string;
  clinic_id: string;
  name: string;
  specialty: string;
}

interface Appointment {
  id: string;
  tracking_id: string;
  patient_name: string;
  phone: string;
  age: number;
  gender: string;
  reason: string;
  clinic_id: string | null;
  doctor_id: string | null;
  appointment_time: string | null;
  status: string;
  clinic_name: string | null;
  clinic_specialty: string | null;
  doctor_name: string | null;
}

interface Hospital {
  id: string;
  name: string;
  address: string | null;
  phone_number: string | null;
  category: string | null;
  average_rating: number | null;
  total_reviews: number | null;
  lat: number;
  lng: number;
  website: string | null;
  timings: string | null;
}

type AdminTab = "appointments" | "hospitals";

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<AdminTab>("appointments");

  // ─── Appointment State ───
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [clinics, setClinics] = useState<Clinic[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // ─── Hospital State ───
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [hospitalsLoading, setHospitalsLoading] = useState(true);
  const [hospitalsError, setHospitalsError] = useState<string | null>(null);
  const [hospitalSearch, setHospitalSearch] = useState("");
  const [hospitalCategoryFilter, setHospitalCategoryFilter] = useState("all");

  // Filter States (Appointments)
  const [selectedClinicId, setSelectedClinicId] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Edit Modal State
  const [editingAppointment, setEditingAppointment] = useState<Appointment | null>(null);
  const [editForm, setEditForm] = useState({
    patient_name: "",
    phone: "",
    age: "",
    gender: "",
    reason: "",
    clinic_id: "",
    doctor_id: "",
    appointment_time: "",
    status: "",
  });
  const [saving, setSaving] = useState(false);

  // Fetch Appointments data
  async function fetchData() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/appointments");
      if (!res.ok) {
        throw new Error("فشل في تحميل البيانات");
      }
      const data = await res.json();
      setAppointments(data.appointments || []);
      setClinics(data.clinics || []);
      setDoctors(data.doctors || []);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "حدث خطأ غير متوقع");
    } finally {
      setLoading(false);
    }
  }

  // Fetch Hospitals data
  async function fetchHospitals() {
    setHospitalsLoading(true);
    setHospitalsError(null);
    try {
      const res = await fetch("/api/admin/hospitals");
      if (!res.ok) throw new Error("فشل في تحميل بيانات المستشفيات");
      const data = await res.json();
      setHospitals(data.hospitals || []);
    } catch (err: unknown) {
      setHospitalsError(err instanceof Error ? err.message : "حدث خطأ غير متوقع");
    } finally {
      setHospitalsLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
    fetchHospitals();
  }, []);

  // ─── Appointment Filters ───
  const filteredAppointments = appointments.filter((apt) => {
    const matchesClinic = selectedClinicId === "all" || apt.clinic_id === selectedClinicId;
    const matchesStatus = statusFilter === "all" || apt.status === statusFilter;
    const matchesSearch =
      searchQuery.trim() === "" ||
      apt.patient_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.phone.includes(searchQuery) ||
      apt.tracking_id.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesClinic && matchesStatus && matchesSearch;
  });

  // Appointment Metrics
  const totalCount = filteredAppointments.length;
  const pendingCount = filteredAppointments.filter((apt) => apt.status === "pending").length;
  const confirmedCount = filteredAppointments.filter((apt) => apt.status === "confirmed").length;
  const completedCount = filteredAppointments.filter((apt) => apt.status === "completed").length;
  const cancelledCount = filteredAppointments.filter((apt) => apt.status === "cancelled").length;

  // ─── Hospital Filters ───
  const hospitalCategories = Array.from(new Set(hospitals.map((h) => h.category).filter(Boolean))) as string[];

  const filteredHospitals = hospitals.filter((h) => {
    const matchesSearch =
      hospitalSearch.trim() === "" ||
      h.name.toLowerCase().includes(hospitalSearch.toLowerCase()) ||
      (h.address && h.address.toLowerCase().includes(hospitalSearch.toLowerCase())) ||
      (h.phone_number && h.phone_number.includes(hospitalSearch));
    const matchesCategory = hospitalCategoryFilter === "all" || h.category === hospitalCategoryFilter;
    return matchesSearch && matchesCategory;
  });

  // Hospital Metrics
  const totalHospitals = hospitals.length;
  const avgRating = hospitals.filter((h) => h.average_rating).length > 0
    ? (hospitals.reduce((sum, h) => sum + (h.average_rating || 0), 0) / hospitals.filter((h) => h.average_rating).length).toFixed(1)
    : "N/A";
  const has24Hr = hospitals.filter((h) => h.timings?.includes("24")).length;
  const hasPhone = hospitals.filter((h) => h.phone_number).length;

  // ─── Edit Handlers ───
  function handleOpenEdit(apt: Appointment) {
    setEditingAppointment(apt);
    setEditForm({
      patient_name: apt.patient_name,
      phone: apt.phone,
      age: String(apt.age),
      gender: apt.gender,
      reason: apt.reason,
      clinic_id: apt.clinic_id || "",
      doctor_id: apt.doctor_id || "",
      appointment_time: apt.appointment_time
        ? new Date(apt.appointment_time).toISOString().slice(0, 16)
        : "",
      status: apt.status,
    });
  }

  function handleEditChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    setEditForm((prev) => {
      const updated = { ...prev, [name]: value };
      if (name === "clinic_id") {
        updated.doctor_id = "";
      }
      return updated;
    });
  }

  async function handleSaveEdit(e: React.FormEvent) {
    e.preventDefault();
    if (!editingAppointment) return;
    setSaving(true);

    try {
      const res = await fetch("/api/admin/appointments", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingAppointment.id,
          ...editForm,
        }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "فشل في حفظ التعديلات");
      }

      setEditingAppointment(null);
      await fetchData();
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "حدث خطأ أثناء الحفظ");
    } finally {
      setSaving(false);
    }
  }

  // Export Appointments to Excel
  function handleExportExcel() {
    const excelData = filteredAppointments.map((apt) => ({
      "رمز التتبع": apt.tracking_id,
      "اسم المريض": apt.patient_name,
      "رقم الهاتف": apt.phone,
      "العمر": apt.age,
      "الجنس": apt.gender === "male" ? "ذكر" : "أنثى",
      "العيادة": apt.clinic_name || "غير محدد",
      "الطبيب المعالج": apt.doctor_name || "غير محدد",
      "موعد الحجز": apt.appointment_time
        ? new Date(apt.appointment_time).toLocaleString("ar-IQ")
        : "غير محدد",
      "الحالة":
        apt.status === "pending"
          ? "قيد الانتظار"
          : apt.status === "confirmed"
          ? "مؤكد"
          : apt.status === "completed"
          ? "مكتمل"
          : "ملغي",
      "سبب الزيارة": apt.reason,
    }));

    const worksheet = XLSX.utils.json_to_sheet(excelData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "المواعيد");

    const maxLens = Object.keys(excelData[0] || {}).map((key) => {
      return Math.max(
        key.length,
        ...excelData.map((row: Record<string, unknown>) => String(row[key] || "").length)
      );
    });
    worksheet["!cols"] = maxLens.map((w) => ({ wch: Math.min(w + 3, 30) }));

    XLSX.writeFile(workbook, "مواعيد_العيادات.xlsx");
  }

  // Export Hospitals to Excel
  function handleExportHospitalsExcel() {
    const excelData = filteredHospitals.map((h) => ({
      "اسم المستشفى": h.name,
      "العنوان": h.address || "غير محدد",
      "رقم الهاتف": h.phone_number || "غير متوفر",
      "التصنيف": h.category || "عام",
      "التقييم": h.average_rating ?? "غير متوفر",
      "عدد التقييمات": h.total_reviews ?? 0,
      "أوقات العمل": h.timings || "غير محدد",
      "خط العرض": h.lat,
      "خط الطول": h.lng,
    }));

    const worksheet = XLSX.utils.json_to_sheet(excelData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "المستشفيات");

    const maxLens = Object.keys(excelData[0] || {}).map((key) => {
      return Math.max(
        key.length,
        ...excelData.map((row: Record<string, unknown>) => String(row[key] || "").length)
      );
    });
    worksheet["!cols"] = maxLens.map((w) => ({ wch: Math.min(w + 3, 35) }));

    XLSX.writeFile(workbook, "المستشفيات.xlsx");
  }

  const selectedClinicDoctors = doctors.filter(
    (doc) => doc.clinic_id === (editForm.clinic_id || editingAppointment?.clinic_id)
  );

  return (
    <>
      <Navbar />
      <main className="pt-16 max-w-[1200px] mx-auto px-margin-mobile md:px-gutter py-lg space-y-md" dir="rtl">

      {/* Header Panel */}
      <div className="bg-gradient-to-l from-primary via-primary/95 to-secondary text-on-primary rounded-2xl p-6 md:p-8 shadow-lg flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-display-lg text-[28px] md:text-headline-lg font-bold">لوحة الإدارة والمتابعة</h1>
          <p className="text-on-primary/80 font-body-sm text-sm">
            شاهد وإدارة حجوزات المواعيد والمستشفيات، حدث حالات المرضى، وتتبع مؤشرات الأداء.
          </p>
        </div>

        {/* Clinic Switcher (only for appointments tab) */}
        {activeTab === "appointments" && (
          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-2.5 rounded-xl flex items-center gap-3">
            <span className="material-symbols-outlined text-[20px] text-secondary-container">shield_person</span>
            <div className="flex flex-col">
              <span className="text-[10px] text-on-primary/60 font-medium leading-none">صلاحية المدير / العيادة</span>
              <select
                value={selectedClinicId}
                onChange={(e) => setSelectedClinicId(e.target.value)}
                className="bg-transparent text-sm border-none text-white focus:ring-0 p-0 font-bold cursor-pointer outline-none mt-1 min-w-[160px]"
                style={{ colorScheme: "dark" }}
              >
                <option value="all" className="text-on-surface">إدارة كافة العيادات (مسؤول عام)</option>
                {clinics.map((clinic) => (
                  <option key={clinic.id} value={clinic.id} className="text-on-surface">
                    مدير: {clinic.name} ({clinic.specialty})
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-1 bg-surface-container-low p-1 rounded-xl border border-outline-variant/30">
        <button
          onClick={() => setActiveTab("appointments")}
          className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
            activeTab === "appointments"
              ? "bg-primary text-on-primary shadow-md"
              : "text-on-surface-variant hover:bg-surface-container-lowest"
          }`}
        >
          <span className="material-symbols-outlined text-[20px]">calendar_today</span>
          المواعيد
          <span className={`text-xs px-2 py-0.5 rounded-full ${
            activeTab === "appointments" ? "bg-white/20" : "bg-outline-variant/20"
          }`}>
            {appointments.length}
          </span>
        </button>
        <button
          onClick={() => setActiveTab("hospitals")}
          className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
            activeTab === "hospitals"
              ? "bg-[#DC2626] text-white shadow-md"
              : "text-on-surface-variant hover:bg-surface-container-lowest"
          }`}
        >
          <span className="material-symbols-outlined text-[20px]">local_hospital</span>
          المستشفيات
          <span className={`text-xs px-2 py-0.5 rounded-full ${
            activeTab === "hospitals" ? "bg-white/20" : "bg-outline-variant/20"
          }`}>
            {hospitals.length}
          </span>
        </button>
      </div>

      {/* ═══════════════════════ APPOINTMENTS TAB ═══════════════════════ */}
      {activeTab === "appointments" && (
        <>
          {loading ? (
            <div className="py-20 flex flex-col items-center justify-center space-y-4">
              <div className="h-10 w-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
              <p className="text-on-surface-variant font-label-md text-sm">جاري تحميل لوحة التحكم...</p>
            </div>
          ) : error ? (
            <div className="bg-error-container/30 border border-error/20 text-error p-6 rounded-xl text-center space-y-2">
              <span className="material-symbols-outlined text-[36px]">error</span>
              <p className="font-bold">{error}</p>
              <button
                onClick={fetchData}
                className="bg-error text-on-primary px-4 py-2 rounded-lg text-sm font-medium hover:bg-error/95 transition-all"
              >
                إعادة المحاولة
              </button>
            </div>
          ) : (
            <>
              {/* Dashboard Cards / Metrics */}
              <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/30 flex items-center justify-between shadow-sm">
                  <div className="space-y-1">
                    <span className="text-xs text-on-surface-variant font-medium">إجمالي المواعيد</span>
                    <p className="text-2xl font-extrabold text-primary">{totalCount}</p>
                  </div>
                  <span className="material-symbols-outlined text-primary/20 text-[40px]">calendar_today</span>
                </div>

                <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/30 flex items-center justify-between shadow-sm">
                  <div className="space-y-1">
                    <span className="text-xs text-on-surface-variant font-medium">قيد الانتظار</span>
                    <p className="text-2xl font-extrabold text-amber-600">{pendingCount}</p>
                  </div>
                  <span className="material-symbols-outlined text-amber-500/20 text-[40px]">pending_actions</span>
                </div>

                <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/30 flex items-center justify-between shadow-sm">
                  <div className="space-y-1">
                    <span className="text-xs text-on-surface-variant font-medium">حجوزات مؤكدة</span>
                    <p className="text-2xl font-extrabold text-secondary">{confirmedCount}</p>
                  </div>
                  <span className="material-symbols-outlined text-secondary/20 text-[40px]">verified</span>
                </div>

                <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/30 flex items-center justify-between shadow-sm">
                  <div className="space-y-1">
                    <span className="text-xs text-on-surface-variant font-medium">حجوزات مكتملة</span>
                    <p className="text-2xl font-extrabold text-green-600">{completedCount}</p>
                  </div>
                  <span className="material-symbols-outlined text-green-500/20 text-[40px]">check_circle</span>
                </div>

                <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/30 flex items-center justify-between shadow-sm col-span-2 lg:col-span-1">
                  <div className="space-y-1">
                    <span className="text-xs text-on-surface-variant font-medium">حجوزات ملغية</span>
                    <p className="text-2xl font-extrabold text-error">{cancelledCount}</p>
                  </div>
                  <span className="material-symbols-outlined text-error/20 text-[40px]">cancel</span>
                </div>
              </div>

              {/* Filtering & Operations Section */}
              <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/30 flex flex-col md:flex-row gap-4 items-center justify-between shadow-sm">
                <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                  <div className="relative flex-1 md:w-64 min-w-[200px]">
                    <span className="absolute inset-y-0 right-3 flex items-center text-outline">
                      <span className="material-symbols-outlined text-[20px]">search</span>
                    </span>
                    <input
                      type="text"
                      placeholder="ابحث بالاسم، الهاتف، أو الرمز..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-3 pr-10 py-2 text-sm border border-outline-variant rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 bg-background"
                    />
                  </div>

                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="text-sm border border-outline-variant rounded-lg px-3 py-2 bg-background focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20"
                  >
                    <option value="all">كل الحالات</option>
                    <option value="pending">قيد الانتظار</option>
                    <option value="confirmed">مؤكد</option>
                    <option value="completed">مكتمل</option>
                    <option value="cancelled">ملغي</option>
                  </select>
                </div>

                <button
                  onClick={handleExportExcel}
                  disabled={filteredAppointments.length === 0}
                  className="w-full md:w-auto bg-secondary hover:bg-secondary/95 text-on-primary text-sm font-label-md px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-50"
                >
                  <span className="material-symbols-outlined text-[20px]">download</span>
                  تصدير إلى Excel
                </button>
              </div>

              {/* Appointments Table Grid */}
              <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/30 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-right text-sm">
                    <thead className="bg-surface-container-low text-on-surface-variant font-label-md text-xs border-b border-outline-variant/30">
                      <tr>
                        <th className="px-5 py-4">رمز التتبع</th>
                        <th className="px-5 py-4">المريض</th>
                        <th className="px-5 py-4">العيادة</th>
                        <th className="px-5 py-4">الطبيب المختص</th>
                        <th className="px-5 py-4">توقيت الحجز</th>
                        <th className="px-5 py-4">الحالة</th>
                        <th className="px-5 py-4 text-center">الإجراءات</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-outline-variant/20">
                      {filteredAppointments.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="px-5 py-12 text-center text-on-surface-variant">
                            لا توجد مواعيد تطابق الفلاتر المحددة حالياً.
                          </td>
                        </tr>
                      ) : (
                        filteredAppointments.map((apt) => {
                          let statusBadge = "";
                          let statusText = "";
                          switch (apt.status) {
                            case "pending":
                              statusBadge = "bg-amber-100 text-amber-800 border border-amber-200";
                              statusText = "قيد الانتظار";
                              break;
                            case "confirmed":
                              statusBadge = "bg-blue-100 text-blue-800 border border-blue-200";
                              statusText = "مؤكد";
                              break;
                            case "completed":
                              statusBadge = "bg-green-100 text-green-800 border border-green-200";
                              statusText = "مكتمل";
                              break;
                            case "cancelled":
                              statusBadge = "bg-red-100 text-red-800 border border-red-200";
                              statusText = "ملغي";
                              break;
                            default:
                              statusBadge = "bg-slate-100 text-slate-800 border border-slate-200";
                              statusText = apt.status;
                          }

                          return (
                            <tr key={apt.id} className="hover:bg-surface-container-low/30 transition-colors">
                              <td className="px-5 py-4 font-mono font-bold text-primary">{apt.tracking_id}</td>
                              <td className="px-5 py-4">
                                <div className="font-semibold text-on-surface">{apt.patient_name}</div>
                                <div className="text-xs text-on-surface-variant flex gap-2 mt-0.5">
                                  <span>الهاتف: {apt.phone}</span>
                                  <span>•</span>
                                  <span>العمر: {apt.age}</span>
                                  <span>•</span>
                                  <span>الجنس: {apt.gender === "male" ? "ذكر" : "أنثى"}</span>
                                </div>
                              </td>
                              <td className="px-5 py-4">
                                <div className="font-medium">{apt.clinic_name || "غير محدد"}</div>
                                <div className="text-xs text-on-surface-variant">{apt.clinic_specialty || "عام"}</div>
                              </td>
                              <td className="px-5 py-4 font-medium text-on-surface-variant">
                                {apt.doctor_name || (
                                  <span className="text-outline text-xs italic">لم يتم التعيين</span>
                                )}
                              </td>
                              <td className="px-5 py-4">
                                {apt.appointment_time ? (
                                  <>
                                    <div className="font-medium text-on-surface">
                                      {new Date(apt.appointment_time).toLocaleDateString("ar-IQ", {
                                        weekday: "long",
                                        month: "short",
                                        day: "numeric",
                                      })}
                                    </div>
                                    <div className="text-xs text-on-surface-variant mt-0.5">
                                      {new Date(apt.appointment_time).toLocaleTimeString("ar-IQ", {
                                        hour: "2-digit",
                                        minute: "2-digit",
                                      })}
                                    </div>
                                  </>
                                ) : (
                                  <span className="text-outline text-xs italic">غير محدد</span>
                                )}
                              </td>
                              <td className="px-5 py-4">
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusBadge}`}>
                                  {statusText}
                                </span>
                              </td>
                              <td className="px-5 py-4 text-center">
                                <button
                                  onClick={() => handleOpenEdit(apt)}
                                  className="text-primary hover:text-primary/80 font-label-md text-sm border border-primary/20 hover:bg-primary/5 px-3 py-1.5 rounded-lg transition-all"
                                >
                                  تعديل
                                </button>
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </>
      )}

      {/* ═══════════════════════ HOSPITALS TAB ═══════════════════════ */}
      {activeTab === "hospitals" && (
        <>
          {hospitalsLoading ? (
            <div className="py-20 flex flex-col items-center justify-center space-y-4">
              <div className="h-10 w-10 border-4 border-red-200 border-t-[#DC2626] rounded-full animate-spin" />
              <p className="text-on-surface-variant font-label-md text-sm">جاري تحميل بيانات المستشفيات...</p>
            </div>
          ) : hospitalsError ? (
            <div className="bg-error-container/30 border border-error/20 text-error p-6 rounded-xl text-center space-y-2">
              <span className="material-symbols-outlined text-[36px]">error</span>
              <p className="font-bold">{hospitalsError}</p>
              <button
                onClick={fetchHospitals}
                className="bg-error text-on-primary px-4 py-2 rounded-lg text-sm font-medium hover:bg-error/95 transition-all"
              >
                إعادة المحاولة
              </button>
            </div>
          ) : (
            <>
              {/* Hospital Metrics */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/30 flex items-center justify-between shadow-sm">
                  <div className="space-y-1">
                    <span className="text-xs text-on-surface-variant font-medium">إجمالي المستشفيات</span>
                    <p className="text-2xl font-extrabold text-[#DC2626]">{totalHospitals}</p>
                  </div>
                  <span className="material-symbols-outlined text-[#DC2626]/20 text-[40px]">local_hospital</span>
                </div>

                <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/30 flex items-center justify-between shadow-sm">
                  <div className="space-y-1">
                    <span className="text-xs text-on-surface-variant font-medium">متوسط التقييم</span>
                    <p className="text-2xl font-extrabold text-amber-600">{avgRating}</p>
                  </div>
                  <span className="material-symbols-outlined text-amber-500/20 text-[40px]">star</span>
                </div>

                <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/30 flex items-center justify-between shadow-sm">
                  <div className="space-y-1">
                    <span className="text-xs text-on-surface-variant font-medium">مفتوح 24 ساعة</span>
                    <p className="text-2xl font-extrabold text-green-600">{has24Hr}</p>
                  </div>
                  <span className="material-symbols-outlined text-green-500/20 text-[40px]">schedule</span>
                </div>

                <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/30 flex items-center justify-between shadow-sm">
                  <div className="space-y-1">
                    <span className="text-xs text-on-surface-variant font-medium">يتوفر رقم هاتف</span>
                    <p className="text-2xl font-extrabold text-secondary">{hasPhone}</p>
                  </div>
                  <span className="material-symbols-outlined text-secondary/20 text-[40px]">phone</span>
                </div>
              </div>

              {/* Filtering & Export */}
              <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/30 flex flex-col md:flex-row gap-4 items-center justify-between shadow-sm">
                <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                  <div className="relative flex-1 md:w-64 min-w-[200px]">
                    <span className="absolute inset-y-0 right-3 flex items-center text-outline">
                      <span className="material-symbols-outlined text-[20px]">search</span>
                    </span>
                    <input
                      type="text"
                      placeholder="ابحث بالاسم، العنوان، أو رقم الهاتف..."
                      value={hospitalSearch}
                      onChange={(e) => setHospitalSearch(e.target.value)}
                      className="w-full pl-3 pr-10 py-2 text-sm border border-outline-variant rounded-lg focus:outline-none focus:border-[#DC2626] focus:ring-1 focus:ring-[#DC2626]/20 bg-background"
                    />
                  </div>

                  <select
                    value={hospitalCategoryFilter}
                    onChange={(e) => setHospitalCategoryFilter(e.target.value)}
                    className="text-sm border border-outline-variant rounded-lg px-3 py-2 bg-background focus:outline-none focus:border-[#DC2626] focus:ring-1 focus:ring-[#DC2626]/20"
                  >
                    <option value="all">كل التصنيفات</option>
                    {hospitalCategories.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <button
                  onClick={handleExportHospitalsExcel}
                  disabled={filteredHospitals.length === 0}
                  className="w-full md:w-auto bg-[#DC2626] hover:bg-[#DC2626]/90 text-white text-sm font-label-md px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-50"
                >
                  <span className="material-symbols-outlined text-[20px]">download</span>
                  تصدير إلى Excel
                </button>
              </div>

              {/* Hospitals Table */}
              <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/30 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-right text-sm">
                    <thead className="bg-surface-container-low text-on-surface-variant font-label-md text-xs border-b border-outline-variant/30">
                      <tr>
                        <th className="px-5 py-4">اسم المستشفى</th>
                        <th className="px-5 py-4">العنوان</th>
                        <th className="px-5 py-4">التصنيف</th>
                        <th className="px-5 py-4">التقييم</th>
                        <th className="px-5 py-4">رقم الهاتف</th>
                        <th className="px-5 py-4">أوقات العمل</th>
                        <th className="px-5 py-4 text-center">الخريطة</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-outline-variant/20">
                      {filteredHospitals.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="px-5 py-12 text-center text-on-surface-variant">
                            لا توجد مستشفيات تطابق عوامل التصفية المحددة.
                          </td>
                        </tr>
                      ) : (
                        filteredHospitals.map((h) => (
                          <tr key={h.id} className="hover:bg-surface-container-low/30 transition-colors">
                            <td className="px-5 py-4">
                              <div className="font-semibold text-on-surface max-w-[250px]">{h.name}</div>
                              {h.website && (
                                <a
                                  href={h.website}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-[11px] text-primary hover:underline"
                                >
                                  الموقع الإلكتروني ↗
                                </a>
                              )}
                            </td>
                            <td className="px-5 py-4 text-on-surface-variant text-xs max-w-[200px]">
                              {h.address || <span className="text-outline italic">غير محدد</span>}
                            </td>
                            <td className="px-5 py-4">
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-50 text-red-700 border border-red-200">
                                {h.category || "مستشفى"}
                              </span>
                            </td>
                            <td className="px-5 py-4">
                              {h.average_rating ? (
                                <div className="flex items-center gap-1.5">
                                  <span className="text-amber-500 text-sm">⭐</span>
                                  <span className="font-bold text-on-surface">{h.average_rating}</span>
                                  {h.total_reviews != null && (
                                    <span className="text-[10px] text-on-surface-variant">({h.total_reviews})</span>
                                  )}
                                </div>
                              ) : (
                                <span className="text-outline text-xs italic">غير متوفر</span>
                              )}
                            </td>
                            <td className="px-5 py-4 font-medium">
                              {h.phone_number ? (
                                <a
                                  href={`tel:${h.phone_number.replace(/\s/g, "")}`}
                                  className="text-primary hover:underline text-xs"
                                >
                                  {h.phone_number}
                                </a>
                              ) : (
                                <span className="text-outline text-xs italic">غير متوفر</span>
                              )}
                            </td>
                            <td className="px-5 py-4">
                              {h.timings ? (
                                <span className="text-xs text-green-700 bg-green-50 px-2 py-0.5 rounded-full font-medium">
                                  {h.timings}
                                </span>
                              ) : (
                                <span className="text-outline text-xs italic">غير محدد</span>
                              )}
                            </td>
                            <td className="px-5 py-4 text-center">
                              <a
                                href={`https://www.google.com/maps?q=${h.lat},${h.lng}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#DC2626] hover:text-[#DC2626]/80 font-label-md text-sm border border-[#DC2626]/20 hover:bg-[#DC2626]/5 px-3 py-1.5 rounded-lg transition-all inline-flex items-center gap-1"
                              >
                                <span className="material-symbols-outlined text-[16px]">map</span>
                                عرض
                              </a>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </>
      )}

      {/* Edit Drawer / Modal overlay (Appointments only) */}
      {editingAppointment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-surface-container-lowest rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200 border border-outline-variant/30">
            {/* Modal Header */}
            <div className="bg-gradient-to-l from-primary to-primary-container p-5 flex items-start justify-between text-on-primary">
              <div>
                <h3 className="font-bold text-lg">تعديل تفاصيل الحجز</h3>
                <p className="text-xs text-on-primary/70 mt-1">رمز التتبع: {editingAppointment.tracking_id}</p>
              </div>
              <button
                onClick={() => setEditingAppointment(null)}
                className="text-on-primary/70 hover:text-on-primary transition-colors p-1 rounded-full hover:bg-white/10"
              >
                <span className="material-symbols-outlined text-[22px]">close</span>
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSaveEdit} className="p-5 space-y-4 max-h-[75vh] overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-on-surface-variant">الاسم الثلاثي</label>
                  <input
                    name="patient_name"
                    value={editForm.patient_name}
                    onChange={handleEditChange}
                    required
                    className="w-full border border-outline-variant rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 bg-background text-on-surface"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-on-surface-variant">رقم الهاتف</label>
                  <input
                    name="phone"
                    value={editForm.phone}
                    onChange={handleEditChange}
                    required
                    className="w-full border border-outline-variant rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 bg-background text-on-surface"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-on-surface-variant">العمر</label>
                  <input
                    name="age"
                    type="number"
                    value={editForm.age}
                    onChange={handleEditChange}
                    required
                    className="w-full border border-outline-variant rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 bg-background text-on-surface"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-on-surface-variant">الجنس</label>
                  <select
                    name="gender"
                    value={editForm.gender}
                    onChange={handleEditChange}
                    required
                    className="w-full border border-outline-variant rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 bg-background text-on-surface"
                  >
                    <option value="male">ذكر</option>
                    <option value="female">أنثى</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-on-surface-variant">العيادة المحال إليها</label>
                  <select
                    name="clinic_id"
                    value={editForm.clinic_id}
                    onChange={handleEditChange}
                    className="w-full border border-outline-variant rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 bg-background text-on-surface"
                  >
                    <option value="">غير محدد</option>
                    {clinics.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-on-surface-variant">الطبيب المعالج</label>
                  <select
                    name="doctor_id"
                    value={editForm.doctor_id}
                    onChange={handleEditChange}
                    disabled={!editForm.clinic_id}
                    className="w-full border border-outline-variant rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 bg-background text-on-surface disabled:opacity-50"
                  >
                    <option value="">غير محدد</option>
                    {selectedClinicDoctors.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name} ({d.specialty})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-on-surface-variant">توقيت الحجز</label>
                  <input
                    name="appointment_time"
                    type="datetime-local"
                    value={editForm.appointment_time}
                    onChange={handleEditChange}
                    className="w-full border border-outline-variant rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 bg-background text-on-surface"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-on-surface-variant">حالة الموعد</label>
                  <select
                    name="status"
                    value={editForm.status}
                    onChange={handleEditChange}
                    className="w-full border border-outline-variant rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 bg-background text-on-surface"
                  >
                    <option value="pending">قيد الانتظار</option>
                    <option value="confirmed">مؤكد</option>
                    <option value="completed">مكتمل</option>
                    <option value="cancelled">ملغي</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-on-surface-variant">سبب الزيارة / الأعراض</label>
                <textarea
                  name="reason"
                  rows={3}
                  value={editForm.reason}
                  onChange={handleEditChange}
                  required
                  className="w-full border border-outline-variant rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 bg-background text-on-surface resize-none"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-3 border-t border-outline-variant/30">
                <button
                  type="button"
                  onClick={() => setEditingAppointment(null)}
                  className="flex-1 border border-outline-variant text-on-surface hover:bg-surface-container-low px-4 py-2.5 rounded-xl text-sm font-medium transition-colors"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 bg-primary text-on-primary hover:bg-primary/95 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
                >
                  {saving ? (
                    <>
                      <span className="h-4 w-4 border-2 border-on-primary/30 border-t-on-primary rounded-full animate-spin" />
                      جاري الحفظ...
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-[18px]">save</span>
                      حفظ التغييرات
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      </main>
    </>
  );
}
