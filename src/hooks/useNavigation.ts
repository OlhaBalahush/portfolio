import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { Click, currentLine, follow, Next, nextOnMain, nextOnProject, Spot, Stop } from '../navigation';
import { focusTitle, stopOf, titleIn } from '../scroll';

type Here = Pick<Next, 'isOpen' | 'isHidden'> & { line: number; next: Stop | null };

const start: Here = { line: 0, next: null, isOpen: false, isHidden: true };

function measure(stops: Stop[]): Spot[] {
  return stops.flatMap(stop => {
    const el = document.getElementById(stop.id);
    if (!el) return [];
    const { top, bottom } = el.getBoundingClientRect();
    const title = titleIn(el)?.getBoundingClientRect().top ?? top;
    const { scrollY } = window;
    return { ...stop, top: top + scrollY, titleTop: title + scrollY, end: bottom + scrollY, at: stopOf(el) };
  });
}

/**
 * Where someone is on the page and what comes next, for the lines, the round button and the menu.
 * `arrivedAt` is the section they came for, if they came from a project.
 */
export function useNavigation(stops: Stop[], isProject: boolean, arrivedAt: string | null) {
  const [here, setHere] = useState(start);
  const ring = useRef<HTMLButtonElement>(null);
  const click = useRef<Click>({ id: null, isThere: false });
  const look = useRef(() => {});

  useLayoutEffect(() => {
    click.current = { id: arrivedAt, isThere: false };
    look.current = () => {
      const root = document.documentElement;
      const y = window.scrollY;
      const spots = measure(stops);
      const screen = {
        y,
        max: root.scrollHeight - window.innerHeight,
        width: window.innerWidth,
        height: window.innerHeight,
        foot: window.innerHeight - (document.querySelector('.contact-strip-bar')?.clientHeight ?? 0),
      };
      click.current = follow(click.current, spots, y);
      const line = currentLine(spots, screen, click.current);
      const { stop, progress, isOpen, isHidden } = (isProject ? nextOnProject : nextOnMain)(spots, screen);

      // The ring changes all the time, so it skips React.
      ring.current?.style.setProperty('--progress', `${(progress * 100).toFixed(1)}%`);
      const next = stops.find(({ id }) => id === stop?.id) ?? null;
      setHere(was => (
        was.line === line && was.next === next && was.isOpen === isOpen && was.isHidden === isHidden
          ? was : { line, next, isOpen, isHidden }
      ));
      root.classList.toggle('is-low', y > window.innerHeight / 2);
    };

    const update = () => look.current();
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [stops, isProject, arrivedAt]);

  const go = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    click.current = { id, isThere: false };
    focusTitle(el);
    window.scrollTo({ top: stopOf(el) });
    look.current();
  }, []);

  return { ...here, ring, go };
}
