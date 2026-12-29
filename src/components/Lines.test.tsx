import { createEvent, fireEvent, render, screen } from '@testing-library/react';
import { Lines } from './Lines';

const stops = [{ id: 'work', name: 'Work' }, { id: 'card-policy', name: 'School policy', isPart: true }];
const onGo = jest.fn();

beforeEach(() => {
  onGo.mockClear();
  render(<Lines stops={stops} current={1} href={id => `#${id}`} onGo={onGo} isFirst />);
});

test('every line has a name and an address, and the current one is marked', () => {
  expect(screen.getAllByRole('link').map(line => [line.getAttribute('aria-label'), line.getAttribute('href')]))
    .toEqual([['Work', '#work'], ['School policy', '#card-policy']]);
  expect(screen.getByRole('link', { current: true })).toHaveAttribute('aria-label', 'School policy');
});

test('a click goes there, a click for a new tab is left to the browser', () => {
  const work = screen.getByRole('link', { name: 'Work' });
  const newTab = createEvent.click(work, { metaKey: true });
  // jsdom can't open a tab, so stop it after the line has had its say.
  window.addEventListener('click', event => event.preventDefault(), { once: true });
  fireEvent(work, newTab);
  expect(onGo).not.toHaveBeenCalled();
  fireEvent.click(work);
  expect(onGo).toHaveBeenCalledWith('work');
});

test('the lines spread around the one under the mouse', () => {
  const lines = screen.getByRole('navigation', { name: 'On this page' });
  expect(lines).not.toHaveClass('is-near');
  fireEvent.pointerEnter(lines);
  expect(lines).toHaveClass('is-near');
  fireEvent.pointerLeave(lines);
  expect(lines).not.toHaveClass('is-near');
});
