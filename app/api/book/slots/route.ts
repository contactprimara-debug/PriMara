import { NextRequest, NextResponse } from "next/server";
import { freeSlots, safeTz } from "@/lib/ghl-book";

/* Open times for the home page booking picker (card #968). One small JSON answer instead of the 1 MB GoHighLevel widget.
   Round 3: the 502 was the single upstream GoHighLevel call failing (timeout / 429 / 5xx) with no retry and no memory.
   Now: 60 s in-memory cache per timezone (one GHL call per minute per warm instance), upstream retried up to 3 times
   with backoff, and if GHL is still failing the last good answer (up to 30 min old) is served instead of an error. */
export const dynamic = "force-dynamic";
export const maxDuration = 30;

type Days = Awaited<ReturnType<typeof freeSlots>>;
const cache = new Map<string, { at: number; days: Days }>();
const inflight = new Map<string, Promise<Days>>();
const FRESH_MS = 60_000, STALE_MS = 30 * 60_000;

async function fetchWithRetry(tz: string): Promise<Days> {
  let last: unknown;
  for (let i = 0; i < 3; i++) {
    try {
      const now = Date.now();
      return await freeSlots(tz, now, now + 21 * 86400000);
    } catch (e) {
      last = e;
      console.error(`[book/slots] attempt ${i + 1} failed:`, e instanceof Error ? e.message : e);
      if (i < 2) await new Promise((r) => setTimeout(r, 300 * (i + 1)));
    }
  }
  throw last;
}

export async function GET(req: NextRequest) {
  const tz = safeTz(req.nextUrl.searchParams.get("tz"));
  const hit = cache.get(tz);
  const ok = (days: Days, stale = false) =>
    NextResponse.json({ tz, days, stale }, { headers: { "Cache-Control": stale ? "no-store" : "public, s-maxage=60, stale-while-revalidate=300" } });
  if (hit && Date.now() - hit.at < FRESH_MS) return ok(hit.days);
  try {
    let p = inflight.get(tz);
    if (!p) { p = fetchWithRetry(tz).finally(() => inflight.delete(tz)); inflight.set(tz, p); }
    const days = await p;
    cache.set(tz, { at: Date.now(), days });
    return ok(days);
  } catch (e) {
    console.error("[book/slots] all retries failed", e instanceof Error ? e.message : e);
    if (hit && Date.now() - hit.at < STALE_MS) return ok(hit.days, true);
    return NextResponse.json({ error: "unavailable" }, { status: 502, headers: { "Cache-Control": "no-store" } });
  }
}
