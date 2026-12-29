import { useEffect, useRef, useState } from 'react';

/** For titles: they start once they are clear of the bottom edge, so people see them from the first letter. */
export const TITLE_MARGIN = '0px 0px -12% 0px';

/** Turns true once, the first time the element scrolls into view. */
export function useRevealOnView<T extends HTMLElement>(rootMargin = '0px') {
  const ref = useRef<T>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setIsVisible(true);
      observer.disconnect();
    }, { rootMargin, threshold: 0.15 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [rootMargin]);

  return { ref, isVisible };
}
