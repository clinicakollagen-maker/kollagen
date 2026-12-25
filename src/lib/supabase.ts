import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Supabase client for the public site. The URL and the publishable key are
 * public values (RLS protects the tables), read at build time from the
 * environment so the static GitHub Pages bundle can talk to the project's
 * Data API.
 *
 * `VITE_SUPABASE_PUBLISHABLE_KEY` is the current key format; the older
 * `VITE_SUPABASE_ANON_KEY` name is still accepted.
 *
 * When they are not set the app keeps working as a purely static site:
 * `src/lib/booking.ts` falls back to this browser's localStorage.
 */
// Bracket access: `vite/client` types `import.meta.env` as an index signature.
const url: string | undefined = import.meta.env["VITE_SUPABASE_URL"];
const publicKey: string | undefined =
  import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"] ?? import.meta.env["VITE_SUPABASE_ANON_KEY"];

export const supabase: SupabaseClient | null =
  url && publicKey ? createClient(url, publicKey, { auth: { persistSession: false } }) : null;
