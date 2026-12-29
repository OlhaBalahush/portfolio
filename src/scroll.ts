const px = (value: string) => parseFloat(value) || 0;

/** Moves the page at once, also where the styles ask for smooth scrolling. */
export const jumpTo = (top: number) => window.scrollTo({ top, behavior: 'instant' as ScrollBehavior });

/**
 * How far the page is scrolled when it stops at an element. The styles decide where that is:
 * scroll-padding on the page, scroll-margin on the element.
 */
export function stopOf(el: Element): number {
  const { scrollPaddingTop } = getComputedStyle(document.documentElement);
  const { scrollMarginTop } = getComputedStyle(el);
  const top = el.getBoundingClientRect().top + window.scrollY;
  return Math.max(0, top - px(scrollPaddingTop) - px(scrollMarginTop));
}

export const titleIn = (el: HTMLElement) =>
  (el.matches('h1, h2, h3') ? el : el.querySelector<HTMLElement>('h1, h2, h3'));

/** Puts the focus on a title without moving the page, so the next Tab continues from there. */
export function focusTitle(el: HTMLElement) {
  const title = titleIn(el);
  if (!title) return;
  title.tabIndex = -1;
  title.focus({ preventScroll: true });
}
