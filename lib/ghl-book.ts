/* Server-side GoHighLevel booking helpers for the home page slot picker (card #968).
   Calendar "Primara strategy call" (30 min, Gio's staff user, writes Pochey). Token HL_TOKEN_LACO never leaves the server. */
export const GHL_LOC = "DhB2p5vstxVSnoI0JJah";
export const GHL_CAL = "y0PNq4ONwscpLxbRtYOs";
const API = "https://services.leadconnectorhq.com";
export const SLOT_MIN = 30;

export const ghlHdr = (version = "2021-04-15") => ({
  Authorization: `Bearer ${(process.env.HL_TOKEN_LACO || "").trim()}`,
  Version: version,
  Accept: "application/json",
  "Content-Type": "application/json",
  "User-Agent": "primara-web/1.0",
});

export function safeTz(tz: string | null | undefined): string {
  const t = (tz || "").trim();
  if (!t) return "America/New_York";
  try { new Intl.DateTimeFormat("en-US", { timeZone: t }); return t; } catch { return "America/New_York"; }
}

/** Open slots as UTC ISO instants, grouped per local day in `tz`. */
export async function freeSlots(tz: string, fromMs: number, toMs: number): Promise<{ date: string; slots: string[] }[]> {
  const q = new URLSearchParams({ startDate: String(fromMs), endDate: String(toMs), timezone: tz });
  const r = await fetch(`${API}/calendars/${GHL_CAL}/free-slots?${q}`, { headers: ghlHdr(), cache: "no-store", signal: AbortSignal.timeout(6000) });
  if (!r.ok) throw new Error(`free-slots ${r.status}`);
  const j = (await r.json()) as Record<string, { slots?: string[] }>;
  const now = Date.now();
  return Object.keys(j)
    .filter((k) => /^\d{4}-\d{2}-\d{2}$/.test(k))
    .sort()
    .map((date) => ({ date, slots: (j[date]?.slots ?? []).map((s) => new Date(s).toISOString()).filter((s) => Date.parse(s) > now) }))
    .filter((d) => d.slots.length);
}

export async function assignedUser(): Promise<string | undefined> {
  const r = await fetch(`${API}/calendars/${GHL_CAL}`, { headers: ghlHdr(), cache: "no-store", signal: AbortSignal.timeout(6000) });
  if (!r.ok) return undefined;
  const j = (await r.json()) as { calendar?: { teamMembers?: { userId?: string; isPrimary?: boolean }[] } };
  const tm = j.calendar?.teamMembers ?? [];
  return (tm.find((m) => m.isPrimary) ?? tm[0])?.userId;
}
