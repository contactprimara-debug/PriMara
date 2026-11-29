import { NextRequest, NextResponse } from "next/server";
import { mirrorLeadToIntake } from "@/lib/intake";
import { markLeadRecorded } from "@/lib/leadPing";
import { isTestLead } from "@/lib/lead-test-markers";
import { sendLeadEmail } from "@/lib/leads";
import { checkPhone, checkEmail, phoneDigits } from "@/lib/contact-check";
import { GHL_CAL, GHL_LOC, SLOT_MIN, assignedUser, freeSlots, ghlHdr, safeTz } from "@/lib/ghl-book";

/* Creates the booking on the GoHighLevel "Primara strategy call" calendar (Gio, writes Pochey) from our own slot picker
   (card #968). Order: validate, confirm the slot is still open, upsert the contact, create the appointment, THEN record
   the lead and set pl_ok. The conversion flag exists only after GoHighLevel confirmed the appointment. */
export const dynamic = "force-dynamic";
const API = "https://services.leadconnectorhq.com";
const bad = (error: string, status = 400) => NextResponse.json({ ok: false, error }, { status });

export async function POST(req: NextRequest) {
  let b: Record<string, unknown>;
  try { b = (await req.json()) as Record<string, unknown>; } catch { return bad("bad_request"); }
  const str = (k: string, n = 200) => (typeof b[k] === "string" ? (b[k] as string).trim().slice(0, n) : "");
  if (str("website")) return NextResponse.json({ ok: true, url: "/thank-you" }); // honeypot: fake success, nothing recorded
  const name = str("name", 120), phoneRaw = str("phone", 40), email = str("email", 160), tz = safeTz(str("tz", 64));
  const start = Date.parse(str("start", 40));
  if (name.length < 2) return bad("name");
  if (!checkPhone(phoneRaw, true).ok) return bad("phone");
  if (email && !checkEmail(email).ok) return bad("email");
  if (!Number.isFinite(start)) return bad("slot");
  const startIso = new Date(start).toISOString();
  const phone = "+1" + phoneDigits(phoneRaw);
  try {
    // 1. the slot must still be open
    const days = await freeSlots(tz, start - 3600e3, start + 3600e3 * 26);
    if (!days.some((d) => d.slots.includes(startIso))) return bad("taken", 409);
    // 2. contact
    const parts = name.split(/\s+/);
    const cr = await fetch(`${API}/contacts/upsert`, {
      method: "POST", headers: ghlHdr("2021-07-28"), cache: "no-store", signal: AbortSignal.timeout(8000),
      body: JSON.stringify({ locationId: GHL_LOC, firstName: parts[0], lastName: parts.slice(1).join(" ") || undefined, phone, email: email || undefined, source: "primara365.com booking", tags: ["website-booking"] }),
    });
    const cj = (await cr.json().catch(() => ({}))) as { contact?: { id?: string } };
    const contactId = cj.contact?.id;
    if (!cr.ok || !contactId) { console.error("[book] contact", cr.status); return bad("contact", 502); }
    // 3. appointment
    const end = new Date(start + SLOT_MIN * 60e3).toISOString();
    const ar = await fetch(`${API}/calendars/events/appointments`, {
      method: "POST", headers: ghlHdr(), cache: "no-store", signal: AbortSignal.timeout(10000),
      body: JSON.stringify({ calendarId: GHL_CAL, locationId: GHL_LOC, contactId, startTime: startIso, endTime: end, title: `Primara strategy call: ${name}`, appointmentStatus: "confirmed", assignedUserId: await assignedUser(), ignoreDateRange: false, toNotify: true }),
    });
    const aj = (await ar.json().catch(() => ({}))) as { id?: string; message?: string };
    if (!ar.ok || !aj.id) {
      console.error("[book] appointment", ar.status, aj.message);
      const taken = [400, 409, 422].includes(ar.status);
      return bad(taken ? "taken" : "appointment", taken ? 409 : 502);
    }
    // 4. record the lead (only now that GoHighLevel confirmed the appointment)
    const test = isTestLead({ name, email }, { header: req.headers.get("x-primara-test") });
    const when = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", dateStyle: "full", timeStyle: "short" }).format(new Date(start));
    const leadId = await mirrorLeadToIntake({ form: "booking", page: "homepage booking calendar", name, phone, email, best_time_to_call: `${when} ET`, message: `Booked a 30 minute call for ${when} ET`, booking_event: aj.id }, { test });
    if (!test) {
      sendLeadEmail({ tag: "booking", subject: `Call booked: ${name} on ${when} ET`, replyTo: email || undefined, text: [`Name: ${name}`, `Phone: ${phone}`, `Email: ${email}`, `When: ${when} ET`].join("\n") }).catch((e) => console.error("[book] email failed:", e));
      markLeadRecorded(leadId);
    }
    const res = NextResponse.json({ ok: true, id: aj.id, url: `/thank-you?booked=1&t=${encodeURIComponent(startIso)}` });
    res.cookies.set("pl_bk", aj.id, { httpOnly: true, sameSite: "lax", secure: true, path: "/", maxAge: 900 });
    return res;
  } catch (e) {
    console.error("[book]", e);
    return bad("unavailable", 502);
  }
}
