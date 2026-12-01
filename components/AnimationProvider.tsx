'use client';

import { useEffect } from 'react';

export default function AnimationProvider() {
  useEffect(() => {
    /* Reveal safety net (card #968): show everything for automated captures, print, and idle visitors. */
    const root = document.documentElement;
    const all = () => root.classList.add('reveal-all');
    let scrolled = false;
    const onScroll = () => { scrolled = true; };
    window.addEventListener('scroll', onScroll, { passive: true, once: true });
    window.addEventListener('beforeprint', all);
    if (navigator.webdriver) all();
    const idle = window.setTimeout(() => { if (!scrolled) all(); }, 8000);
    let attempts = 0;

    function init() {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const g = (window as any).gsap;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const ST = (window as any).ScrollTrigger;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const Lenis = (window as any).Lenis;

      if (!g || !ST || !Lenis) {
        if (attempts++ < 120) setTimeout(init, 100);
        return;
      }

      // ── Register plugins ───────────────────────────────────────────────
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const SplitText = (window as any).SplitText;
      g.registerPlugin(ST, ...(SplitText ? [SplitText] : []));

      // ── Lenis smooth scroll — always init (functional, not decorative) ──
      // duration kept low (0.6) so smoothing doesn't fight scroll-triggered pins
      // and the page doesn't feel laggy on long scrolls.
      const lenis = new Lenis({
        duration: 0.6,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smooth: true,
        smoothTouch: false,
      });

      g.ticker.add((time: number) => { lenis.raf(time * 1000); });
      g.ticker.lagSmoothing(0);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (window as any).lenis = lenis;

      // ── Custom cursor — quickTo/quickSetter for zero-allocation tracking ──
      const dot = document.getElementById('cursor-dot');
      const ring = document.getElementById('cursor-ring');

      if (dot && ring) {
        // quickSetter writes directly to the transform — no tween object created
        const setDotX = g.quickSetter(dot, 'x', 'px');
        const setDotY = g.quickSetter(dot, 'y', 'px');
        // quickTo returns a function that reuses a single tween per axis
        const ringX = g.quickTo(ring, 'x', { duration: 0.15, ease: 'power2.out' });
        const ringY = g.quickTo(ring, 'y', { duration: 0.15, ease: 'power2.out' });

        document.addEventListener('mousemove', (e) => {
          if (!document.body.classList.contains('has-mouse') && window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 901px)').matches) document.body.classList.add('has-mouse');
          setDotX(e.clientX - 4);
          setDotY(e.clientY - 4);
          ringX(e.clientX - 20);
          ringY(e.clientY - 20);
        }, { passive: true });
      }

      // ── All decorative animations — respects prefers-reduced-motion ──────
      const mm = g.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {

        // Cursor hover effects on links/buttons only — no per-p handlers
        if (dot && ring) {
          document.querySelectorAll('a, button, [data-cursor="link"]').forEach(el => {
            el.addEventListener('mouseenter', () => {
              g.to(ring, { scale: 1.6, borderColor: 'var(--ember)', duration: 0.3 });
              g.to(dot, { scale: 0, duration: 0.2 });
            });
            el.addEventListener('mouseleave', () => {
              g.to(ring, { scale: 1, borderColor: 'var(--gold)', duration: 0.3 });
              g.to(dot, { scale: 1, duration: 0.2 });
            });
          });
        }

        // .reveal: single-element scroll entrances
        g.utils.toArray('.reveal').forEach((el: Element) => {
          g.from(el, {
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
            y: 48,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out',
          });
        });

        // .reveal-stagger: staggered children entrance
        g.utils.toArray('.reveal-stagger').forEach((container: Element) => {
          g.from(Array.from(container.children), {
            scrollTrigger: {
              trigger: container,
              start: 'top 85%',
            },
            y: 40,
            opacity: 0,
            duration: 0.7,
            stagger: 0.12,
            ease: 'power2.out',
          });
        });

      }); // end matchMedia no-preference
    }

    if (document.readyState === 'complete') {
      init();
    } else {
      window.addEventListener('load', init, { once: true });
    }
  }, []);

  return null;
}
