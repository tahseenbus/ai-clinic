-- Run this in your Supabase SQL Editor to enable reading and updating appointments:

CREATE POLICY anon_select_appointments ON public.appointments FOR SELECT USING (true);
CREATE POLICY anon_update_appointments ON public.appointments FOR UPDATE USING (true);
