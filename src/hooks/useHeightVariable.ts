import { useLayoutEffect, useRef } from 'react';

/** Keeps the exact height of an element in a CSS variable, because styles can't measure. */
export function useHeightVariable<T extends HTMLElement>(name: string) {
  const ref = useRef<T>(null);
  useLayoutEffect(() => {
    const el = ref.current!;
    const measure = () =>
      document.documentElement.style.setProperty(name, `${el.getBoundingClientRect().height}px`);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [name]);
  return ref;
}
