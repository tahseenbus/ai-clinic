-- Supabase schema for AI Clinic Assistant Phase 1
-- Copy and paste into Supabase SQL editor.

-- UUID generator extension (Supabase supports pgcrypto by default).
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Clinics table
CREATE TABLE IF NOT EXISTS public.clinics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  specialty text NOT NULL,
  location text NOT NULL,
  working_hours text NOT NULL,
  pricing_info text NOT NULL
);

-- Doctors table
CREATE TABLE IF NOT EXISTS public.doctors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  clinic_id uuid NOT NULL REFERENCES public.clinics(id) ON DELETE CASCADE,
  name text NOT NULL,
  specialty text NOT NULL,
  availability_schedule text NOT NULL
);

-- Medicines table
CREATE TABLE IF NOT EXISTS public.medicines (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  clinic_id uuid NOT NULL REFERENCES public.clinics(id) ON DELETE CASCADE,
  medicine_name text NOT NULL,
  is_available boolean NOT NULL DEFAULT false,
  usage_note text NOT NULL
);

-- Appointments table
CREATE TABLE IF NOT EXISTS public.appointments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tracking_id text NOT NULL UNIQUE,
  patient_name text NOT NULL,
  phone text NOT NULL,
  age integer NOT NULL,
  gender text NOT NULL,
  reason text NOT NULL,
  clinic_id uuid NULL REFERENCES public.clinics(id),
  doctor_id uuid NULL REFERENCES public.doctors(id),
  appointment_time timestamptz NULL,
  status text NOT NULL DEFAULT 'pending'
);

-- Optional: row-level security policies for public/anon access.
-- These are suitable for the Phase 1 demo using the anonymous Supabase client.
ALTER TABLE public.clinics ENABLE ROW LEVEL SECURITY;
CREATE POLICY anon_select_clinics ON public.clinics FOR SELECT USING (true);

ALTER TABLE public.doctors ENABLE ROW LEVEL SECURITY;
CREATE POLICY anon_select_doctors ON public.doctors FOR SELECT USING (true);

ALTER TABLE public.medicines ENABLE ROW LEVEL SECURITY;
CREATE POLICY anon_select_medicines ON public.medicines FOR SELECT USING (true);

ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;
CREATE POLICY anon_insert_appointments ON public.appointments FOR INSERT WITH CHECK (true);
CREATE POLICY anon_select_appointments ON public.appointments FOR SELECT USING (true);
CREATE POLICY anon_update_appointments ON public.appointments FOR UPDATE USING (true);

-- Sample static values for development and initial testing.
-- You can remove or replace these rows after importing.

