import { CaseStudy } from './cases/types';

/** A place on the page that a line on the left leads to. */
export interface Stop {
  /** Id of its element. */
  id: string;
  /** Typed next to the line. */
  name: string;
  /** Part of the section above it: a shorter line, a bit further right. */
  isPart?: boolean;
  /** What follows the last part of a project. The round button goes there, but it has no line. */
  isEnd?: boolean;
  /** How far down the window it can start and count as here. 0 is the top, 1 the bottom. */
  reach?: number;
}

/** A stop measured on the page, in pixels from the start of the page. */
export interface Spot extends Stop {
  top: number;
  titleTop: number;
  end: number;
  /** How far the page is scrolled when it stops there. */
  at: number;
}

export interface Screen {
  /** How far the page is scrolled, and the furthest it can go. */
  y: number;
  max: number;
  width: number;
  height: number;
  /** Where the contact line begins, seen from the top of the window. */
  foot: number;
}

export interface Next {
  /** null at the end of the page: the button goes back to the top. */
  stop: Spot | null;
  /** From 0 to 1, shown by the ring. */
  progress: number;
  isOpen: boolean;
  isHidden: boolean;
}

/** Close enough to a stop to count as being there. */
const NEAR = 40;

export const cardId = (study: CaseStudy) => `card-${study.id}`;

export function mainStops(cases: CaseStudy[], hasWork: boolean): Stop[] {
  return [
    { id: 'intro', name: 'Intro' },
    ...(hasWork ? [{ id: 'work', name: 'Work' }] : []),
    // Work and its first project start at the same place, so the project counts only a bit later.
    ...cases.map((study, i) => ({
      id: cardId(study), name: study.shortTitle, isPart: true, reach: i === 0 ? 0.2 : undefined,
    })),
    { id: 'about', name: 'About' },
    { id: 'journey', name: 'My journey', isPart: true, reach: 0.25 },
    { id: 'contact', name: 'Contact' },
  ];
}

export function projectStops(study: CaseStudy, hasNext: boolean): Stop[] {
  return [
    { id: 'summary', name: 'Summary' },
    ...study.sections.map(({ id, label }) => ({ id, name: label })),
    hasNext ? { id: 'next', name: 'Next case', isEnd: true } : { id: 'write', name: 'Contact', isEnd: true },
  ];
}

export const linesOf = <T extends Stop>(stops: T[]) => stops.filter(stop => !stop.isEnd);

/** The stop someone clicked, and whether the page is there now. */
export interface Click {
  id: string | null;
  isThere: boolean;
}

/** A click counts until people have been there and scroll on. */
export function follow({ id, isThere }: Click, spots: Spot[], y: number): Click {
  const isNow = spots.some(spot => spot.id === id && Math.abs(y - spot.at) < NEAR);
  return { id: isThere && !isNow ? null : id, isThere: isNow };
}

/** Which line is lit. Some places have two, and there the one someone clicked wins. */
export function currentLine(spots: Spot[], { y, max, height }: Screen, click: Click): number {
  const lines = linesOf(spots);
  if (y > max - 8) return lines.length - 1;
  const clicked = click.isThere ? lines.findIndex(({ id }) => id === click.id) : -1;
  if (clicked >= 0) return clicked;
  return lines.reduce((last, { top, reach = 0.45 }, i) => (top <= y + height * reach ? i : last), 0);
}

export function sectionOf(stops: Stop[], line: number): Stop {
  return stops.slice(0, line + 1).filter(stop => !stop.isPart).pop() ?? stops[0];
}

/** On the main page the ring fills once per section. */
export function nextOnMain(spots: Spot[], { y, max, foot }: Screen): Next {
  // The first screen has its own link to the cases.
  const sections = spots.filter(spot => !spot.isPart).slice(1);
  const isEnd = y > max - 8;
  const here = isEnd ? sections[sections.length - 1] : sections.filter(({ at }) => at <= y + NEAR).pop();
  if (!here) return { stop: null, progress: 0, isOpen: false, isHidden: true };

  // A section is read once its end is on the screen. Then the button skips to the next section.
  const isRead = isEnd || here.end - (y + foot) <= 24;
  const progress = isRead ? 1 : Math.max(0, (y - here.at) / (here.end - foot - here.at));
  const after = sections[sections.indexOf(here) + 1] ?? null;
  const stop = isEnd ? null : isRead ? after : spots.find(({ at }) => at > y + NEAR) ?? null;

  // Open until the title of the next section would slide under it.
  const past = Math.min(y + foot - here.end, y - here.at);
  const isOpen = isRead && !!stop && past < stop.titleTop - stop.top + 10;
  return { stop, progress, isOpen, isHidden: false };
}

/** On a project the ring fills once, from the title to the end. */
export function nextOnProject(spots: Spot[], { y, max, width, foot }: Screen): Next {
  const stop = y > max - 8 ? null : spots.find(({ at }) => at > y + NEAR) ?? null;
  return {
    stop,
    progress: max > 0 ? Math.min(1, y / max) : 1,
    // It only opens by itself where there is room for it next to the pictures.
    isOpen: !!stop && width >= 1280 && stop.top - y < foot,
    isHidden: false,
  };
}
