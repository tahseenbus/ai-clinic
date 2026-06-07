-- SQL Migration: Translate Clinics to Arabic
-- Generated dynamically from clinic_database.xlsx

UPDATE public.clinics
SET
  name = 'مركز الرشيد الطبي',
  specialty = 'أمراض القلب',
  location = 'الكرادة، بغداد',
  working_hours = 'الأحد-الخميس 08:00-16:00',
  pricing_info = 'الاستشارة 25,000 د.ع؛ تخطيط القلب 15,000 د.ع'
WHERE name = 'Al-Rasheed Medical Center';

UPDATE public.clinics
SET
  name = 'عيادة دجلة العائلية',
  specialty = 'طب عام',
  location = 'المنصور، بغداد',
  working_hours = 'السبت-الخميس 09:00-18:00',
  pricing_info = 'الاستشارة 15,000 د.ع'
WHERE name = 'Tigris Family Clinic';

UPDATE public.clinics
SET
  name = 'عيادة عشتار لطب الأسنان',
  specialty = 'طب الأسنان',
  location = 'الجادرية، بغداد',
  working_hours = 'الأحد-الجمعة 10:00-20:00',
  pricing_info = 'الفحص 20,000 د.ع؛ التنظيف 30,000 د.ع'
WHERE name = 'Ishtar Dental Care';

UPDATE public.clinics
SET
  name = 'عيادة بابل لطب الأطفال',
  specialty = 'طب الأطفال',
  location = 'زيونة، بغداد',
  working_hours = 'الأحد-الخميس 08:30-15:30',
  pricing_info = 'الاستشارة 20,000 د.ع'
WHERE name = 'Babylon Pediatrics';

UPDATE public.clinics
SET
  name = 'عيادة النهرين للجلدية والليزر',
  specialty = 'طب الجلدية',
  location = 'الحارثية، بغداد',
  working_hours = 'السبت-الأربعاء 11:00-19:00',
  pricing_info = 'الاستشارة 30,000 د.ع؛ الليزر 75,000 د.ع'
WHERE name = 'Nahrain Skin & Laser';

UPDATE public.clinics
SET
  name = 'مركز الفرات لطب العيون',
  specialty = 'طب العيون',
  location = 'اليرموك، بغداد',
  working_hours = 'الأحد-الخميس 09:00-17:00',
  pricing_info = 'الاستشارة 25,000 د.ع؛ الفحص 35,000 د.ع'
WHERE name = 'Euphrates Eye Center';

UPDATE public.clinics
SET
  name = 'عيادة الأندلس لطب العظام',
  specialty = 'طب العظام',
  location = 'الأعظمية، بغداد',
  working_hours = 'السبت-الخميس 08:00-14:00',
  pricing_info = 'الاستشارة 30,000 د.ع؛ الأشعة السينية 20,000 د.ع'
WHERE name = 'Al-Andalus Orthopedics';

UPDATE public.clinics
SET
  name = 'مركز سومر لصحة المرأة',
  specialty = 'الطب النسائي والتوليد',
  location = 'الكرادة، بغداد',
  working_hours = 'الأحد-الخميس 10:00-18:00',
  pricing_info = 'الاستشارة 30,000 د.ع؛ السونار 40,000 د.ع'
WHERE name = 'Sumer Women’s Health';

UPDATE public.clinics
SET
  name = 'عيادة بغداد للأنف والأذن والحنجرة',
  specialty = 'أنف وأذن وحنجرة',
  location = 'المنصور، بغداد',
  working_hours = 'السبت-الأربعاء 09:00-16:00',
  pricing_info = 'الاستشارة 25,000 د.ع'
WHERE name = 'Baghdad ENT Clinic';

UPDATE public.clinics
SET
  name = 'عيادة الكرخ لطب الأعصاب',
  specialty = 'طب الأعصاب',
  location = 'الكرخ، بغداد',
  working_hours = 'الأحد-الخميس 09:00-15:00',
  pricing_info = 'الاستشارة 40,000 د.ع؛ تخطيط الدماغ 60,000 د.ع'
WHERE name = 'Al-Karkh Neurology';

UPDATE public.clinics
SET
  name = 'مركز الرصافة لعلاج السكري',
  specialty = 'الغدد الصماء والسكري',
  location = 'الرصافة، بغداد',
  working_hours = 'السبت-الخميس 08:30-16:00',
  pricing_info = 'الاستشارة 30,000 د.ع؛ فحص السكر التراكمي 25,000 د.ع'
WHERE name = 'Rusafa Diabetes Center';

UPDATE public.clinics
SET
  name = 'عيادة الزيتون للطب النفسي',
  specialty = 'الطب النفسي',
  location = 'زيونة، بغداد',
  working_hours = 'الأحد-الأربعاء 11:00-19:00',
  pricing_info = 'الجلسة 50,000 د.ع'
WHERE name = 'Zaytoun Psychiatry';

