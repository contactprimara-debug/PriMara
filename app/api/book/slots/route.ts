import { NextRequest, NextResponse } from "next/server";
import { freeSlots, safeTz } from "@/lib/ghl-book";

/* Open times for the home page booking picker (card #968). One small JSON answer (about 2 KB) instead of the 1 MB
   GoHighLevel widget. Edge-cached 30 s so a burst of visitors costs one GoHighLevel call. */
export const dynamic = "force-dynamic";
export async function GET(req: NextRequest) {
  const tz = safeTz(req.nextUrl.searchParams.get("tz"));
  try {
    const now = Date.now();
    const days = await freeSlots(tz, now, now + 21 * 86400000);
    return NextResponse.json({ tz, days }, { headers: { "Cache-Control": "public, s-maxage=30, stale-while-revalidate=120" } });
  } catch (e) {
    console.error("[book/slots]", e);
    return NextResponse.json({ error: "unavailable" }, { status: 502, headers: { "Cache-Control": "no-store" } });
  }
}
