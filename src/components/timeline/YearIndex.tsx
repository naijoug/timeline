import { useEffect, useRef } from 'react';
import { formatYear } from '../../core/time';

interface Props {
  years: { year: number; events: unknown[] }[];
  jump: (year: string) => void;
}

/** A document outline, never a second scroll container for the articles. */
export default function YearIndex({ years, jump }: Props) {
  const rail = useRef<HTMLElement>(null);
  useEffect(() => {
    const nav = rail.current;
    if (!nav) return;
    const rows = [...nav.querySelectorAll('button')];
    const sections = years.map(group => document.getElementById('year-' + group.year));
    let selected: HTMLButtonElement | undefined;
    let frame = 0;
    const measure = () => {
      frame = 0;
      if (!nav.clientWidth) return;
      const top = nav.getBoundingClientRect().top + 36;
      const index = sections.findIndex(section => section && section.getBoundingClientRect().bottom > top);
      const current = rows[index === -1 ? rows.length - 1 : index];
      if (!current || current === selected) return;
      selected?.removeAttribute('aria-current');
      current.setAttribute('aria-current', 'location');
      selected = current;
      if (!nav.contains(document.activeElement)) {
        const row = current.getBoundingClientRect();
        const box = nav.getBoundingClientRect();
        if (row.top < box.top || row.bottom > box.bottom) nav.scrollTop += row.top - box.top - box.height / 2;
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(measure); };
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [years]);
  const max = Math.max(1, ...years.map(group => group.events.length));
  return <nav className="year-index" aria-label="年份目录" ref={rail}>
    {years.map(({ year, events }) => <button key={year} onClick={() => jump(String(year))} aria-label={formatYear(year) + '，' + events.length + ' 个事件'}>
      <span>{year < 0 ? '前' + -year : year}</span>
      <meter aria-hidden="true" min={0} max={max} value={events.length}/>
      <small>{events.length}</small>
    </button>)}
  </nav>;
}
