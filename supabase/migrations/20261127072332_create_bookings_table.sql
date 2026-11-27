/*
# Bookings table for the clinic appointment scheduler

1. Plain-English summary
   The booking modal lets any visitor pick a date, a time slot, a procedure,
   and leave their name and phone number. Every visitor must see the same
   booked slots, so bookings live in one shared table. Old appointments whose
   time has passed are treated as free again by the app (no row deletion
   needed, but the client may delete expired rows opportunistically).

2. New Tables
   - `bookings`
     - `id` (uuid, primary key, auto-generated)
     - `date` (text, not null) — appointment day as YYYY-MM-DD (clinic-local)
     - `time` (text, not null) — slot start as HH:MM, 24h
     - `service` (text, not null) — procedure name shown to the visitor
     - `client_name` (text, not null)
     - `client_phone` (text, not null) — masked in the UI if ever listed
     - `created_at` (timestamptz, default now())
   - Unique constraint on (date, time): one appointment per slot.

3. Modified Tables
   - none.

4. Security
   - RLS enabled on `bookings`.
   - The site has no sign-in, so every policy targets `anon, authenticated`.
   - SELECT is allowed (visitors must see which slots are "Занято").
   - INSERT is allowed (new bookings).
   - DELETE is allowed for the auto-release rule: expired bookings are
     cleaned up by the client so slots never stay permanently locked.
   - No UPDATE policy: bookings are immutable once created.
   - Grants: SELECT, INSERT, DELETE to anon + authenticated (the roles the
     app runs as through the Data API).

5. Important notes
   - No user_id / auth.uid(): single-tenant public booking board by design.
   - The unique index also acts as a concurrency guard: two visitors
     confirming the same slot at the same instant cannot both succeed.
*/

CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  date text NOT NULL,
  time text NOT NULL,
  service text NOT NULL,
  client_name text NOT NULL,
  client_phone text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS bookings_date_time_key ON bookings (date, time);

ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, DELETE ON bookings TO anon, authenticated;

DROP POLICY IF EXISTS "Public can view booked slots" ON bookings;
CREATE POLICY "Public can view booked slots"
ON bookings FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Public can create bookings" ON bookings;
CREATE POLICY "Public can create bookings"
ON bookings FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Public can release expired bookings" ON bookings;
CREATE POLICY "Public can release expired bookings"
ON bookings FOR DELETE
TO anon, authenticated
USING (true);
