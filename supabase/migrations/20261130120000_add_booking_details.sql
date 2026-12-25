/*
# Booking details: weekday and client comment

1. Plain-English summary
   The booking form now also records the weekday of the appointment and an
   optional client comment, and both are shown in the Telegram notification.
   Existing rows stay valid: the new columns are nullable.

2. Modified Tables
   - `bookings`
     - `day_of_week` (text, nullable) — Russian weekday of `date`, e.g. "Пятница"
     - `comment` (text, nullable) — free-form note from the client

3. Security
   - No policy or grant changes: the existing table-level grants for
     anon/authenticated already cover the new columns.

4. Important notes
   - Additive and idempotent: safe to run on an existing database.
*/

ALTER TABLE bookings ADD COLUMN IF NOT EXISTS day_of_week text;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS comment text;
