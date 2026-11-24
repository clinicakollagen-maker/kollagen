/**
 * Lead submission. Every form on the site goes through submitLead.
 * Telegram delivery is not connected yet; until then this only confirms locally.
 */
export type Lead = {
  source: "hero" | "booking" | "callback" | "widget";
  phone: string;
  name?: string;
  procedure?: string;
  contactMethod?: string;
};

export async function submitLead(_lead: Lead): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 600));
}
