import { act, fireEvent, render, screen, within } from '@testing-library/react';
import App from '../App';

const HEADLINE = "Let's connect your product with its audience.";
const POLICY = 'School policy management';
const COHORT = 'Cohort overview for admins';

const start = (address = '') => {
  window.history.pushState(null, '', '/' + address);
  return render(<App />);
};
const title = () => screen.getByRole('heading', { level: 1 }).getAttribute('aria-label')
  ?? screen.getByRole('heading', { level: 1 }).textContent;
const caseLink = (name: string) => screen.getByRole('link', { name: `Read the case: ${name}` });
const menu = (name: string) => within(screen.getByRole('banner')).getByRole('link', { name });
/** The browser's own Back and Forward. */
const travel = (steps: number) => act(async () => {
  const arrived = new Promise(resolve => window.addEventListener('popstate', resolve, { once: true }));
  window.history.go(steps);
  await arrived;
});

let scrollTo: jest.SpyInstance;
beforeEach(() => { scrollTo = jest.spyOn(window, 'scrollTo').mockImplementation(() => {}); });
afterEach(() => {
  jest.restoreAllMocks();
  delete (Element.prototype as Partial<Element>).animate;
  Object.defineProperty(window, 'scrollY', { configurable: true, value: 0 });
});

test.each([
  ['', HEADLINE],
  ['#/work/policy', POLICY],
  ['#/work/policy/', POLICY],
  ['#/work/design-system', 'Design system'],
  ['#/work/nope', HEADLINE],
  ['#/work/community', HEADLINE],
  ['#about', HEADLINE],
])('the address "%s" opens "%s"', (address, expected) => {
  start(address);
  expect(title()).toBe(expected);
});

test('opening a project is one step in the history, also with a double click', () => {
  start();
  const before = window.history.length;
  const link = caseLink(POLICY);
  fireEvent.click(link);
  fireEvent.click(link);
  expect(title()).toBe(POLICY);
  expect(window.location.hash).toBe('#/work/policy');
  expect(window.history.length).toBe(before + 1);
});

test('a project gets the focus on its title, so screen readers say where people are', () => {
  start();
  fireEvent.click(caseLink(POLICY));
  expect(screen.getByRole('heading', { level: 1 })).toHaveFocus();
});

test('Back returns to the main page, with the focus on the link that was clicked', async () => {
  start();
  fireEvent.click(caseLink(COHORT));
  await travel(-1);
  expect(title()).toBe(HEADLINE);
  expect(caseLink(COHORT)).toHaveFocus();
});

test('the next case is a page like any other: Back returns to the project before', async () => {
  start();
  fireEvent.click(caseLink(POLICY));
  fireEvent.click(caseLink(COHORT));
  expect(title()).toBe(COHORT);
  await travel(-1);
  expect(title()).toBe(POLICY);
  expect(caseLink(COHORT)).toHaveFocus();
  await travel(-1);
  expect(title()).toBe(HEADLINE);
  await travel(2);
  expect(title()).toBe(COHORT);
});

test('the menu leads from a project to a section of the main page', async () => {
  start('#/work/policy');
  fireEvent.click(menu('About'));
  expect(title()).toBe(HEADLINE);
  expect(window.location.hash).toBe('#about');
  expect(screen.getByRole('heading', { name: 'About' })).toHaveFocus();
  await travel(-1);
  expect(title()).toBe(POLICY);
});

test('the name leads from a project to the top of the main page', () => {
  start('#/work/policy');
  fireEvent.click(menu('Olha Balahush'));
  expect(title()).toBe(HEADLINE);
  expect(window.location.hash).toBe('');
  expect(scrollTo).toHaveBeenLastCalledWith(expect.objectContaining({ top: 0 }));
});

test('an address typed by hand works, and Back after it too', async () => {
  start();
  await act(async () => {
    const arrived = new Promise(resolve => window.addEventListener('hashchange', resolve, { once: true }));
    window.location.hash = '#/work/cohort';
    await arrived;
  });
  expect(title()).toBe(COHORT);
  await travel(-1);
  expect(title()).toBe(HEADLINE);
});

