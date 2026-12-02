'use client';
import { useEffect, useState } from 'react';

/* Phone-only (card #1027): the two founders' photos under the About headline. Renders NOTHING on screens wider than
   767px (empty zero-height wrapper), so desktop markup, layout and requests are unchanged. */
export default function PhoneFounders() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const m = window.matchMedia('(max-width: 767px)');
    const f = () => setOn(m.matches);
    f(); m.addEventListener('change', f);
    return () => m.removeEventListener('change', f);
  }, []);
  return (
    <div className="pf-wrap" aria-hidden={on ? undefined : true}>
      {on && (
        <ul className="pf" aria-label="The founders">
          {[{ n: 'Liam Costello', f: 'liam' }, { n: 'Gio LaRoche', f: 'gio' }].map((x) => (
            <li key={x.f}>
              <picture>
                <source srcSet={`/founders/${x.f}-480.webp`} type="image/webp" />
                <img src={`/founders/${x.f}-480.jpg`} alt={`${x.n}, co-founder of Primara`} width={240} height={240} loading="eager" decoding="async" />
              </picture>
              <span>{x.n}</span><em>Co-founder</em>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
