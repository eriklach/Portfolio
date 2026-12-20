'use client';

import { useEffect, useRef, useState } from 'react';

/* "On this page" as a progress rail (inspired by makingsoftware.com).
   By default it shows tick marks and where you are on the page. Hover or
   tab into it and the section names appear beside their ticks. */

type Section = { id: string; label: string };
type Mark = Section & { pos: number; labelTop: number };

const MINOR_TICKS = 56;
const LABEL_GAP = 24; // min px between label rows so close sections don't overlap

export default function PageRail({ sections, demo = false, onReveal }: { sections: Section[]; demo?: boolean; onReveal?: () => void }) {
  const railRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [marks, setMarks] = useState<Mark[]>([]);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const rail = railRef.current;
      if (!rail) return;
      const scrollable = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setProgress(Math.min(1, Math.max(0, window.scrollY / scrollable)));

      const h = rail.clientHeight;
      let last = -Infinity;
      const next: Mark[] = [];
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (!el) continue;
        // A section is "reached" when its heading is near the top of the window
        const y = el.getBoundingClientRect().top + window.scrollY - 96;
        const pos = Math.min(1, Math.max(0, y / scrollable));
        const labelTop = Math.max(pos * h, last + LABEL_GAP);
        last = labelTop;
        next.push({ ...s, pos, labelTop });
      }
      setMarks(next);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(measure); };
    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    const ro = new ResizeObserver(schedule); // margin notes and answers change the page height
    ro.observe(document.body);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      ro.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [sections]);

  return (
    <nav className={`tsp-rail${demo ? ' is-demo' : ''}`} aria-label="On this page" ref={railRef} onMouseEnter={onReveal} onFocus={onReveal}>
      <div className="tsp-rail-ticks" aria-hidden="true">
        {Array.from({ length: MINOR_TICKS }, (_, i) => (
          <i key={i} style={{ top: `${(i / (MINOR_TICKS - 1)) * 100}%` }} />
        ))}
      </div>
      <ul>
        {marks.map((m) => (
          <li key={m.id}>
            <span className="tsp-rail-major" style={{ top: `${m.pos * 100}%` }} aria-hidden="true" />
            <a href={`#${m.id}`} className="tsp-rail-label tsp-mono" style={{ top: m.labelTop }}>{m.label}</a>
          </li>
        ))}
      </ul>
      <div className="tsp-rail-now" style={{ top: `${progress * 100}%` }} aria-hidden="true">
        <span className="tsp-mono">{progress.toFixed(2)}</span>
      </div>
    </nav>
  );
}
