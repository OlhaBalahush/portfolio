import { fireEvent, render, screen } from '@testing-library/react';
import { Cursor } from './Cursor';

const originalMatchMedia = window.matchMedia;
const withMouse = (hasMouse: boolean) => {
  window.matchMedia = query => ({ ...originalMatchMedia(query), matches: hasMouse && query.includes('pointer: fine') });
};
afterEach(() => { window.matchMedia = originalMatchMedia; });

const page = (
  <>
    <Cursor />
    <h1>Headline</h1>
    <p>Text with a picture <img alt="Cover" /></p>
    <nav className="lines"><a href="#work">Work</a></nav>
    <button data-cursor-label="Click here">Contact me</button>
    <textarea />
    <div data-testid="empty" />
  </>
);
const cursor = () => document.querySelector('.cursor');

test('there is no custom cursor without a mouse', () => {
  withMouse(false);
  render(page);
  fireEvent.mouseMove(document.body, { clientX: 10, clientY: 10 });
  expect(cursor()).toBeNull();
});

test('the cursor stays out of the way of clicks and screen readers', () => {
  withMouse(true);
  render(page);
  expect(cursor()).toHaveAttribute('aria-hidden', 'true');
  expect(cursor()).toHaveStyle({ pointerEvents: 'none' });
});

test('it is a dot, grows over text, and shows a label where there is one', () => {
  withMouse(true);
  render(page);
  const look = () => cursor()?.getAttribute('data-look');

  expect(look()).toBe('dot');
  fireEvent.mouseOver(screen.getByRole('heading'));
  expect(look()).toBe('text');
  fireEvent.mouseOver(screen.getByRole('button'));
  expect(look()).toBe('label');
  expect(cursor()).toHaveTextContent('Click here');
  fireEvent.mouseOver(screen.getByTestId('empty'));
  expect(look()).toBe('dot');
  expect(cursor()).toHaveTextContent('');
});

test('it stays small over pictures and lines, and is gone while someone types', () => {
  withMouse(true);
  render(page);
  const look = () => cursor()?.getAttribute('data-look');

  fireEvent.mouseOver(screen.getByRole('heading'));
  fireEvent.mouseOver(screen.getByAltText('Cover'));
  expect(look()).toBe('dot');
  fireEvent.mouseOver(screen.getByRole('heading'));
  fireEvent.mouseOver(screen.getByRole('link'));
  expect(look()).toBe('dot');
  fireEvent.mouseOver(screen.getByRole('textbox'));
  expect(look()).toBe('none');
});

test('it hides when the mouse leaves the window', () => {
  withMouse(true);
  render(page);
  expect(cursor()).toHaveAttribute('data-shown', 'false');
  fireEvent.mouseMove(document.body, { clientX: 10, clientY: 10 });
  expect(cursor()).toHaveAttribute('data-shown', 'true');
  fireEvent.mouseLeave(document.documentElement);
  expect(cursor()).toHaveAttribute('data-shown', 'false');
});
