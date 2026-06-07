import { notFound } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase";
import Navbar from "@/components/Navbar";
import ClinicDetailsView from "@/components/ClinicDetailsView";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export async function generateMetadata({ params }: PageProps) {
  const resolvedParams = await params;
  const supabase = createSupabaseServerClient();
  const { data: clinic } = await supabase
    .from("clinics")
    .select("name, specialty")
    .eq("id", resolvedParams.id)
    .single();

  if (!clinic) {
    return {
      title: "العيادة غير موجودة | مساعد العيادة الذكي",
    };
  }

  return {
    title: `${clinic.name} - ${clinic.specialty} | مساعد العيادة الذكي`,
    description: `تفاصيل وأوقات عمل عيادة ${clinic.name}، الأطباء المختصين، موقع العيادة والاتصال السريع مع الذكاء الاصطناعي للمساعدة.`,
  };
}

export default async function ClinicPage({ params }: PageProps) {
  const resolvedParams = await params;
  const supabase = createSupabaseServerClient();

  const { data: clinic, error } = await supabase
    .from("clinics")
    .select(`
      id,
      name,
      specialty,
      location,
      working_hours,
      pricing_info,
      lat,
      lng,
      doctors (
        id,
        name,
        specialty,
        availability_schedule
      )
    `)
    .eq("id", resolvedParams.id)
    .single();

  if (error || !clinic) {
    notFound();
  }

  // Safe mapping of doctors with specific types
  interface DatabaseDoctor {
    id: string;
    name: string;
    specialty: string;
    availability_schedule: string;
  }

  const formattedClinic = {
    ...clinic,
    doctors: ((clinic.doctors as unknown as DatabaseDoctor[]) ?? []).map((d) => ({
      id: String(d.id),
      name: String(d.name),
      specialty: String(d.specialty),
      availability_schedule: String(d.availability_schedule),
    })),
  };

  return (
    <>
      <Navbar />
      <main className="pt-16 max-w-[1200px] mx-auto px-margin-mobile md:px-gutter py-lg space-y-md">
        <ClinicDetailsView clinic={formattedClinic} />
      </main>
    </>
  );
}