UPDATE public.clinics
SET
  name = 'عيادة الوحدة لطب المسالك البولية',
  specialty = 'طب المسالك البولية',
  location = 'الوحـدة، بغداد',
  working_hours = 'الأحد-الخميس 09:00-15:30',
  pricing_info = 'الاستشارة 30,000 د.ع'
WHERE name = 'Al-Wahda Urology';

UPDATE public.clinics
SET
  name = 'عيادة بستان النخيل للجهاز الهضمي',
  specialty = 'طب الجهاز الهضمي',
  location = 'شارع فلسطين، بغداد',
  working_hours = 'السبت-الخميس 10:00-17:00',
  pricing_info = 'الاستشارة 35,000 د.ع؛ الناظور 120,000 د.ع'
WHERE name = 'Palm Grove GI Clinic';

UPDATE public.clinics
SET
  name = 'عيادة بلاد الرافدين للأمراض الصدرية',
  specialty = 'الأمراض الصدرية والتنفسية',
  location = 'الدورة، بغداد',
  working_hours = 'الأحد-الخميس 08:00-14:30',
  pricing_info = 'الاستشارة 30,000 د.ع؛ قياس وظائف الرئة 40,000 د.ع'
WHERE name = 'Mesopotamia Pulmonology';

UPDATE public.clinics
SET
  name = 'عيادة المنصور للعلاج الطبيعي',
  specialty = 'العلاج الطبيعي',
  location = 'المنصور، بغداد',
  working_hours = 'السبت-الخميس 09:00-18:00',
  pricing_info = 'الجلسة 20,000 د.ع'
WHERE name = 'Al-Mansour Physiotherapy';

UPDATE public.clinics
SET
  name = 'وحدة النيل لأمراض الكلى',
  specialty = 'طب الكلى',
  location = 'الكرادة، بغداد',
  working_hours = 'الأحد-الأربعاء 09:00-15:00',
  pricing_info = 'الاستشارة 35,000 د.ع؛ غسيل الكلى 90,000 د.ع'
WHERE name = 'Nile Nephrology Unit';

UPDATE public.clinics
SET
  name = 'عيادة الأرز لعلاج الأورام',
  specialty = 'طب الأورام',
  location = 'الجادرية، بغداد',
  working_hours = 'الأحد-الخميس 08:00-15:00',
  pricing_info = 'الاستشارة 50,000 د.ع'
WHERE name = 'Cedar Oncology Clinic';

UPDATE public.clinics
SET
  name = 'عيادة السلام لأمراض الروماتيزم والمفاصل',
  specialty = 'أمراض الروماتيزم',
  location = 'السيدية، بغداد',
  working_hours = 'السبت-الأربعاء 10:00-16:00',
  pricing_info = 'الاستشارة 35,000 د.ع'
WHERE name = 'Al-Salam Rheumatology';

UPDATE public.clinics
SET
  name = 'مركز شروق الشمس للحساسية',
  specialty = 'المناعة والحساسية',
  location = 'الحارثية، بغداد',
  working_hours = 'الأحد-الخميس 11:00-18:00',
  pricing_info = 'الاستشارة 30,000 د.ع؛ فحص الحساسية 55,000 د.ع'
WHERE name = 'Sunrise Allergy Center';

UPDATE public.clinics
SET
  name = 'استوديو النور لطب الأسنان',
  specialty = 'طب الأسنان',
  location = 'الغدير، بغداد',
  working_hours = 'السبت-الخميس 10:00-20:00',
  pricing_info = 'الفحص 18,000 د.ع؛ تبييض الأسنان 80,000 د.ع'
WHERE name = 'Al-Noor Dental Studio';

UPDATE public.clinics
SET
  name = 'عيادة دجلة لطب الأطفال',
  specialty = 'طب الأطفال',
  location = 'الكاظمية، بغداد',
  working_hours = 'الأحد-الخميس 08:30-15:00',
  pricing_info = 'الاستشارة 18,000 د.ع'
WHERE name = 'Tigris Children’s Clinic';

UPDATE public.clinics
SET
  name = 'معهد القلب الملكي',
  specialty = 'أمراض القلب',
  location = 'المنصور، بغداد',
  working_hours = 'الأحد-الخميس 09:00-17:00',
  pricing_info = 'الاستشارة 45,000 د.ع؛ فحص الإيكو 80,000 د.ع'
WHERE name = 'Royal Heart Institute';

UPDATE public.clinics
SET
  name = 'عيادة الحياة للطب العائلي',
  specialty = 'طب عام',
  location = 'البياع، بغداد',
  working_hours = 'السبت-الخميس 08:00-16:00',
  pricing_info = 'الاستشارة 12,000 د.ع'
WHERE name = 'Al-Hayat Family Practice';

UPDATE public.clinics
SET
  name = 'عيادة كريستال لطب الجلدية',
  specialty = 'طب الجلدية',
  location = 'الكرادة، بغداد',
  working_hours = 'الأحد-الأربعاء 12:00-20:00',
  pricing_info = 'الاستشارة 35,000 د.ع؛ التقشير 65,000 د.ع'
WHERE name = 'Crystal Dermatology';

