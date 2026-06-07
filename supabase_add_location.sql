-- Add Location columns to clinics
ALTER TABLE public.clinics 
ADD COLUMN IF NOT EXISTS lat DOUBLE PRECISION,
ADD COLUMN IF NOT EXISTS lng DOUBLE PRECISION;

-- Update clinics with random locations in Baghdad
-- Baghdad center is approx lat 33.3152, lng 44.3661
-- This will scatter them between lat 33.25 to 33.35, and lng 44.35 to 44.45
UPDATE public.clinics
SET 
  lat = 33.25 + (random() * 0.10),
  lng = 44.35 + (random() * 0.10)
WHERE lat IS NULL OR lng IS NULL;
