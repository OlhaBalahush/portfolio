import { useState } from 'react';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { contact } from '../content/contact';
import { ContactStrip } from './ContactStrip';

const INVITATION = 'Share your current struggle with a product';
const originalMatchMedia = window.matchMedia;

const Page: React.FC<{ isProject?: boolean }> = ({ isProject = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <a href="#work">Work</a>
      <ContactStrip isOpen={isOpen} onChange={setIsOpen} isProject={isProject} />
    </>
  );
};

const line = () => screen.getByRole('button', { name: 'Contact me' });
const panel = () => document.getElementById('contact-panel') as HTMLElement;
const field = () => screen.getByRole('textbox', { name: INVITATION }) as HTMLTextAreaElement;
const isOpen = () => {
  const open = line().getAttribute('aria-expanded') === 'true';
  // What can't be seen can't be reached either.
  expect(panel().hasAttribute('inert')).toBe(!open);
  return open;
};
const write = (text: string) => fireEvent.change(field(), { target: { value: text } });
const scrollTo = (y: number) => {
  Object.defineProperty(window, 'scrollY', { configurable: true, value: y });
  fireEvent.scroll(window);
};

afterEach(() => {
  window.matchMedia = originalMatchMedia;
  scrollTo(0);
  jest.restoreAllMocks();
});

describe('opening and closing', () => {
  test('it is closed at first, and a click on the line opens it', () => {
    render(<Page />);
    expect(isOpen()).toBe(false);
    fireEvent.click(line());
    expect(isOpen()).toBe(true);
    fireEvent.click(line());
    expect(isOpen()).toBe(false);
  });

  test('with a mouse the field is ready to type in, with a finger the keyboard stays away', () => {
    const { unmount } = render(<Page />);
    fireEvent.click(line());
    expect(field()).not.toHaveFocus();
    unmount();

    window.matchMedia = query => ({ ...originalMatchMedia(query), matches: query === '(hover: hover)' });
    render(<Page />);
    fireEvent.click(line());
    expect(field()).toHaveFocus();
  });

  test('a press anywhere else closes it, and the text stays', () => {
    render(<Page />);
    fireEvent.click(line());
    write('12 people signed up, 1 came back.');
    fireEvent.pointerDown(field());
    expect(isOpen()).toBe(true);
    fireEvent.pointerDown(document.body);
    expect(isOpen()).toBe(false);
    fireEvent.click(line());
    expect(field().value).toBe('12 people signed up, 1 came back.');
  });

  test('Escape closes it, with the focus back on the line', () => {
    render(<Page />);
    fireEvent.click(line());
    field().focus();
    fireEvent.keyDown(field(), { key: 'Escape' });
    expect(isOpen()).toBe(false);
    expect(line()).toHaveFocus();
  });

  test('moving on with the keyboard closes it, so it never covers what has the focus', () => {
    render(<Page />);
    fireEvent.click(line());
    field().focus();
    fireEvent.blur(field(), { relatedTarget: screen.getByRole('link', { name: 'GitHub' }) });
    expect(isOpen()).toBe(true);
    fireEvent.blur(field(), { relatedTarget: screen.getByRole('link', { name: 'Work' }) });
    expect(isOpen()).toBe(false);
  });
});

describe('at the end of the page', () => {
  const end = () => scrollTo(document.documentElement.scrollHeight - window.innerHeight);
  beforeEach(() => { jest.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(270); });

  test('on the main page it is open by itself, and nothing closes it', () => {
    render(<Page />);
    expect(isOpen()).toBe(false);
    end();
    expect(isOpen()).toBe(true);
    fireEvent.pointerDown(document.body);
    fireEvent.keyDown(document.body, { key: 'Escape' });
    fireEvent.click(line());
    fireEvent.click(line());
    expect(isOpen()).toBe(true);
  });

  test('on a project it stays closed', () => {
    render(<Page isProject />);
    end();
    expect(isOpen()).toBe(false);
  });
});

describe('what is in it', () => {
  const names = () => within(panel()).getAllByRole('link').map(link => link.textContent);
  const send = (name = 'Send on LinkedIn') => screen.getByRole('link', { name });
  const useClipboard = (writeText?: jest.Mock) =>
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: writeText && { writeText } });

  beforeEach(() => {
    useClipboard(jest.fn(() => Promise.resolve()));
    document.execCommand = jest.fn(() => true);
    render(<Page />);
    fireEvent.click(line());
  });

  test('only the field, one button and two links', () => {
    expect(field().placeholder).toBe(INVITATION);
    expect(send()).toHaveAttribute('href', contact.linkedIn);
    expect(send()).toHaveAttribute('target', '_blank');
    expect(names().slice(1)).toEqual(['GitHub', 'Behance']);
    expect(within(panel()).queryAllByRole('button')).toEqual([]);
    expect(within(panel()).queryAllByRole('heading')).toEqual([]);
  });

  test('the button copies the text, and then says what to do with it until the text changes', () => {
    write('  12 people signed up.  ');
    fireEvent.click(send());
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith('12 people signed up.');
    expect(send('Copied, now paste it')).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Your text is copied. Paste it on LinkedIn.');
    write('12 people signed up, 1 came back.');
    expect(send()).toBeInTheDocument();
    expect(screen.getByRole('status')).toBeEmptyDOMElement();
  });

  test('with an empty field it only opens LinkedIn', () => {
    write('   ');
    fireEvent.click(send());
    expect(navigator.clipboard.writeText).not.toHaveBeenCalled();
    expect(send()).toBeInTheDocument();
  });

  test('a browser that refuses the clipboard, or has none, copies the old way', async () => {
    write('Hello');
    useClipboard(jest.fn(() => Promise.reject(new Error('refused'))));
    await act(async () => { fireEvent.click(send()); });
    expect(document.execCommand).toHaveBeenCalledWith('copy');

    useClipboard(undefined);
    fireEvent.click(send('Copied, now paste it'));
    expect(document.execCommand).toHaveBeenCalledTimes(2);
  });

  test('it never says "Copied" when nothing was copied', () => {
    write('Hello');
    useClipboard(undefined);
    document.execCommand = jest.fn(() => false);
    fireEvent.click(send());
    expect(send()).toBeInTheDocument();
  });
});

test('"or by email" shows once there is an address, with the text in the email', () => {
  const { email } = contact;
  contact.email = null;
  const { rerender } = render(<Page />);
  expect(screen.queryByRole('link', { name: 'or by email' })).not.toBeInTheDocument();
  contact.email = 'hello@example.com';
  rerender(<Page key="again" />);
  write('Why & how?');
  expect(screen.getByRole('link', { name: 'or by email' }))
    .toHaveAttribute('href', 'mailto:hello@example.com?subject=My%20product%20struggle&body=Why%20%26%20how%3F');
  contact.email = email;
});
