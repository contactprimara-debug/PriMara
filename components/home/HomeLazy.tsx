'use client';
import { useEffect, useState, type ComponentType } from 'react';

/* Card #968 r3 (PSI mobile TBT 290 ms): the four home motion layers are effect-only (they render nothing) and sit
   below the first screen, so they hydrate and run on the visitor's first touch / scroll / key / pointer instead of
   during page load. Content is never hidden before they run (they add their own pre-states), so nothing is lost
   for a visitor who never interacts; 15 s fallback for desktop users who only read. */
export default function HomeLazy() {
  const [C, setC] = useState<ComponentType[]>([]);
  useEffect(() => {
    let done = false;
    const evs = ['pointerdown', 'touchstart', 'keydown', 'wheel', 'scroll', 'mousemove'];
    const go = () => {
      if (done) return;
      done = true;
      evs.forEach((e) => window.removeEventListener(e, go));
      clearTimeout(t);
      Promise.all([
        import('./HomeMotion'), import('./HomeMotionPlus'), import('./HomeScrollScenes'), import('./HomeScene3D'),
      ]).then((m) => setC(m.map((x) => x.default))).catch(() => {});
    };
    evs.forEach((e) => window.addEventListener(e, go, { passive: true, once: true }));
    const t = setTimeout(go, 15000);
    return () => { evs.forEach((e) => window.removeEventListener(e, go)); clearTimeout(t); };
  }, []);
  return <>{C.map((X, i) => <X key={i} />)}</>;
}