INSERT INTO public.clinics (name, specialty, location, working_hours, pricing_info) VALUES
('Al-Rasheed Medical Center', 'Cardiology', 'Karrada, Baghdad', 'Sun-Thu 08:00-16:00', 'Consultation 25,000 IQD; ECG 15,000 IQD'),
('Tigris Family Clinic', 'General Practice', 'Mansour, Baghdad', 'Sat-Thu 09:00-18:00', 'Consultation 15,000 IQD'),
('Ishtar Dental Care', 'Dentistry', 'Jadriya, Baghdad', 'Sun-Fri 10:00-20:00', 'Checkup 20,000 IQD; Cleaning 30,000 IQD'),
('Babylon Pediatrics', 'Pediatrics', 'Zayouna, Baghdad', 'Sun-Thu 08:30-15:30', 'Consultation 20,000 IQD'),
('Nahrain Skin & Laser', 'Dermatology', 'Harthiya, Baghdad', 'Sat-Wed 11:00-19:00', 'Consultation 30,000 IQD; Laser 75,000 IQD'),
('Euphrates Eye Center', 'Ophthalmology', 'Yarmouk, Baghdad', 'Sun-Thu 09:00-17:00', 'Consultation 25,000 IQD; Exam 35,000 IQD'),
('Al-Andalus Orthopedics', 'Orthopedics', 'Adhamiya, Baghdad', 'Sat-Thu 08:00-14:00', 'Consultation 30,000 IQD; X-ray 20,000 IQD'),
('Sumer Women’s Health', 'Gynecology', 'Karrada, Baghdad', 'Sun-Thu 10:00-18:00', 'Consultation 30,000 IQD; Ultrasound 40,000 IQD'),
('Baghdad ENT Clinic', 'ENT', 'Mansour, Baghdad', 'Sat-Wed 09:00-16:00', 'Consultation 25,000 IQD'),
('Al-Karkh Neurology', 'Neurology', 'Karkh, Baghdad', 'Sun-Thu 09:00-15:00', 'Consultation 40,000 IQD; EEG 60,000 IQD'),
('Rusafa Diabetes Center', 'Endocrinology', 'Rusafa, Baghdad', 'Sat-Thu 08:30-16:00', 'Consultation 30,000 IQD; HbA1c 25,000 IQD'),
('Zaytoun Psychiatry', 'Psychiatry', 'Zayouna, Baghdad', 'Sun-Wed 11:00-19:00', 'Session 50,000 IQD'),
('Al-Wahda Urology', 'Urology', 'Wahda, Baghdad', 'Sun-Thu 09:00-15:30', 'Consultation 30,000 IQD'),
('Palm Grove GI Clinic', 'Gastroenterology', 'Palestine St, Baghdad', 'Sat-Thu 10:00-17:00', 'Consultation 35,000 IQD; Endoscopy 120,000 IQD'),
('Mesopotamia Pulmonology', 'Pulmonology', 'Dora, Baghdad', 'Sun-Thu 08:00-14:30', 'Consultation 30,000 IQD; Spirometry 40,000 IQD'),
('Al-Mansour Physiotherapy', 'Physiotherapy', 'Mansour, Baghdad', 'Sat-Thu 09:00-18:00', 'Session 20,000 IQD'),
('Nile Nephrology Unit', 'Nephrology', 'Karrada, Baghdad', 'Sun-Wed 09:00-15:00', 'Consultation 35,000 IQD; Dialysis 90,000 IQD'),
('Cedar Oncology Clinic', 'Oncology', 'Jadriya, Baghdad', 'Sun-Thu 08:00-15:00', 'Consultation 50,000 IQD'),
('Al-Salam Rheumatology', 'Rheumatology', 'Saidiya, Baghdad', 'Sat-Wed 10:00-16:00', 'Consultation 35,000 IQD'),
('Sunrise Allergy Center', 'Immunology', 'Harthiya, Baghdad', 'Sun-Thu 11:00-18:00', 'Consultation 30,000 IQD; Panel 55,000 IQD'),
('Al-Noor Dental Studio', 'Dentistry', 'Ghadeer, Baghdad', 'Sat-Thu 10:00-20:00', 'Checkup 18,000 IQD; Whitening 80,000 IQD'),
('Tigris Children’s Clinic', 'Pediatrics', 'Kadhimiya, Baghdad', 'Sun-Thu 08:30-15:00', 'Consultation 18,000 IQD'),
('Royal Heart Institute', 'Cardiology', 'Mansour, Baghdad', 'Sun-Thu 09:00-17:00', 'Consultation 45,000 IQD; Echo 80,000 IQD'),
('Al-Hayat Family Practice', 'General Practice', 'Bayaa, Baghdad', 'Sat-Thu 08:00-16:00', 'Consultation 12,000 IQD'),
('Crystal Dermatology', 'Dermatology', 'Karrada, Baghdad', 'Sun-Wed 12:00-20:00', 'Consultation 35,000 IQD; Peel 65,000 IQD');

