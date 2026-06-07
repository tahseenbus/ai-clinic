import Navbar from "@/components/Navbar";
import { createSupabaseServerClient } from "@/lib/supabase";
import ClinicMapWrapper from "@/components/ClinicMapWrapper";

export default async function MapPage() {
  const supabase = createSupabaseServerClient();

  const [clinicsRes, hospitalsRes] = await Promise.all([
    supabase.from('clinics').select('id, name, specialty, lat, lng'),
    supabase.from('hospitals').select('id, name, category, average_rating, phone_number, lat, lng'),
  ]);

  return (
    <>
      <Navbar />
      <main className="pt-16 max-w-[1200px] mx-auto px-margin-mobile md:px-gutter py-lg space-y-xl">
        <section className="space-y-md">
          <div className="space-y-1 text-right" dir="rtl">
            <h2 className="font-headline-lg text-headline-lg text-primary">خريطة العيادات والمستشفيات</h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              تصفح مواقع العيادات والمستشفيات المعتمدة واحجز موعدك بسهولة.
            </p>
          </div>
          <ClinicMapWrapper
            clinics={clinicsRes.data || []}
            hospitals={hospitalsRes.data || []}
          />
        </section>
      </main>
    </>
  );
}
