import { act, render, screen } from '@testing-library/react';
import { useRevealOnView } from './useRevealOnView';

const original = window.IntersectionObserver;
afterEach(() => { window.IntersectionObserver = original; });

const Box: React.FC = () => {
  const { ref, isVisible } = useRevealOnView<HTMLDivElement>();
  return <div ref={ref}>{isVisible ? 'shown' : 'waiting'}</div>;
};

test('content is revealed when it scrolls into view, and stays revealed', () => {
  let report: (isIntersecting: boolean) => void = () => {};
  const disconnect = jest.fn();
  window.IntersectionObserver = class {
    constructor(callback: IntersectionObserverCallback) {
      report = isIntersecting => callback([{ isIntersecting } as IntersectionObserverEntry], this as any);
    }
    observe() {}
    disconnect = disconnect;
  } as any;

  render(<Box />);
  act(() => report(false));
  expect(screen.getByText('waiting')).toBeInTheDocument();
  act(() => report(true));
  expect(screen.getByText('shown')).toBeInTheDocument();
  expect(disconnect).toHaveBeenCalled();
});