INSERT INTO public.doctors (clinic_id, name, specialty, availability_schedule) VALUES
((SELECT id FROM public.clinics WHERE name = 'Al-Rasheed Medical Center'), 'Dr. Layla Hassan', 'Cardiology', 'Sun, Tue, Thu 11:00-18:00'),
((SELECT id FROM public.clinics WHERE name = 'Tigris Family Clinic'), 'Dr. Omar Faruq', 'General Practice', 'Mon, Wed 09:00-14:00'),
((SELECT id FROM public.clinics WHERE name = 'Ishtar Dental Care'), 'Dr. Sara Ibrahim', 'Dentistry', 'Sun, Tue, Thu 12:00-17:00'),
((SELECT id FROM public.clinics WHERE name = 'Babylon Pediatrics'), 'Dr. Yusuf Karim', 'Pediatrics', 'Sat, Mon, Wed 10:00-16:00'),
((SELECT id FROM public.clinics WHERE name = 'Nahrain Skin & Laser'), 'Dr. Noor Abbas', 'Dermatology', 'Sat, Mon, Wed 08:30-13:00'),
((SELECT id FROM public.clinics WHERE name = 'Euphrates Eye Center'), 'Dr. Hala Mahmoud', 'Ophthalmology', 'Sun, Tue, Thu 12:00-17:00'),
((SELECT id FROM public.clinics WHERE name = 'Al-Andalus Orthopedics'), 'Dr. Ali Jasim', 'Orthopedics', 'Sun, Tue, Thu 09:00-14:00'),
((SELECT id FROM public.clinics WHERE name = 'Sumer Women’s Health'), 'Dr. Zaid Saleh', 'Gynecology', 'Sat, Mon, Wed 08:30-13:00'),
((SELECT id FROM public.clinics WHERE name = 'Baghdad ENT Clinic'), 'Dr. Rana Adel', 'ENT', 'Sun, Mon, Wed 10:00-16:00'),
((SELECT id FROM public.clinics WHERE name = 'Al-Karkh Neurology'), 'Dr. Hadeel Qasim', 'Neurology', 'Sat, Mon, Wed 11:00-18:00'),
((SELECT id FROM public.clinics WHERE name = 'Rusafa Diabetes Center'), 'Dr. Mustafa Rashid', 'Endocrinology', 'Sun-Wed 11:00-18:00'),
((SELECT id FROM public.clinics WHERE name = 'Zaytoun Psychiatry'), 'Dr. Aya Najjar', 'Psychiatry', 'Sun-Wed 11:00-18:00'),
((SELECT id FROM public.clinics WHERE name = 'Al-Wahda Urology'), 'Dr. Karim Sami', 'Urology', 'Sat-Thu 10:00-16:00'),
((SELECT id FROM public.clinics WHERE name = 'Palm Grove GI Clinic'), 'Dr. Dina Hadi', 'Gastroenterology', 'Sat, Mon, Wed 11:00-18:00'),
((SELECT id FROM public.clinics WHERE name = 'Mesopotamia Pulmonology'), 'Dr. Salam Khalil', 'Pulmonology', 'Mon, Wed 08:30-13:00'),
((SELECT id FROM public.clinics WHERE name = 'Al-Mansour Physiotherapy'), 'Dr. Maha Aziz', 'Physiotherapy', 'Mon, Wed 11:00-18:00'),
((SELECT id FROM public.clinics WHERE name = 'Nile Nephrology Unit'), 'Dr. Tariq Younis', 'Nephrology', 'Sat-Thu 10:00-16:00'),
((SELECT id FROM public.clinics WHERE name = 'Cedar Oncology Clinic'), 'Dr. Reem Mahdi', 'Oncology', 'Mon, Wed 10:00-16:00'),
((SELECT id FROM public.clinics WHERE name = 'Al-Salam Rheumatology'), 'Dr. Bilal Talib', 'Rheumatology', 'Sun-Wed 10:00-16:00'),
((SELECT id FROM public.clinics WHERE name = 'Sunrise Allergy Center'), 'Dr. Suha Saeed', 'Immunology', 'Sun, Tue, Thu 11:00-18:00'),
((SELECT id FROM public.clinics WHERE name = 'Al-Noor Dental Studio'), 'Dr. Firas Khudair', 'Dentistry', 'Sun, Mon, Wed 12:00-17:00'),
((SELECT id FROM public.clinics WHERE name = 'Tigris Children’s Clinic'), 'Dr. Lina Jabbar', 'Pediatrics', 'Sat-Thu 12:00-17:00'),
((SELECT id FROM public.clinics WHERE name = 'Royal Heart Institute'), 'Dr. Wissam Razzaq', 'Cardiology', 'Sun, Tue, Thu 09:00-14:00'),
((SELECT id FROM public.clinics WHERE name = 'Al-Hayat Family Practice'), 'Dr. Nadia Naji', 'General Practice', 'Sun, Mon, Wed 11:00-18:00'),
((SELECT id FROM public.clinics WHERE name = 'Crystal Dermatology'), 'Dr. Hashim Fahmi', 'Dermatology', 'Sun, Tue, Thu 12:00-17:00');

