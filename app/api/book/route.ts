import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase";

function generateTrackingId(): string {
  return "TRK-" + Math.random().toString(36).substring(2, 9).toUpperCase();
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { patient_name, phone, age, gender, reason, clinic_id, appointment_time } = body;

    if (!patient_name || !phone || !age || !gender || !reason) {
      return NextResponse.json({ error: "جميع الحقول مطلوبة" }, { status: 400 });
    }

    const supabase = createSupabaseServerClient();
    const tracking_id = generateTrackingId();

    const { error } = await supabase.from("appointments").insert({
      tracking_id,
      patient_name,
      phone,
      age: parseInt(String(age), 10),
      gender,
      reason,
      clinic_id: clinic_id || null,
      appointment_time: appointment_time || null,
      status: "pending",
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ tracking_id });
  } catch {
    return NextResponse.json({ error: "خطأ في الخادم" }, { status: 500 });
  }
}
