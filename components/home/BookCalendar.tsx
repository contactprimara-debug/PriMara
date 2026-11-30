'use client';

import { useEffect, useRef, useState } from 'react';

/* Booking picker (card #968). Our own lightweight slot picker (about 2 KB of JSON) that reads open times from the
   GoHighLevel "Primara strategy call" calendar through /api/book/slots and books through /api/book. Gio's Google
   calendar (Pochey) receives the event; conversion fires on /thank-you only after the booking is confirmed
   (pl_ok cookie set server-side). The 1 MB GoHighLevel widget is kept ONLY as a fallback when the API is down, and
   never loads on a timer (WEBSITE-STANDARD 2026-11-28): only on a tap. */
const CAL_ID = 'y0PNq4ONwscpLxbRtYOs';
const SRC = `https://msgsndr.com/widget/booking/${CAL_ID}`;
type Day = { date: string; slots: string[] };
const MAX_DAYS = 14;

function fmtPhone(v: string) {
  let d = v.replace(/\D+/g, '');
  if (d.length > 10 && d[0] === '1') d = d.slice(1);
  d = d.slice(0, 10);
  if (d.length < 4) return d;
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

export default function BookCalendar() {
  const [days, setDays] = useState<Day[] | null>(null);
  const [tz, setTz] = useState('America/New_York');
  const [failed, setFailed] = useState(false);
  const [dayIx, setDayIx] = useState(0);
  const [slot, setSlot] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [fb, setFb] = useState(false);
  const [fbReady, setFbReady] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const retryRef = useRef<() => void>(() => {});

  useEffect(() => {
    let tzz = 'America/New_York';
    try { tzz = Intl.DateTimeFormat().resolvedOptions().timeZone || tzz; } catch {}
    setTz(tzz);
    const ac = new AbortController();
    /* Retry with backoff (card #968 r3): 3 attempts (0 s, 0.8 s, 2 s); only then show the call/form fallback. */
    const load = async () => {
      setFailed(false);
      for (let i = 0; i < 3; i++) {
        try {
          const r = await fetch(`/api/book/slots?tz=${encodeURIComponent(tzz)}`, { signal: ac.signal });
          if (!r.ok) throw new Error(String(r.status));
          const j = (await r.json()) as { tz?: string; days?: Day[] };
          if (!j.days) throw new Error('empty');
          if (j.tz) setTz(j.tz);
          setDays(j.days.slice(0, MAX_DAYS));
          return;
        } catch (e) {
          if ((e as { name?: string })?.name === 'AbortError') return;
          if (i < 2) await new Promise((res) => setTimeout(res, i === 0 ? 800 : 1200));
        }
      }
      setFailed(true);
    };
    retryRef.current = load;
    load();
    return () => ac.abort();
  }, []);

  const dayLabel = (iso: string) => new Intl.DateTimeFormat('en-US', { timeZone: tz, weekday: 'short', month: 'short', day: 'numeric' }).format(new Date(iso)).split(', ');
  const timeLabel = (iso: string) => new Intl.DateTimeFormat('en-US', { timeZone: tz, hour: 'numeric', minute: '2-digit' }).format(new Date(iso));
  const fullLabel = (iso: string) => new Intl.DateTimeFormat('en-US', { timeZone: tz, weekday: 'long', month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZoneName: 'short' }).format(new Date(iso));

  const pick = (s: string) => {
    setSlot(s); setErr('');
    try { (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.('event', 'cta_click', { cta_label: 'home-calendar-slot', page_path: '/' }); } catch {}
    setTimeout(() => formRef.current?.querySelector<HTMLInputElement>('input[name="name"]')?.focus({ preventScroll: true }), 60);
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy || !slot) return;
    const f = new FormData(e.currentTarget);
    const body = { start: slot, tz, name: String(f.get('name') || ''), phone: String(f.get('phone') || ''), email: String(f.get('email') || ''), website: String(f.get('website') || '') };
    if (body.name.trim().length < 2) { setErr('Please add your name.'); return; }
    if (body.phone.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '').length !== 10) { setErr('Please add a 10 digit phone number.'); return; }
    setBusy(true); setErr('');
    try {
      const r = await fetch('/api/book', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const j = (await r.json().catch(() => ({}))) as { ok?: boolean; url?: string; error?: string };
      if (r.ok && j.ok && j.url) { window.location.assign(j.url); return; }
      if (j.error === 'taken') {
        setErr('That time was just taken. Please pick another.'); setSlot(null);
        fetch(`/api/book/slots?tz=${encodeURIComponent(tz)}&_=${Date.now()}`).then((x) => x.json()).then((x: { days?: Day[] }) => x.days && setDays(x.days.slice(0, MAX_DAYS))).catch(() => {});
      } else if (j.error === 'phone' || j.error === 'name' || j.error === 'email') {
        setErr(j.error === 'phone' ? 'Please check your phone number.' : j.error === 'email' ? 'Please check your email address.' : 'Please add your name.');
      } else setErr('We could not book that just now. Please try again or call (561) 291-2681.');
    } catch { setErr('We could not book that just now. Please try again or call (561) 291-2681.'); }
    setBusy(false);
  };

  const cur = days?.[dayIx];
  return (
    <section id="book" className="rh-book" aria-label="Book a call">
      <div className="rh-wrap rh-book-grid">
        <div className="rh-book-copy">
          <p className="rh-eyebrow">Free strategy call</p>
          <h2 className="rh-h2">Pick a time. It takes 30 minutes.</h2>
          <p className="rh-body">We look at your Google profile and website first, then show you what we would fix first. A yes or a no is fine.</p>
          <ul className="rh-book-pts" aria-label="What happens on the call">
            <li>Free. No obligation.</li>
            <li>Google Meet or phone</li>
            <li>Founders only. No account managers.</li>
          </ul>
          <a className="rh-link rh-nowrap" href="tel:+15612912681" data-cta="home-calendar-call">Or call (561)&nbsp;291-2681</a>
        </div>
        <div className="rh-book-frame rh-bk" data-state={fb ? 'fb' : days ? 'ok' : failed ? 'fail' : 'load'}>
          {fb ? (
            <>
              <iframe src={SRC} title="Pick a time for a 30 minute strategy call with Primara" scrolling="auto" onLoad={() => setFbReady(true)} />
              {!fbReady && <p className="rh-bk-note" role="status">Loading open times</p>}
            </>
          ) : days && days.length ? (
            <div className="rh-bk-in">
              <div className="rh-bk-days" role="tablist" aria-label="Choose a day">
                {days.map((d, i) => {
                  const [wd, md] = dayLabel(d.slots[0]);
                  return (
                    <button key={d.date} type="button" role="tab" aria-selected={i === dayIx} className="rh-bk-day" data-on={i === dayIx ? '1' : '0'} onClick={() => { setDayIx(i); setSlot(null); setErr(''); }}>
                      <b>{wd}</b><span>{md}</span>
                    </button>
                  );
                })}
              </div>
              <div className="rh-bk-times" role="group" aria-label="Choose a time">
                {cur?.slots.map((s) => (
                  <button key={s} type="button" className="rh-bk-time" data-on={slot === s ? '1' : '0'} aria-pressed={slot === s} onClick={() => pick(s)}>{timeLabel(s)}</button>
                ))}
              </div>
              <p className="rh-bk-tz">Times shown in {tz.replace(/_/g, ' ')}</p>
              {slot ? (
                <form ref={formRef} className="rh-bk-form" onSubmit={submit} noValidate>
                  <p className="rh-bk-sel">{fullLabel(slot)}</p>
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="rh-bk-hp" />
                  <label><span>Your name</span><input name="name" autoComplete="name" required placeholder="Full name" /></label>
                  <label><span>Phone</span><input name="phone" type="tel" inputMode="tel" autoComplete="tel" required placeholder="(555) 123-4567" onChange={(e) => { e.currentTarget.value = fmtPhone(e.currentTarget.value); }} /></label>
                  <label><span>Email, for the Meet invite (optional)</span><input name="email" type="email" autoComplete="email" placeholder="you@yourpractice.com" /></label>
                  {err && <p className="rh-bk-err" role="alert">{err}</p>}
                  <button type="submit" className="rh-bk-go" disabled={busy}>{busy ? 'Booking' : 'Book this time'}</button>
                </form>
              ) : (
                <>
                  {err && <p className="rh-bk-err" role="alert">{err}</p>}
                  <p className="rh-bk-hint">Tap a time to book it.</p>
                </>
              )}
            </div>
          ) : failed || (days && !days.length) ? (
            <div className="rh-bk-fail">
              <p>{days && !days.length ? 'No open times this month.' : 'The calendar is busy right now. Call us and we will book you in.'}</p>
              <a className="rh-bk-go" href="tel:+15612912681" data-cta="home-calendar-call-fallback">Call (561)&nbsp;291-2681</a>
              {failed && <button type="button" className="rh-bk-alt" onClick={() => retryRef.current()}>Try again</button>}
              {failed && <button type="button" className="rh-bk-alt" onClick={() => setFb(true)}>Open the booking form</button>}
            </div>
          ) : (
            <div className="rh-bk-in" aria-busy="true">
              <div className="rh-bk-days" aria-hidden="true">{[0, 1, 2, 3, 4].map((k) => <span key={k} className="rh-bk-day rh-bk-sk"><b>&nbsp;</b><span>&nbsp;</span></span>)}</div>
              <div className="rh-bk-times" aria-hidden="true">{[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <span key={k} className="rh-bk-time rh-bk-sk">&nbsp;</span>)}</div>
              <p className="rh-bk-tz" role="status">Loading open times</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
