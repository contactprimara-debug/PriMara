'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { STANDALONE_ROUTES } from '@/lib/siteConfig';

/* Phone layer for inner pages (card #968 round 2, 2026-11-29).
   Primara's inner pages are long server-rendered text. On a phone (<=700px) this turns them into short,
   scannable blocks WITHOUT removing or rewriting any copy (all text stays in the DOM for SEO and screen readers):
   - the first long paragraph of a section becomes a pull-quote style lead
   - other long paragraphs clamp to 4 lines with a Read more toggle (an accordion)
   - groups of 3-9 sibling cards (heading + text) become a swipe row with icon, counter and dots
   - groups of numeric stats become big gold callouts
   - FAQ rows become accordions
   - every block reveals on scroll (transform/opacity only, honours prefers-reduced-motion)
   Everything it inserts carries data-pb and is removed on route change. Desktop is untouched. */

const ICONS: Record<string, string> = {
  map: '<path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  doc: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
  people: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6"/><circle cx="17" cy="9" r="2.4"/><path d="M16 14c3 0 5 2 5 5"/>',
  bolt: '<path d="M13 2L5 14h6l-1 8 8-12h-6z"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>',
  money: '<circle cx="12" cy="12" r="9"/><path d="M14.5 9a2.5 2 0 0 0-2.5-1.5c-1.5 0-2.5.8-2.5 2s1 1.7 2.5 2 2.5.8 2.5 2-1 2-2.5 2A2.7 2 0 0 1 9.5 15M12 6v1.5M12 16.5V18"/>',
};
const KEYS: Array<[RegExp, string]> = [
  [/map|local|location|city|area|near|zip|gbp|profile|listing/i, 'map'],
  [/search|seo|rank|keyword|find|google/i, 'search'],
  [/review|reput|star|rating|trust|proof|testimon/i, 'star'],
  [/page|content|website|site|blog|guide|doc|build|design|schema/i, 'doc'],
  [/call|phone|lead|form|contact|book|appointment|patient/i, 'phone'],
  [/hipaa|compliance|safe|privacy|policy|secure|risk/i, 'shield'],
  [/result|report|track|data|measure|growth|stat|number|roi|cost|price|budget/i, 'chart'],
  [/ads|ad |meta|campaign|spend|paid/i, 'bolt'],
  [/team|founder|who|about|people|liam|gio|physician|doctor|therap/i, 'people'],
  [/fee|pay|package|month|price|invoice|\$/i, 'money'],
  [/fix|setup|process|step|system|work|how/i, 'gear'],
];
const ORDER = ['map', 'search', 'star', 'doc', 'phone', 'shield', 'chart', 'bolt', 'people', 'gear', 'check'];
const icon = (text: string, i: number) => {
  const hit = KEYS.find(([re]) => re.test(text));
  const k = hit ? hit[1] : ORDER[i % ORDER.length];
  return `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k]}</svg>`;
};

const SKIP = '.pb-faq,nav,header,footer,form,details,.pb-card,.pb-swipe,.pb-stats,[data-pb],[class*="marquee"],[class*="pin"],[class*="breadcrumb"],script,style,button';
const txt = (e: Element) => (e.textContent || '').replace(/\s+/g, ' ').trim();
const mk = (tag: string, cls: string, html = '') => {
  const e = document.createElement(tag);
  e.className = cls; e.setAttribute('data-pb', '1'); if (html) e.innerHTML = html;
  return e;
};

