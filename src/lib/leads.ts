import { supabase } from "@/lib/supabase";

/**
 * Lead submission. Every form on the site goes through submitLead, which stores
 * the request in Supabase. Without Supabase credentials (a bare static build)
 * it only confirms locally.
 */
export type Lead = {
  source: "hero" | "booking" | "callback" | "widget";
  phone: string;
  name?: string;
  procedure?: string;
  contactMethod?: string;
};

export async function submitLead(lead: Lead): Promise<void> {
  if (!supabase) {
    await new Promise((resolve) => setTimeout(resolve, 600));
    return;
  }

  const { error } = await supabase.from("leads").insert({
    source: lead.source,
    name: lead.name ?? null,
    phone: lead.phone,
    procedure: lead.procedure ?? null,
    contact_method: lead.contactMethod ?? null,
  });

  if (error) console.error("lead not stored:", error.message);
}