test('an entry in the history that another script made counts as one step', async () => {
  start();
  await act(async () => {
    window.history.pushState({ foreign: true }, '', '#/work/cohort');
    window.dispatchEvent(new PopStateEvent('popstate'));
    window.dispatchEvent(new Event('hashchange'));
  });
  expect(title()).toBe(COHORT);
  expect(window.history.state).toEqual({ step: 1 });
});

describe('after a reload', () => {
  const reload = (unmount: () => void) => {
    const { state } = window.history;
    window.dispatchEvent(new Event('pagehide'));
    unmount();
    // Browsers drop what a page writes into the history while it closes.
    window.history.replaceState(state, '');
    scrollTo.mockClear();
    return render(<App />);
  };

  test('people are where they were', () => {
    const { unmount } = start('#/work/policy');
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 640 });
    reload(unmount);
    expect(title()).toBe(POLICY);
    expect(scrollTo).toHaveBeenCalledWith(expect.objectContaining({ top: 640 }));
  });

  test('Back still leads to the link they came from', async () => {
    const { unmount } = start();
    fireEvent.click(caseLink(COHORT));
    reload(unmount);
    await travel(-1);
    expect(title()).toBe(HEADLINE);
    expect(caseLink(COHORT)).toHaveFocus();
  });

  test('a new visit in the same tab starts at the top', () => {
    const { unmount } = start();
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 640 });
    window.dispatchEvent(new Event('pagehide'));
    unmount();
    scrollTo.mockClear();
    start();
    expect(scrollTo).not.toHaveBeenCalledWith(expect.objectContaining({ top: 640 }));
  });

  test('the site also works for people who block storage', () => {
    jest.spyOn(window, 'sessionStorage', 'get').mockImplementation(() => { throw new Error('blocked'); });
    const { unmount } = start('#/work/policy');
    reload(unmount);
    expect(title()).toBe(POLICY);
  });
});

test('when the window got smaller in the meantime, the clicked link is still in it', async () => {
  const { innerHeight } = window;
  const top = jest.spyOn(HTMLAnchorElement.prototype, 'getBoundingClientRect');
  start();
  top.mockReturnValue({ top: 700 } as DOMRect);
  fireEvent.click(caseLink(POLICY));
  window.innerHeight = 400;
  top.mockReturnValue({ top: 1700 } as DOMRect);
  await travel(-1);
  expect(scrollTo).toHaveBeenLastCalledWith(expect.objectContaining({ top: 1700 - (400 - 120) }));
  window.innerHeight = innerHeight;
});

describe('while the page changes', () => {
  type Running = { onfinish: (() => void) | null; cancel: jest.Mock };
  let running: Running[];
  beforeEach(() => {
    running = [];
    Element.prototype.animate = jest.fn(() => {
      const animation: Running = { onfinish: null, cancel: jest.fn() };
      running.push(animation);
      return animation as unknown as Animation;
    });
  });

  test('the old page leaves before the new one comes', () => {
    start();
    fireEvent.click(caseLink(POLICY));
    expect(title()).toBe(HEADLINE);
    act(() => running[0].onfinish!());
    expect(title()).toBe(POLICY);
    expect(running[0].cancel).toHaveBeenCalled();
    expect(running).toHaveLength(2);
  });

  test('Back in the middle of it stays on the main page, and nothing is left half visible', async () => {
    start();
    fireEvent.click(caseLink(POLICY));
    await travel(-1);
    expect(running[0].cancel).toHaveBeenCalled();
    expect(running[0].onfinish).toBeNull();
    expect(title()).toBe(HEADLINE);
    expect(running).toHaveLength(1);
  });

  test('for people who ask for less motion it changes at once', () => {
    const { matchMedia } = window;
    window.matchMedia = query => ({ ...matchMedia(query), matches: query.includes('reduce') });
    start();
    fireEvent.click(caseLink(POLICY));
    expect(title()).toBe(POLICY);
    expect(running).toHaveLength(0);
    window.matchMedia = matchMedia;
  });
});