export default function PhoneBlocks() {
  const path = usePathname() || '/';
  const skip = path === '/' || path.startsWith('/command-center') || path.startsWith('/thank-you') || STANDALONE_ROUTES.includes(path);

  useEffect(() => {
    /* CLS guard (card #968): layout.tsx marks <html class="pb-pre"> on phones so everything after the h1 block stays unpainted
       until the blocks below are rebuilt; otherwise the rebuild shifts painted content (CLS 0.35 on /contact). */
    const ready = () => document.documentElement.classList.remove('pb-pre');
    if (skip || !window.matchMedia('(max-width: 700px)').matches) { ready(); return; }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const html = document.documentElement;
    const undo: Array<() => void> = [];
    let timer: ReturnType<typeof setTimeout>;

    const run = () => {
      const main = document.querySelector('main');
      if (!main) return;
      html.classList.add('pb-on');
      undo.push(() => html.classList.remove('pb-on'));
      const track = (el: Element, ...cls: string[]) => { el.classList.add(...cls); undo.push(() => el.classList.remove(...cls)); };
      const reveal: HTMLElement[] = [];
      const addRv = (el: HTMLElement, i = 0) => {
        if (reduce || el.classList.contains('pb-lead-pre')) return; /* pre-styled + visible on first paint (LCP), must not fade */
        el.style.setProperty('--pbd', `${(i % 4) * 80}ms`);
        el.classList.remove('sm-pre', 'sm-in');
        reveal.push(el);
      };

      const clampP = (p: HTMLElement, lines: number, i: number) => {
        p.style.setProperty('--pbl', String(lines));
        { const lh = parseFloat(getComputedStyle(p).lineHeight); if (lh > 0) p.style.setProperty('--pblh', lh + 'px'); }
        track(p, 'pb-clamp');
        if (!(p.scrollHeight > p.clientHeight + 4)) { p.classList.remove('pb-clamp'); return; }
        const b = mk('button', 'pb-more', 'Read more <span aria-hidden="true">+</span>') as HTMLButtonElement;
        b.type = 'button'; b.setAttribute('aria-expanded', 'false');
        b.onclick = () => { const open = p.classList.toggle('pb-open'); b.setAttribute('aria-expanded', String(open)); b.innerHTML = open ? 'Show less <span aria-hidden="true">&minus;</span>' : 'Read more <span aria-hidden="true">+</span>'; };
        p.insertAdjacentElement('afterend', b);
        undo.push(() => b.remove());
        addRv(p, i);
      };

      /* FAQ rows -> accordions: sibling rows whose only heading is a question */
      const seen = new Set<Element>();
      main.querySelectorAll<HTMLElement>('h3').forEach((h) => {
        const row = h.parentElement as HTMLElement | null;
        if (!row || seen.has(row) || row.classList.contains('pb-faq') || !/\?\s*$/.test(txt(h)) || row.closest('details,nav,footer,form')) return;
        if (row.querySelectorAll('h2,h3,h4').length !== 1 || row.children.length < 2) return;
        const sibs = Array.from(row.parentElement?.children || []).filter((x) => x.tagName === row.tagName && x.querySelector(':scope > h3') && /\?\s*$/.test(txt(x.querySelector(':scope > h3')!)));
        if (sibs.length < 3) return;
        sibs.forEach((r) => {
          seen.add(r);
          const hh = r.querySelector(':scope > h3') as HTMLElement;
          track(r, 'pb-faq', 'pb-faq0');
          hh.setAttribute('role', 'button'); hh.setAttribute('tabindex', '0'); hh.setAttribute('aria-expanded', 'false');
          const tog = () => { const o = r.classList.toggle('pb-open'); hh.setAttribute('aria-expanded', String(o)); };
          const key = (e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tog(); } };
          hh.addEventListener('click', tog); hh.addEventListener('keydown', key);
          undo.push(() => { hh.removeEventListener('click', tog); hh.removeEventListener('keydown', key); hh.removeAttribute('role'); hh.removeAttribute('tabindex'); hh.removeAttribute('aria-expanded'); });
        });
      });

      const sections = Array.from(main.querySelectorAll<HTMLElement>('section')).filter((s) => !s.parentElement?.closest('section'));
      sections.forEach((sec, si) => {
        const hero = !!sec.querySelector('h1');
        track(sec, 'pb-sec');
        if (hero) track(sec, 'pb-hero');
        sec.style.setProperty('--pbs', String(si));
        let nSw = 0; /* r3: only the first swipe row in a section shows 01..n, so two rows never both read "01" */

        /* 1. stat callouts: sibling blocks that each open with a short number */
        /* 2. swipe cards: 3-9 same-tag siblings, each a heading + text */
        {
          const cands = Array.from(sec.querySelectorAll<HTMLElement>('div,ul,ol')).filter((c) => !c.closest(SKIP) || c.classList.contains('ph-swipe'));
          const used = new Set<Element>();
          cands.forEach((c) => {
            if (used.has(c) || Array.from(used).some((u) => u.contains(c))) return;
            const kids = Array.from(c.children).filter((k) => !k.hasAttribute('data-pb') && k.tagName !== 'SCRIPT') as HTMLElement[];
            if (kids.length < (hero ? 3 : 2) || kids.length > 9) return;
            if (!kids.every((k) => k.tagName === kids[0].tagName)) return;
            if (kids.some((k) => k.querySelector('form,input,details,table') || k.querySelectorAll('h2').length > 1)) return;
            const lens = kids.map((k) => txt(k).length);
            const stat = kids.every((k, i) => /^[\d$~<>]/.test(txt(k)) && /^[\d$~<>][\d.,\s–\-+%x$kKmM/]{0,9}(?=[A-Za-z]|$)/.test(txt(k).slice(0, 14)) && lens[i] < 260);
            const cardy = lens.every((n) => n >= 55 && n <= 900) && kids.every((k) => k.querySelector('h2,h3,h4,strong,b,p,a') !== null);
            if (!stat && !cardy) return;
            if (stat && kids.length < 3) return;
            used.add(c);
            track(c, 'pb-swipe');
            const swIx = nSw++;
            if (stat) track(c, 'pb-stats');
            kids.forEach((k, i) => {
              track(k, 'pb-card');
              k.querySelectorAll('.sm-pre').forEach((x) => x.classList.remove('sm-pre', 'sm-in'));
              if (!stat) {
                if (swIx > 0 || /^\d{1,2}(?!\d)/.test(txt(k)) || /^(step|package)\s*\d/i.test(txt(k))) k.classList.add('pb-hasnum');
                const head = k.querySelector('h2,h3,h4,strong,b,p,a');
                const ic = mk('span', 'pb-ic', icon(txt(head || k).slice(0, 80), i));
                const n = mk('span', 'pb-n', String(i + 1).padStart(2, '0'));
                k.insertBefore(n, k.firstChild); k.insertBefore(ic, k.firstChild);
              }
              if (!stat) k.querySelectorAll<HTMLElement>('p').forEach((cp) => { if (txt(cp).length > 230) clampP(cp, 6, 0); });
              addRv(k, i);
            });
            /* r3 (#968): equal-height cards leave a big empty lower half when one card is much shorter; then let heights follow content */
            if (!stat) {
              c.classList.add('pb-ragged');
              const hs = kids.map((k) => k.offsetHeight);
              if (Math.max(...hs) - Math.min(...hs) <= 56) c.classList.remove('pb-ragged');
            }
            const dots = mk('div', 'pb-dots');
            dots.setAttribute('aria-hidden', 'true');
            kids.forEach((_, i) => dots.appendChild(mk('i', i === 0 ? 'on' : '')));
            c.insertAdjacentElement('afterend', dots);
            const upd = () => {
              const step = (kids[1].offsetLeft - kids[0].offsetLeft) || 1;
              const idx = Math.max(0, Math.min(kids.length - 1, Math.round(c.scrollLeft / step)));
              Array.from(dots.children).forEach((d, i) => d.classList.toggle('on', i === idx));
            };
            c.addEventListener('scroll', upd, { passive: true });
            undo.push(() => { c.removeEventListener('scroll', upd); dots.remove(); });
            kids.forEach((k) => undo.push(() => k.querySelectorAll('[data-pb]').forEach((x) => x.remove())));
          });
        }

        /* long bullet lists: first 3 items, the rest behind a toggle */
        Array.from(sec.querySelectorAll<HTMLElement>('ul,ol')).forEach((ul) => {
          if (ul.closest(SKIP) && !ul.closest('.pb-sec')) return;
          if (ul.closest('nav,footer,form,.pb-faq,[data-pb],.pb-stats')) return;
          const inCard = !!ul.closest('.pb-card');
          const lis = Array.from(ul.children).filter((c) => c.tagName === 'LI') as HTMLElement[];
          if (inCard ? (lis.length < 4 || txt(ul).length < 200) : (lis.length < 5 || txt(ul).length < 420)) return;
          const rest = lis.slice(3);
          rest.forEach((li) => track(li, 'pb-hide'));
          const b = mk('button', 'pb-more', `Show ${rest.length} more <span aria-hidden="true">+</span>`) as HTMLButtonElement;
          b.type = 'button'; b.setAttribute('aria-expanded', 'false');
          b.onclick = () => { const open = ul.classList.toggle('pb-listopen'); b.setAttribute('aria-expanded', String(open)); b.innerHTML = open ? 'Show fewer <span aria-hidden="true">&minus;</span>' : `Show ${rest.length} more <span aria-hidden="true">+</span>`; };
          ul.insertAdjacentElement('afterend', b);
          undo.push(() => b.remove());
        });

        /* 3. lead (first long paragraph after each h2) + clamped paragraphs */
        {
          const h2s = Array.from(sec.querySelectorAll('h2'));
          const firstH2 = h2s[0];
          const ps = Array.from(sec.querySelectorAll<HTMLElement>('p')).filter((p) => !p.closest(SKIP) && txt(p).length >= 190)
            .filter((p) => !hero || (firstH2 && !!(firstH2.compareDocumentPosition(p) & Node.DOCUMENT_POSITION_FOLLOWING)));
          if (hero) sec.querySelectorAll<HTMLElement>('p').forEach((hp) => { if (!hp.closest(SKIP) && txt(hp).length > 300 && !ps.includes(hp)) clampP(hp, 5, 0); });
          const groups = new Map<Element | null, number>();
          ps.forEach((p, i) => {
            const prev = h2s.filter((h) => !!(h.compareDocumentPosition(p) & Node.DOCUMENT_POSITION_FOLLOWING)).pop() || null;
            const n = groups.get(prev) || 0; groups.set(prev, n + 1);
            if (n === 0 && !p.closest('blockquote')) { track(p, 'pb-lead'); if (txt(p).length > 300) clampP(p, 6, 0); else addRv(p, 0); return; }
            clampP(p, 4, i);
          });
        }
      });

      /* tables -> stacked row cards (labels from the header row) */
      main.querySelectorAll<HTMLTableElement>('table').forEach((t) => {
        const heads = Array.from(t.querySelectorAll('thead th')).map((h) => txt(h));
        if (heads.length < 2) return;
        track(t, 'pb-table');
        t.querySelectorAll('tbody tr').forEach((tr, ri) => {
          Array.from(tr.children).forEach((td, ci) => { if (ci > 0 && heads[ci]) { td.setAttribute('data-l', heads[ci]); undo.push(() => td.removeAttribute('data-l')); } if (ci === 1) td.classList.add('pb-us'); });
          addRv(tr as HTMLElement, ri);
        });
      });

      /* 5. quotes get the big treatment */
      main.querySelectorAll<HTMLElement>('blockquote').forEach((q, i) => { track(q, 'pb-quote'); addRv(q, i); });

      /* reveals */
      if (reveal.length) {
        const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { (e.target as HTMLElement).classList.add('pb-in'); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: '0px 0px -4% 0px' });
        reveal.forEach((el) => {
          const vh = window.innerHeight;
          const r = el.getBoundingClientRect();
          el.classList.add('pb-rv');
          if (r.top < vh * 0.9 && r.bottom > 0) requestAnimationFrame(() => el.classList.add('pb-in')); else io.observe(el);
        });
        undo.push(() => { io.disconnect(); reveal.forEach((el) => el.classList.remove('pb-rv', 'pb-in')); });
      }
    };

    /* after hydration and after SiteMotion has marked its own targets */
    timer = setTimeout(() => { try { run(); } finally { requestAnimationFrame(() => requestAnimationFrame(ready)); } }, 120);
    return () => { clearTimeout(timer); undo.reverse().forEach((f) => { try { f(); } catch {} }); document.querySelectorAll('[data-pb]').forEach((e) => e.remove()); };
  }, [path, skip]);

  return null;
}
