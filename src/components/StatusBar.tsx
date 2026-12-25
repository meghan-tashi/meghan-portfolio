import React, { useEffect, useRef, useState } from 'react';
import { sections, type SectionId } from '@/content';
import { cn } from '@/lib/utils';

const mumbaiTime = () =>
  new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' }).format(new Date());

/** Site navigation, drawn as a tmux status line: one window per section, * marks the current one. */
const StatusBar: React.FC = () => {
  const [active, setActive] = useState<SectionId | null>(null);
  const [time, setTime] = useState(mumbaiTime);
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const timer = setInterval(() => setTime(mumbaiTime()), 10_000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const passed = sections.filter((id) => {
        const element = document.getElementById(id);
        return element && element.getBoundingClientRect().top <= line;
      });
      setActive(atEnd && window.scrollY > 0 ? sections[sections.length - 1] : passed[passed.length - 1] ?? null);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // On narrow screens the list scrolls sideways; keep the current window in view.
  useEffect(() => {
    const row = list.current;
    const item = row?.querySelector<HTMLElement>('[aria-current]');
    if (row && item) row.scrollLeft = item.offsetLeft - 16;
  }, [active]);

  return (
    <nav
      aria-label="Sections"
      className="sticky top-0 z-20 flex h-11 items-stretch border-b border-line bg-pane text-sm leading-[2.75rem]"
    >
      <a
        href="#top"
        className="shrink-0 bg-phosphor px-4 font-bold text-void hover:bg-fg focus-visible:-outline-offset-4 focus-visible:outline-void"
      >
        0xMegs
      </a>
      <ul ref={list} className="relative flex flex-1 overflow-x-auto px-2 [scrollbar-width:none]">
        {sections.map((id, i) => (
          <li key={id} className="shrink-0">
            <a
              href={`#${id}`}
              aria-current={active === id ? 'true' : undefined}
              className={cn(
                'block px-2.5 focus-visible:-outline-offset-4',
                active === id ? 'font-bold text-phosphor' : 'text-dim hover:text-fg'
              )}
            >
              {i + 1}:{id}
              <span aria-hidden="true">{active === id ? '*' : '\u00a0'}</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="hidden shrink-0 border-l border-line px-4 text-dim md:block">
        Mumbai <time className="text-amber">{time}</time>
      </p>
    </nav>
  );
};

export default StatusBar;
