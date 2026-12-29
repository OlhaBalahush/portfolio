import { MouseEvent } from 'react';

/** For links that stay on this page. Clicks that open a new tab or window are left to the browser. */
export const plainClick = (go: () => void) => (event: MouseEvent) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  go();
};
