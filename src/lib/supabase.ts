import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Supabase client for the public site. The URL and anon key are public values
 * (RLS protects the tables), read at build time from the environment so the
 * static GitHub Pages bundle can talk to the project's Data API.
 *
 * When they are not set the app keeps working as a purely static site:
 * `src/lib/booking.ts` falls back to this browser's localStorage.
 */
const url: string | undefined = import.meta.env.VITE_SUPABASE_URL;
const anonKey: string | undefined = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase: SupabaseClient | null =
  url && anonKey ? createClient(url, anonKey, { auth: { persistSession: false } }) : null;
