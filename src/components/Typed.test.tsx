import { act, render, screen } from '@testing-library/react';
import { Typed } from './Typed';

const sentence = "Let's connect your product with its audience.";
const show = () => {
  render(<Typed as="h1" lines={[["Let's connect your ", { em: 'product' }], ['with its ', { em: 'audience' }, '.']]} />);
  return screen.getByRole('heading', { level: 1 });
};

test('the whole sentence is there from the start, for eyes and for screen readers', () => {
  const title = show();
  expect(title.textContent).toBe(sentence);
  expect(title).toHaveAttribute('aria-label', sentence);
});

test('letters come one after the other, with a short stop between the two lines', () => {
  const order = Array.from(show().querySelectorAll<HTMLElement>('.letter'))
    .map(letter => Number(letter.style.getPropertyValue('--i')));
  const line = "Let's connect your product".length;
  expect(order.slice(0, line)).toEqual(order.slice(0, line).map((_, i) => i));
  expect(order[line]).toBe(line + 10);
  expect(order).toHaveLength(sentence.length - 1);
});

test('once typed, it never types again', () => {
  jest.useFakeTimers();
  const title = show();
  expect(title).toHaveClass('is-visible');
  expect(title).not.toHaveClass('is-done');
  act(() => { jest.advanceTimersByTime(5000); });
  expect(title).toHaveClass('is-done');
  jest.useRealTimers();
});
