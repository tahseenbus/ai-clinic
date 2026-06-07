import { FunctionDeclaration, Type } from "@google/genai";
import { createSupabaseServerClient } from "@/lib/supabase";
import type { AppointmentInsert } from "@/types/database";

const CLINIC_SELECT = `
  id,
  name,
  specialty,
  location,
  working_hours,
  pricing_info,
  doctors (
    id,
    clinic_id,
    name,
    specialty,
    availability_schedule
  )
`;

export interface PatientData {
  patient_name: string;
  phone: string;
  age: number;
  gender: string;
  reason: string;
  clinic_id?: string;
  doctor_id?: string;
  appointment_time?: string;
}

export function generateTrackingId(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let suffix = "";
  for (let i = 0; i < 8; i++) {
    suffix += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `APT-${suffix}`;
}

export const geminiToolDeclarations: FunctionDeclaration[] = [
  {
    name: "search_clinics_and_doctors",
    description:
      "البحث عن العيادات والأطباء المتاحين. استخدمها عند سؤال المريض عن تخصص معين أو عيادة أو طبيب.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        specialty: {
          type: Type.STRING,
          description:
            "التخصص الطبي المطلوب (مثل: جلدية، أسنان، باطنية). اختياري.",
        },
      },
    },
  },
  {
    name: "check_medicine_availability",
    description:
      "التحقق من توفر دواء معين في مخزون العيادات. استخدمها عند سؤال المريض عن دواء.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        medicine_name: {
          type: Type.STRING,
          description: "اسم الدواء المطلوب التحقق منه.",
        },
      },
      required: ["medicine_name"],
    },
  },
  {
    name: "search_hospitals",
    description:
      "البحث عن المستشفيات المتاحة في بغداد. استخدمها عند سؤال المريض عن مستشفى أو مستشفى قريب أو مستشفى حكومي أو خاص.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        query: {
          type: Type.STRING,
          description: "اسم المستشفى أو تصنيفه أو منطقته. اختياري.",
        },
      },
    },
  },
  {
    name: "create_appointment",
    description:
      "إنشاء موعد جديد بعد جمع جميع بيانات المريض المطلوبة (الاسم، الهاتف، العمر، الجنس، سبب الزيارة).",
    parameters: {
      type: Type.OBJECT,
      properties: {
        patient_data: {
          type: Type.OBJECT,
          description: "بيانات المريض الكاملة لإنشاء الموعد.",
          properties: {
            patient_name: {
              type: Type.STRING,
              description: "الاسم الثلاثي للمريض.",
            },
            phone: {
              type: Type.STRING,
              description: "رقم هاتف المريض.",
            },
            age: {
              type: Type.NUMBER,
              description: "عمر المريض.",
            },
            gender: {
              type: Type.STRING,
              description: "جنس المريض.",
            },
            reason: {
              type: Type.STRING,
              description: "سبب الزيارة.",
            },
            clinic_id: {
              type: Type.STRING,
              description: "معرف العيادة (UUID) المكون من حروف وأرقام، ويجب استخراجه من نتيجة البحث السابقة. لا تضع اسم العيادة هنا.",
            },
            doctor_id: {
              type: Type.STRING,
              description: "معرف الطبيب (UUID). لا تضع اسم الطبيب.",
            },
            appointment_time: {
              type: Type.STRING,
              description: "وقت الموعد بصيغة ISO (اختياري).",
            },
          },
          required: ["patient_name", "phone", "age", "gender", "reason"],
        },
      },
      required: ["patient_data"],
    },
  },
];

function matchesSpecialty(
  text: string | null | undefined,
  specialty: string,
): boolean {
  if (!text) return false;
  return text.toLowerCase().includes(specialty.toLowerCase());
}

async function searchClinicsAndDoctors(
  specialty?: string,
): Promise<Record<string, unknown>> {
  const supabase = createSupabaseServerClient();

  const { data, error } = await supabase
    .from("clinics")
    .select(CLINIC_SELECT);

  if (error) {
    return { success: false, error: error.message, clinics: [] };
  }

  let clinics = data ?? [];

  if (specialty?.trim()) {
    const term = specialty.trim();
    clinics = clinics.filter((clinic) => {
      const clinicMatch = matchesSpecialty(clinic.specialty, term);
      const doctors = clinic.doctors ?? [];
      const doctorMatch = doctors.some((doctor: { specialty: string }) =>
        matchesSpecialty(doctor.specialty, term),
      );
      return clinicMatch || doctorMatch;
    });

    clinics = clinics.map((clinic) => ({
      ...clinic,
      doctors: (clinic.doctors ?? []).filter(
        (doctor: { specialty: string }) =>
          matchesSpecialty(doctor.specialty, term) ||
          matchesSpecialty(clinic.specialty, term),
      ),
    }));
  }

  return {
    success: true,
    count: clinics.length,
    clinics,
  };
}

