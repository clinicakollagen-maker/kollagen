/*
# Shared storage for per-specialist bookings and callback leads

1. Plain-English summary
   The booking modal already knows which doctor the visitor picked and how long
   the procedure takes, and the callback form collects a preferred contact
   channel. Both now live in Supabase so every visitor sees the same schedule
   and the clinic keeps the requests.

2. Modified Tables
   - `bookings`
     - `specialist_id` (text, not null) — which doctor's schedule the slot belongs to
     - `specialist_name` (text, not null) — name as shown in the summary
     - `duration` (integer, not null, default 30) — procedure length in minutes
     - the old unique index on (date, time) is replaced by one on
       (specialist_id, date, time): two doctors may see clients at the same hour,
       one doctor may not be double-booked.

3. New Tables
   - `leads`
     - `id` (uuid, primary key, auto-generated)
     - `source` (text, not null) — hero | booking | callback | widget
     - `name` (text, nullable)
     - `phone` (text, not null)
     - `procedure` (text, nullable)
     - `contact_method` (text, nullable) — Звонок | MAX | WhatsApp
     - `created_at` (timestamptz, default now())

4. Security
   - RLS enabled on `leads`; visitors may only INSERT (no reading other people's
     requests). `bookings` keeps its existing anon SELECT/INSERT/DELETE policies.
   - Grants: INSERT on `leads` to anon + authenticated.

5. Important notes
   - Additive and idempotent: safe to run on an existing database.
   - `duration` matters because slot blocking is interval-based (a 90-minute
     procedure occupies three 30-minute slots).
*/

ALTER TABLE bookings ADD COLUMN IF NOT EXISTS specialist_id text NOT NULL DEFAULT 'davydenko';
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS specialist_name text NOT NULL DEFAULT '';
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS duration integer NOT NULL DEFAULT 30;

ALTER TABLE bookings ALTER COLUMN specialist_id DROP DEFAULT;
ALTER TABLE bookings ALTER COLUMN specialist_name DROP DEFAULT;
ALTER TABLE bookings ALTER COLUMN duration DROP DEFAULT;

DROP INDEX IF EXISTS bookings_date_time_key;
CREATE UNIQUE INDEX IF NOT EXISTS bookings_specialist_slot_key
  ON bookings (specialist_id, date, time);

CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  source text NOT NULL,
  name text,
  phone text NOT NULL,
  procedure text,
  contact_method text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON leads TO anon, authenticated;

DROP POLICY IF EXISTS "Public can create leads" ON leads;
CREATE POLICY "Public can create leads"
ON leads FOR INSERT
TO anon, authenticated
WITH CHECK (true);
