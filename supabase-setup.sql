-- =====================================================================
-- Trusted Cares Hospital: booking form upgrade (run once)
-- Supabase Dashboard → SQL Editor → paste → Run
-- =====================================================================

-- 1. New appointment columns: email, contact preference, ICD-10 symptoms, lab reports
alter table public.appointments
  add column if not exists patient_email     text,
  add column if not exists notify_via        text  default 'sms',   -- 'sms' | 'email' | 'both'
  add column if not exists symptom_codes     jsonb default '[]'::jsonb,
  add column if not exists symptom_duration  text,
  add column if not exists lab_report_paths  jsonb default '[]'::jsonb;

-- Optional: keep notify_via values clean
alter table public.appointments
  drop constraint if exists appointments_notify_via_check;
alter table public.appointments
  add constraint appointments_notify_via_check
  check (notify_via in ('sms', 'email', 'both'));

-- 2. PRIVATE storage bucket for lab reports (10 MB limit, PDF + images only)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'lab-reports', 'lab-reports', false, 10485760,
  array['application/pdf', 'image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do nothing;

-- 3. Patients (anonymous website visitors) may UPLOAD only.
--    They cannot list, view, change or delete any files.
drop policy if exists "Patients can upload lab reports" on storage.objects;
create policy "Patients can upload lab reports"
  on storage.objects for insert
  to anon
  with check (bucket_id = 'lab-reports');

-- 4. Signed-in hospital staff can view reports (e.g. from your admin dashboard).
--    Tighten this to a staff role check if non-staff accounts ever exist.
drop policy if exists "Staff can read lab reports" on storage.objects;
create policy "Staff can read lab reports"
  on storage.objects for select
  to authenticated
  using (bucket_id = 'lab-reports');

-- Handy for the SMS / email confirmation integration later:
-- select reference_number, patient_name, patient_phone, patient_email, notify_via, status
-- from public.appointments where status = 'pending' order by created_at desc;