INSERT INTO public.medicines (clinic_id, medicine_name, is_available, usage_note) VALUES
((SELECT id FROM public.clinics WHERE name = 'Al-Rasheed Medical Center'), 'Atorvastatin 20mg', true, 'Once daily at night for cholesterol'),
((SELECT id FROM public.clinics WHERE name = 'Tigris Family Clinic'), 'Aspirin 81mg', true, 'Once daily after food'),
((SELECT id FROM public.clinics WHERE name = 'Ishtar Dental Care'), 'Paracetamol 500mg', true, '1-2 tablets every 6 hours as needed'),
((SELECT id FROM public.clinics WHERE name = 'Babylon Pediatrics'), 'Amoxicillin 500mg', false, 'Three times daily; out of stock'),
((SELECT id FROM public.clinics WHERE name = 'Nahrain Skin & Laser'), 'Ibuprofen syrup', true, '5ml every 8 hours for children'),
((SELECT id FROM public.clinics WHERE name = 'Euphrates Eye Center'), 'Hydrocortisone 1% cream', true, 'Apply thin layer twice daily'),
((SELECT id FROM public.clinics WHERE name = 'Al-Andalus Orthopedics'), 'Metformin 850mg', true, 'Twice daily with meals'),
((SELECT id FROM public.clinics WHERE name = 'Sumer Women’s Health'), 'Amlodipine 5mg', true, 'Once daily in the morning'),
((SELECT id FROM public.clinics WHERE name = 'Baghdad ENT Clinic'), 'Omeprazole 20mg', true, 'Once daily before breakfast'),
((SELECT id FROM public.clinics WHERE name = 'Al-Karkh Neurology'), 'Cetirizine 10mg', true, 'Once daily for allergy'),
((SELECT id FROM public.clinics WHERE name = 'Rusafa Diabetes Center'), 'Salbutamol inhaler', true, '2 puffs as needed for wheeze'),
((SELECT id FROM public.clinics WHERE name = 'Zaytoun Psychiatry'), 'Azithromycin 500mg', false, 'Once daily for 3 days; restocking'),
((SELECT id FROM public.clinics WHERE name = 'Al-Wahda Urology'), 'Losartan 50mg', true, 'Once daily for blood pressure'),
((SELECT id FROM public.clinics WHERE name = 'Palm Grove GI Clinic'), 'Diclofenac gel', true, 'Apply to affected joint 2-3x daily'),
((SELECT id FROM public.clinics WHERE name = 'Mesopotamia Pulmonology'), 'Insulin glargine', true, 'Inject once daily at night'),
((SELECT id FROM public.clinics WHERE name = 'Al-Mansour Physiotherapy'), 'Prednisolone 5mg', true, 'As directed; taper gradually'),
((SELECT id FROM public.clinics WHERE name = 'Nile Nephrology Unit'), 'Ciprofloxacin 500mg', true, 'Twice daily for UTI'),
((SELECT id FROM public.clinics WHERE name = 'Cedar Oncology Clinic'), 'Loratadine 10mg', true, 'Once daily for allergic rhinitis'),
((SELECT id FROM public.clinics WHERE name = 'Al-Salam Rheumatology'), 'Pantoprazole 40mg', false, 'Once daily; temporarily unavailable'),
((SELECT id FROM public.clinics WHERE name = 'Sunrise Allergy Center'), 'Vitamin D3 5000IU', true, 'Once weekly supplement'),
((SELECT id FROM public.clinics WHERE name = 'Al-Noor Dental Studio'), 'Clotrimazole cream', true, 'Apply twice daily to skin'),
((SELECT id FROM public.clinics WHERE name = 'Tigris Children’s Clinic'), 'Levothyroxine 50mcg', true, 'Once daily on empty stomach'),
((SELECT id FROM public.clinics WHERE name = 'Royal Heart Institute'), 'Montelukast 10mg', true, 'Once daily at night for asthma'),
((SELECT id FROM public.clinics WHERE name = 'Al-Hayat Family Practice'), 'Folic acid 5mg', true, 'Once daily, prenatal'),
((SELECT id FROM public.clinics WHERE name = 'Crystal Dermatology'), 'Tramadol 50mg', false, 'For moderate pain; controlled stock');
