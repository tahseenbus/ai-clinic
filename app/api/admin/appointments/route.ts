import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const clinicId = searchParams.get("clinic_id");

    const supabase = createSupabaseServerClient();

    // Fetch appointments, clinics, and doctors in parallel
    const [appointmentsRes, clinicsRes, doctorsRes] = await Promise.all([
      supabase.from("appointments").select("*").order("appointment_time", { ascending: false }),
      supabase.from("clinics").select("id, name, specialty"),
      supabase.from("doctors").select("id, clinic_id, name, specialty"),
    ]);

    if (appointmentsRes.error) {
      return NextResponse.json({ error: appointmentsRes.error.message }, { status: 500 });
    }
    if (clinicsRes.error) {
      return NextResponse.json({ error: clinicsRes.error.message }, { status: 500 });
    }
    if (doctorsRes.error) {
      return NextResponse.json({ error: doctorsRes.error.message }, { status: 500 });
    }

    const clinics = clinicsRes.data || [];
    const doctors = doctorsRes.data || [];
    const appointments = appointmentsRes.data || [];

    // Map clinic and doctor names to appointments in-memory to avoid relationship typing errors
    const enrichedAppointments = appointments.map((apt) => {
      const clinic = clinics.find((c) => c.id === apt.clinic_id);
      const doctor = doctors.find((d) => d.id === apt.doctor_id);
      return {
        ...apt,
        clinic_name: clinic ? clinic.name : null,
        clinic_specialty: clinic ? clinic.specialty : null,
        doctor_name: doctor ? doctor.name : null,
      };
    });

    // Filter by clinic_id if requested
    const filteredAppointments = clinicId
      ? enrichedAppointments.filter((apt) => apt.clinic_id === clinicId)
      : enrichedAppointments;

    return NextResponse.json({
      appointments: filteredAppointments,
      clinics,
      doctors,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "خطأ في الخادم";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const {
      id,
      status,
      patient_name,
      phone,
      age,
      gender,
      reason,
      clinic_id,
      doctor_id,
      appointment_time,
    } = body;

    if (!id) {
      return NextResponse.json({ error: "معرف الموعد مطلوب" }, { status: 400 });
    }

    const supabase = createSupabaseServerClient();

    interface AppointmentUpdate {
      status?: string;
      patient_name?: string;
      phone?: string;
      age?: number;
      gender?: string;
      reason?: string;
      clinic_id?: string | null;
      doctor_id?: string | null;
      appointment_time?: string | null;
    }
    const updateData: AppointmentUpdate = {};
    if (status !== undefined) updateData.status = status;
    if (patient_name !== undefined) updateData.patient_name = patient_name;
    if (phone !== undefined) updateData.phone = phone;
    if (age !== undefined) updateData.age = parseInt(String(age), 10);
    if (gender !== undefined) updateData.gender = gender;
    if (reason !== undefined) updateData.reason = reason;
    if (clinic_id !== undefined) updateData.clinic_id = clinic_id || null;
    if (doctor_id !== undefined) updateData.doctor_id = doctor_id || null;
    if (appointment_time !== undefined) updateData.appointment_time = appointment_time || null;

    const { error } = await supabase
      .from("appointments")
      .update(updateData)
      .eq("id", id);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "خطأ في الخادم";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
