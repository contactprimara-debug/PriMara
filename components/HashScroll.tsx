'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/* ── HashScroll ────────────────────────────────────────────────────────────
   Every #anchor CTA on the site (hero → /contact#contact-form, work teaser →
   /work#ghalo, package pages → #inquire, contact page's own "Send a
   Message" button → #contact-form) previously landed with an instant browser
   jump — jarring next to Lenis's eased scroll everywhere else on the site.

   This intercepts both cases and replays them as a Lenis-eased glide:
     1. Arriving at a page with a #hash already in the URL (cross-page nav —
        the browser/Next.js router jumps instantly before we can react, so we
        reset to top first and glide down, same as a same-page click would).
     2. Clicking a same-page `<a href="#id">` link — prevented outright and
        replaced with the Lenis scroll before any native jump happens.
*/

function scrollToHash(id: string) {
  const target = document.getElementById(id);
  if (!target) return false;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const lenis = (window as any).lenis;
  if (lenis) {
    // lenis.scrollTo(element) resolves the element's offset through Lenis's
    // own cached `dimensions.height`, which goes stale at 0 after RouteFade
    // remounts the page subtree (confirmed live: dimensions.height reads 0
    // right after a client-side nav even though the document's real
    // scrollHeight is correct) — every hash CTA landed on scrollY 0 as a
    // result, on every navigation this component exists to handle. Passing
    // a plain pixel number instead sidesteps that broken path entirely;
    // getBoundingClientRect() is always accurate regardless of Lenis's
    // internal cache.
    const y = Math.max(0, target.getBoundingClientRect().top + lenis.scroll - 80);
    lenis.scrollTo(y, { duration: 1.2, immediate: false });
    // Belt-and-suspenders: this is a lead-conversion path, not just polish —
    // if Lenis's eased animation doesn't advance for any reason (its RAF
    // loop stalling, a CDN script race, anything), force the jump immediately
    // rather than strand the visitor at the top of the page with no visible
    // sign that anything happened.
    const startScroll = lenis.scroll;
    setTimeout(() => {
      if (Math.abs(lenis.scroll - startScroll) < 1 && Math.abs(lenis.scroll - y) > 1) {
        lenis.scrollTo(y, { immediate: true });
      }
    }, 400);
  } else {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  // Last-resort guarantee (2026-11-22, card #872): without Lenis (phones, reduced
  // motion) a smooth scrollIntoView can be a silent no-op, which left every
  // /contact#contact-form arrival at scrollY 0. If the target is still not near
  // the top once the glide should have finished, jump there instantly.
  setTimeout(() => {
    const top = target.getBoundingClientRect().top;
    const maxY = document.documentElement.scrollHeight - window.innerHeight;
    if (Math.abs(top - 80) > 120 && window.scrollY < maxY - 2) {
      const y2 = Math.min(maxY, Math.max(0, top + window.scrollY - 80));
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const lz = (window as any).lenis;
      if (lz) lz.scrollTo(y2, { immediate: true });
      window.scrollTo({ top: y2, behavior: 'instant' as ScrollBehavior });
    }
  }, 1500);
  return true;
}

export default function HashScroll() {
  const pathname = usePathname();

  // ── Case 1: landed on a page with #hash already in the URL ──────────────
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;
    const id = decodeURIComponent(hash.slice(1));

    let cancelled = false;
    let attempts = 0;

    function run() {
      if (cancelled) return;
      if (!document.getElementById(id)) {
        if (attempts++ < 40) setTimeout(run, 50); // setTimeout, not rAF: rAF never fires in unfocused/background tabs
        return;
      }
      // Card #872: do NOT reset to 0 and glide (that left the visitor at scrollY 0
      // for ~1.2-1.5s, and any stalled glide stranded them there). Arriving with a
      // hash is a lead path: jump straight to the form, then re-assert twice in
      // case late layout shifts (fonts, images, hydration) moved it.
      const jump = () => {
        const el = document.getElementById(id);
        if (!el || cancelled) return;
        const y = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 80);
        if (Math.abs(window.scrollY - y) < 8) return;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const lz = (window as any).lenis;
        if (lz) lz.scrollTo(y, { immediate: true, force: true });
        window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior });
      };
      jump();
      setTimeout(jump, 400);
      setTimeout(jump, 1200);
    }

    const t = setTimeout(run, 0);
    return () => { cancelled = true; clearTimeout(t); };
  }, [pathname]);

  // ── Case 2: clicking a same-page `#anchor` link ──────────────────────────
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const link = (e.target as HTMLElement)?.closest?.('a[href*="#"]') as HTMLAnchorElement | null;
      if (!link) return;

      let url: URL;
      try {
        url = new URL(link.href, window.location.origin);
      } catch {
        return;
      }
      if (url.pathname !== window.location.pathname || !url.hash) return;

      const id = decodeURIComponent(url.hash.slice(1));
      if (!document.getElementById(id)) return;

      e.preventDefault();
      scrollToHash(id);
      history.pushState(null, '', url.hash);
    }

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return null;
}
