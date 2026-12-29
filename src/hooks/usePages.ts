import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { CaseStudy } from '../cases/types';
import { focusTitle, jumpTo, stopOf } from '../scroll';

const PREFIX = '#/work/';

export const caseAddress = (study: CaseStudy) => PREFIX + study.slug;

/** Where someone was on a page. */
interface Place {
  y: number;
  /** The project link they used last, and how far down the window it was if it was in view. */
  link?: string;
  top?: number;
}

export interface Page {
  /** null is the main page. */
  project: CaseStudy | null;
  /** Section of the main page to start at. */
  section: string | null;
  place?: Place;
  /** 1 comes in from the right, -1 from the left, 0 is another place on the same page. */
  way: number;
  /** Its number in the browser's history. */
  step: number;
}

function fromAddress(cases: CaseStudy[]): Pick<Page, 'project' | 'section'> {
  const { hash } = window.location;
  if (!hash.startsWith(PREFIX)) return { project: null, section: hash.slice(1) || null };
  const slug = hash.slice(PREFIX.length).replace(/\/+$/, '');
  return { project: cases.find(study => study.slug === slug) ?? null, section: null };
}

const STORAGE = 'portfolio-places';

/** Where people were on each page, by step. This tab remembers it, so it is still there after a reload. */
function readPlaces(): Record<number, Place> {
  try {
    return JSON.parse(window.sessionStorage.getItem(STORAGE) ?? '{}');
  } catch {
    // Visitors can block storage.
    return {};
  }
}

const canMove = () =>
  'animate' in Element.prototype && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** How far a page moves to the side while it comes in, in pixels. */
const shift = () => Math.min(window.innerWidth * 0.12, 160);

/**
 * Keeps the page on the screen and the browser's address in step. The site is on GitHub Pages,
 * which has no server-side routing, so addresses use the part after #.
 */
export function usePages(cases: CaseStudy[]) {
  const [places] = useState(readPlaces);
  const [shown, setShown] = useState<Page>(() => {
    // Without a number it is a new visit, which starts where the address says.
    const step = window.history.state?.step;
    return { ...fromAddress(cases), place: places[step], way: 0, step: step ?? 0 };
  });
  // The page the address asks for. The one on the screen follows once the old page has left.
  const [target, setTarget] = useState(shown);
  const latest = useRef(target);
  const screen = useRef<HTMLDivElement>(null);

  const main = () => screen.current!.querySelector<HTMLElement>('main:not([hidden])')!;

  const show = (page: Page) => {
    latest.current = page;
    setTarget(page);
  };

  /** Remembers where people are, for when they come back. */
  const keep = () => {
    const link = document.activeElement?.closest(`main a[href^="${PREFIX}"]`);
    const top = link?.getBoundingClientRect().top ?? -1;
    places[shown.step] = {
      y: window.scrollY,
      link: link?.getAttribute('href') ?? undefined,
      top: top >= 0 && top < window.innerHeight ? top : undefined,
    };
  };

  const visit = (address: string, way: number) => {
    keep();
    const step = latest.current.step + 1;
    window.history.pushState({ step }, '', address);
    delete places[step];
    show({ ...fromAddress(cases), way, step });
  };

  const open = (study: CaseStudy) => {
    if (latest.current.project === study) return;
    const address = caseAddress(study);
    // People come back to the link they clicked. Safari doesn't focus links by itself.
    main().querySelector<HTMLElement>(`a[href="${address}"]`)?.focus({ preventScroll: true });
    visit(address, 1);
  };

  /** From a project to a section of the main page. */
  const leaveTo = (section: string) => {
    const { pathname, search } = window.location;
    visit(section === 'intro' ? pathname + search : `#${section}`, -1);
  };

  useEffect(() => {
    // Otherwise the browser moves the page that is about to leave.
    window.history.scrollRestoration = 'manual';
    window.history.replaceState({ ...window.history.state, step: latest.current.step }, '');
  }, []);

  useEffect(() => {
    const arrive = () => {
      const known: number | undefined = window.history.state?.step;
      const from = latest.current;
      // An address typed by hand is a new step that has no number yet.
      const step = known ?? from.step + 1;
      // Browsers report the same move as popstate and as hashchange.
      if (step === from.step) return;
      keep();
      if (known === undefined) {
        delete places[step];
        window.history.replaceState({ step }, '');
      }
      const next = fromAddress(cases);
      const way = next.project === shown.project ? 0 : Math.sign(step - from.step);
      show({ ...next, place: places[step], way, step });
    };
    const store = () => {
      keep();
      try {
        window.sessionStorage.setItem(STORAGE, JSON.stringify(places));
      } catch {
        // Then a reload starts at the top.
      }
    };
    window.addEventListener('popstate', arrive);
    window.addEventListener('hashchange', arrive);
    window.addEventListener('pagehide', store);
    return () => {
      window.removeEventListener('popstate', arrive);
      window.removeEventListener('hashchange', arrive);
      window.removeEventListener('pagehide', store);
    };
  });

  // The old page leaves. If people change their mind meanwhile, it comes straight back.
  useLayoutEffect(() => {
    if (target.step === shown.step) return;
    const swap = () => setShown(target);
    if (!target.way || !canMove()) return swap();
    const leaving = screen.current!.animate(
      [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: `translateX(${(-target.way * shift()) / 2}px)` }],
      { duration: 160, easing: 'ease-in', fill: 'forwards' },
    );
    leaving.onfinish = swap;
    return () => {
      leaving.onfinish = null;
      leaving.cancel();
    };
  }, [target, shown]);

  // The new page is there: go to the right place on it, then let it come in.
  useLayoutEffect(() => {
    const { place, section, way } = shown;
    const link = place?.link ? main().querySelector<HTMLElement>(`a[href="${place.link}"]`) : null;
    const start = !place && section ? document.getElementById(section) : null;

    if (link && place?.top !== undefined) {
      // The window can be smaller than before, for example when a phone was turned.
      const top = Math.min(place.top, window.innerHeight - 120);
      jumpTo(window.scrollY + link.getBoundingClientRect().top - top);
    } else {
      jumpTo(place?.y ?? (start ? stopOf(start) : 0));
    }

    if (link) link.focus({ preventScroll: true });
    else if (start || way) focusTitle(start ?? main());

    if (!way || !canMove()) return;
    const coming = screen.current!.animate(
      [{ opacity: 0, transform: `translateX(${way * shift()}px)` }, { opacity: 1, transform: 'none' }],
      { duration: 440, easing: 'cubic-bezier(.2,.7,.2,1)' },
    );
    return () => coming.cancel();
  }, [shown]);

  return { page: shown, screen, open, leaveTo };
}
