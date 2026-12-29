import '@testing-library/jest-dom';

// jsdom has no layout, so it can't scroll. Every page counts as a long one, seen from the top.
window.scrollTo = () => {};
Object.defineProperty(document.documentElement, 'scrollHeight', { configurable: true, value: 10000 });
window.ResizeObserver = window.ResizeObserver ?? class {
  observe() {}
  unobserve() {}
  disconnect() {}
};

// jsdom has no media queries. By default nothing matches: no mouse, no reduced motion.
if (!window.matchMedia) {
  window.matchMedia = (query: string) => ({
    matches: false, media: query, onchange: null,
    addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {},
    dispatchEvent: () => false,
  });
}

// jsdom has no layout, so everything counts as on screen.
if (!window.IntersectionObserver) {
  window.IntersectionObserver = class {
    constructor(private report: IntersectionObserverCallback) {}
    observe(target: Element) {
      this.report([{ isIntersecting: true, target } as IntersectionObserverEntry], this as unknown as IntersectionObserver);
    }
    unobserve() {}
    disconnect() {}
  } as unknown as typeof IntersectionObserver;
}
