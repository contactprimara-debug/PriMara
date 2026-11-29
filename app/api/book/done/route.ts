import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { mirrorLeadToIntake } from "@/lib/intake";
import { markLeadRecorded } from "@/lib/leadPing";
import { isTestLead } from "@/lib/lead-test-markers";
import { sendLeadEmail } from "@/lib/leads";

/* Landing for the GoHighLevel "Primara strategy call" calendar (cards #947/#968). The widget redirects here after a
   confirmed booking. Nothing in the URL is trusted: we ask GoHighLevel for the newest booking on that calendar made in
   the last 10 minutes, record the lead in the Command Center, and set the pl_ok flag ONLY when a stored lead id exists,
   so /thank-you fires generate_lead + the Ads conversion exactly like the forms (never on a click or a bare visit). */
export const dynamic = "force-dynamic";
const LOC = "DhB2p5vstxVSnoI0JJah";
const CAL = "y0PNq4ONwscpLxbRtYOs";
const API = "https://services.leadconnectorhq.com";
const hdr = () => ({ Authorization: `Bearer ${(process.env.HL_TOKEN_LACO || "").trim()}`, Version: "2021-04-15", Accept: "application/json", "User-Agent": "primara-web/1.0" });

type Ev = { id: string; contactId?: string; startTime?: string; dateAdded?: string; appointmentStatus?: string; status?: string };
async function newestBooking(): Promise<Ev | null> {
  const now = Date.now();
  const q = new URLSearchParams({ locationId: LOC, calendarId: CAL, startTime: String(now - 86400000), endTime: String(now + 90 * 86400000) });
  const r = await fetch(`${API}/calendars/events?${q}`, { headers: hdr(), cache: "no-store", signal: AbortSignal.timeout(8000) });
  if (!r.ok) return null;
  const j = (await r.json()) as { events?: Ev[] };
  const fresh = (j.events ?? []).filter((e) => !/cancel|invalid/i.test(e.appointmentStatus ?? e.status ?? "") && e.dateAdded && now - Date.parse(e.dateAdded) < 10 * 60e3);
  fresh.sort((a, b) => Date.parse(b.dateAdded!) - Date.parse(a.dateAdded!));
  return fresh[0] ?? null;
}

export async function GET(req: NextRequest) {
  const to = (p: string) => NextResponse.redirect(new URL(p, "https://primara365.com"), 303);
  try {
    let ev: Ev | null = null;
    for (let i = 0; i < 4 && !ev; i++) {
      if (i) await new Promise((r) => setTimeout(r, 2000));
      ev = await newestBooking().catch(() => null);
    }
    if (!ev || !ev.contactId) return to("/thank-you"); // could not verify a booking: never claim "You are booked"
    if (cookies().get("pl_bk")?.value === ev.id) return to(`/thank-you?booked=1&t=${encodeURIComponent(ev.startTime ?? "")}`);
    const cr = await fetch(`${API}/contacts/${ev.contactId}`, { headers: hdr(), cache: "no-store", signal: AbortSignal.timeout(8000) });
    const c = ((await cr.json().catch(() => ({}))) as { contact?: Record<string, string> }).contact ?? {};
    const name = (c.contactName || [c.firstName, c.lastName].filter(Boolean).join(" ") || "").trim();
    const email = (c.email || "").trim(), phone = (c.phone || "").trim();
    const test = isTestLead({ name, email }, { header: req.headers.get("x-primara-test") });
    const when = ev.startTime ? new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", dateStyle: "full", timeStyle: "short" }).format(new Date(ev.startTime)) : "";
    const leadId = await mirrorLeadToIntake({ form: "booking", page: "homepage booking calendar", name, phone, email, best_time_to_call: when ? `${when} ET` : "", message: `Booked a 30 minute call${when ? ` for ${when} ET` : ""}`, booking_event: ev.id }, { test });
    if (!test) {
      sendLeadEmail({ tag: "booking", subject: `Call booked: ${name || email || phone}${when ? ` on ${when} ET` : ""}`, replyTo: email || undefined, text: [`Name: ${name}`, `Phone: ${phone}`, `Email: ${email}`, `When: ${when} ET`].join("\n") }).catch((e) => console.error("[book] email failed:", e));
      markLeadRecorded(leadId);
    }
    const res = to(`/thank-you?booked=1${ev.startTime ? `&t=${encodeURIComponent(ev.startTime)}` : ""}`);
    res.cookies.set("pl_bk", ev.id, { httpOnly: true, sameSite: "lax", secure: true, path: "/", maxAge: 900 });
    return res;
  } catch (e) {
    console.error("[book/done]", e);
    return to("/thank-you");
  }
}