async function checkMedicineAvailability(
  medicineName: string,
): Promise<Record<string, unknown>> {
  const supabase = createSupabaseServerClient();

  const { data, error } = await supabase
    .from("medicines")
    .select("medicine_name, is_available, usage_note, clinic_id")
    .ilike("medicine_name", `%${medicineName.trim()}%`);

  if (error) {
    return { success: false, error: error.message, found: false, matches: [] };
  }

  const matches = (data ?? []).map((row) => ({
    medicine_name: row.medicine_name,
    is_available: row.is_available,
    usage_note: row.usage_note,
    clinic_id: row.clinic_id,
  }));

  return {
    success: true,
    found: matches.length > 0,
    matches,
  };
}

async function createAppointment(
  patientData: PatientData,
): Promise<Record<string, unknown>> {
  const supabase = createSupabaseServerClient();
  const trackingId = generateTrackingId();

  const insertRow: AppointmentInsert = {
    tracking_id: trackingId,
    patient_name: patientData.patient_name,
    phone: patientData.phone,
    age: patientData.age,
    gender: patientData.gender,
    reason: patientData.reason,
    clinic_id: patientData.clinic_id ?? null,
    doctor_id: patientData.doctor_id ?? null,
    appointment_time: patientData.appointment_time ?? null,
    status: "pending",
  };

  const { error } = await supabase
    .from("appointments")
    .insert(insertRow);

  if (error) {
    return { success: false, error: error.message };
  }

  return {
    success: true,
    tracking_id: trackingId,
  };
}

async function searchHospitals(
  query?: string,
): Promise<Record<string, unknown>> {
  const supabase = createSupabaseServerClient();

  let queryBuilder = supabase
    .from("hospitals")
    .select("*");

  if (query && query.trim() !== "") {
    const term = `%${query.trim()}%`;
    queryBuilder = queryBuilder.or(
      `name.ilike.${term},category.ilike.${term},address.ilike.${term}`
    );
  }

  // Show highly rated hospitals first
  queryBuilder = queryBuilder.order("average_rating", { ascending: false, nullsFirst: false });

  const { data, error } = await queryBuilder;

  if (error) {
    return { success: false, error: error.message, hospitals: [] };
  }

  const hospitals = data ?? [];

  return {
    success: true,
    count: hospitals.length,
    hospitals,
  };
}


export async function executeGeminiTool(
  name: string,
  args: Record<string, unknown>,
): Promise<Record<string, unknown>> {
  switch (name) {
    case "search_clinics_and_doctors": {
      const specialty =
        typeof args.specialty === "string" ? args.specialty : undefined;
      return searchClinicsAndDoctors(specialty);
    }
    case "check_medicine_availability": {
      const medicineName = args.medicine_name;
      if (typeof medicineName !== "string" || !medicineName.trim()) {
        return {
          success: false,
          error: "medicine_name is required",
          found: false,
          matches: [],
        };
      }
      return checkMedicineAvailability(medicineName);
    }
    case "search_hospitals": {
      const query =
        typeof args.query === "string" ? args.query : undefined;
      return searchHospitals(query);
    }
    case "create_appointment": {
      const rawPatientData = args.patient_data;
      if (!rawPatientData || typeof rawPatientData !== "object") {
        return { success: false, error: "patient_data is required" };
      }
      const pd = rawPatientData as Record<string, unknown>;
      const patientData: PatientData = {
        patient_name: String(pd.patient_name ?? ""),
        phone: String(pd.phone ?? ""),
        age: Number(pd.age),
        gender: String(pd.gender ?? ""),
        reason: String(pd.reason ?? ""),
        clinic_id:
          pd.clinic_id && /^[0-9a-fA-F-]{36}$/.test(String(pd.clinic_id))
            ? String(pd.clinic_id)
            : undefined,
        doctor_id:
          pd.doctor_id && /^[0-9a-fA-F-]{36}$/.test(String(pd.doctor_id))
            ? String(pd.doctor_id)
            : undefined,
        appointment_time:
          pd.appointment_time && String(pd.appointment_time).trim() !== ""
            ? String(pd.appointment_time)
            : undefined,
      };

      if (
        !patientData.patient_name ||
        !patientData.phone ||
        Number.isNaN(patientData.age) ||
        !patientData.gender ||
        !patientData.reason
      ) {
        return {
          success: false,
          error:
            "patient_data must include patient_name, phone, age, gender, and reason",
        };
      }

      return createAppointment(patientData);
    }
    default:
      return { success: false, error: `Unknown tool: ${name}` };
  }
}
