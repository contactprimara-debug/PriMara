'use client';

import { useEffect, useRef, useState } from 'react';

/* Booking calendar (cards #947 / #968). GoHighLevel calendar "Primara strategy call" (30 min), written to Gio's Google
   calendar Pochey with conflicts read from Pochey + Pochey X Talie. When a booking is confirmed the widget redirects
   to /api/book/done, which verifies the booking against GoHighLevel, records the lead and lands on /thank-you so the
   GA4 / Ads conversion fires exactly like the forms (never on a click).
   Third-party widget rule (WEBSITE-STANDARD 2026-11-28): the iframe is never loaded on a timer. It loads only after a
   real visitor interaction (scroll, touch, pointer, key) while the section is near the screen, or on a tap. */
const CAL_ID = 'y0PNq4ONwscpLxbRtYOs';
const SRC = `https://msgsndr.com/widget/booking/${CAL_ID}`;

export default function BookCalendar() {
  const box = useRef<HTMLDivElement>(null);
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (load) return;
    let near = false, touched = false, warmed = false;
    const go = () => { if (near && touched) setLoad(true); };
    /* Warm the GHL connections on the first real touch/scroll anywhere (preconnect sets no cookies). */
    const warm = () => {
      if (warmed) return; warmed = true;
      ['https://msgsndr.com', 'https://stcdn.leadconnectorhq.com', 'https://backend.leadconnectorhq.com', 'https://fonts.gstatic.com'].forEach((h) => {
        const l = document.createElement('link'); l.rel = 'preconnect'; l.href = h; if (h.includes('gstatic')) l.crossOrigin = ''; l.setAttribute('data-ghl', '1'); document.head.appendChild(l);
      });
    };
    /* Start about 3 screens before the calendar so it is already drawn when the visitor arrives (was 400px: 12s on a throttled phone). */
    const io = new IntersectionObserver((es) => { near = es.some((e) => e.isIntersecting); go(); }, { rootMargin: '2600px 0px' });
    if (box.current) io.observe(box.current);
    const on = () => { touched = true; warm(); go(); };
    const ev = ['scroll', 'touchstart', 'pointerdown', 'keydown', 'wheel'] as const;
    ev.forEach((e) => window.addEventListener(e, on, { passive: true, once: true }));
    return () => { io.disconnect(); ev.forEach((e) => window.removeEventListener(e, on)); };
  }, [load]);

  const open = () => {
    try { (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.('event', 'cta_click', { cta_label: 'home-calendar-open', page_path: '/' }); } catch {}
    setLoad(true);
  };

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
        <div className="rh-book-frame" ref={box} data-ready={ready ? '1' : '0'}>
          {load ? (
            <iframe src={SRC} title="Pick a time for a 30 minute strategy call with Primara" scrolling="auto" onLoad={() => setReady(true)} />
          ) : null}
          {!ready && (
            <button type="button" className="rh-book-ph" onClick={open} aria-label="See open times">
              <span className="rh-skel" aria-hidden="true">
                <i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i />
              </span>
              <span className="rh-skel-t">{load ? 'Loading open times' : 'See open times'}</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
