import { createEvent, fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';
import { CaseId } from './cases/types';
import { contact } from './content/contact';
import { SiteConfig, siteConfig } from './siteConfig';

const config = (
  cases: Partial<Record<CaseId, boolean>> = {},
  sections: Partial<SiteConfig['sections']> = {},
): SiteConfig => ({
  cases: { ...siteConfig.cases, ...cases },
  sections: { ...siteConfig.sections, ...sections },
});

const caseLinks = () => screen.queryAllByRole('link', { name: /^Read the case: / });
const policyLink = () => screen.getByRole('link', { name: 'Read the case: School policy management' });

const lineNames = () => within(screen.getByRole('navigation', { name: 'On this page' }))
  .getAllByRole('link').map(line => line.getAttribute('aria-label'));

beforeEach(() => window.history.replaceState(null, '', '/'));

describe('with the published settings', () => {
  beforeEach(() => { render(<App config={config()} />); });

  test('the first screen is a headline, one line and a way to the cases', () => {
    const headline = screen.getByRole('heading', { level: 1 });
    const hero = headline.closest('section') as HTMLElement;
    expect(headline.textContent).toBe("Let's connect your product with its audience.");
    expect(Array.from(hero.querySelectorAll('p')).map(p => p.textContent)).toEqual([
      "I like finding a product's way to people. Sometimes just one point of friction can keep it from reaching its audience's heart.",
    ]);
    expect(within(hero).getAllByRole('link')).toHaveLength(1);
    expect(within(hero).getByRole('link', { name: 'Scroll to see my latest cases' })).toHaveAttribute('href', '#work');
  });

  test('About is the introduction and the journey: schools first, then jobs', () => {
    const about = document.getElementById('about') as HTMLElement;
    expect(within(about).getByText(/2\+ years in startups and a strong engineering background/)).toBeInTheDocument();
    expect(within(about).getAllByRole('heading').map(title => title.textContent))
      .toEqual(['About', 'My journey', 'Education', 'Work experience']);
    const rows = within(about).getAllByRole('listitem');
    expect(rows.map(row => row.querySelector('.journey-dates')?.textContent)).toEqual([
      'Sep 2020 - Jun 2024', 'Nov 2022 - Nov 2024', 'Oct 2023 - Jan 2024',
      'May 2024 - Jul 2026', 'Oct 2026 - now',
    ]);
    expect(rows[3]).toHaveTextContent('//kood');
    expect(rows[3]).toHaveTextContent('Product designer');
    expect(rows[4]).toHaveTextContent('Omniva');
    expect(rows[4]).toHaveTextContent('Software engineer');
  });

  test('Contact asks a question and invites people to write', () => {
    const section = document.getElementById('contact') as HTMLElement;
    expect(within(section).getByRole('heading').textContent)
      .toBe("What is your struggle? I want to hear more. Let's uncover it.");
    expect(within(section).getByText(/I'm looking for new challenges/)).toBeInTheDocument();
  });

  test('the menu has the name and three sections', () => {
    const links = within(screen.getByRole('banner')).getAllByRole('link');
    expect(links.map(link => link.textContent)).toEqual(['Olha Balahush', 'Work', 'About', 'Contact']);
  });

  test('Work shows three projects and ends with the other work', () => {
    const work = document.getElementById('work') as HTMLElement;
    expect(within(work).getAllByRole('heading', { level: 3 }).map(title => title.textContent))
      .toEqual(['School policy management', 'Cohort overview for admins', 'Design system']);
    expect(within(work).getByText(/40% of users engaged within a week/)).toBeInTheDocument();
    expect(within(work).getByRole('link', { name: 'See other projects on GitHub →' }))
      .toHaveAttribute('href', contact.gitHub);
  });

  test('the lines on the left name every section and its parts', () => {
    expect(lineNames()).toEqual([
      'Intro', 'Work', 'School policy', 'Cohort overview', 'Design system', 'About', 'My journey', 'Contact',
    ]);
  });

  test('the "contact me" line is there', () => {
    expect(screen.getByRole('button', { name: 'Contact me' })).toBeInTheDocument();
  });

  test('coding projects are hidden', () => {
    expect(screen.queryByRole('link', { name: /Tetris/ })).not.toBeInTheDocument();
  });

  test('a normal click opens the case at its own address', () => {
    fireEvent.click(policyLink());
    expect(window.location.hash).toBe('#/work/policy');
  });

  test.each([['Cmd', { metaKey: true }], ['Ctrl', { ctrlKey: true }], ['Shift', { shiftKey: true }]])(
    '%s-click is left to the browser, so a new tab works', (_, keys) => {
      const click = createEvent.click(policyLink(), keys);
      // jsdom can't navigate, so stop it after the site has had its say.
      let leftToBrowser = false;
      const stop = (event: Event) => { leftToBrowser = !event.defaultPrevented; event.preventDefault(); };
      window.addEventListener('click', stop);
      fireEvent(policyLink(), click);
      window.removeEventListener('click', stop);
      expect(leftToBrowser).toBe(true);
      expect(window.location.hash).toBe('');
    });
});

describe('a project', () => {
  const open = (name: string) => fireEvent.click(screen.getByRole('link', { name: `Read the case: ${name}` }));
  const page = () => screen.getByRole('main');

  test('it is a page of its own under the same header', () => {
    render(<App config={config()} />);
    const header = screen.getByRole('banner').textContent;
    const siteTitle = document.title;
    open('School policy management');
    expect(within(page()).getByRole('heading', { level: 1 })).toHaveTextContent('School policy management');
    expect(screen.queryByRole('heading', { name: 'About' })).not.toBeInTheDocument();
    expect(screen.getByRole('banner').textContent).toBe(header);
    expect(within(screen.getByRole('banner')).getByRole('link', { current: true })).toHaveTextContent('Work');
    expect(document.title).toBe('School policy management | Olha Balahush');
    fireEvent.click(screen.getByRole('link', { name: 'Olha Balahush' }));
    expect(document.title).toBe(siteTitle);
  });

  test('problem, role and result are the first thing after the title', () => {
    render(<App config={config()} />);
    open('School policy management');
    expect(Array.from(page().querySelectorAll('h1 ~ * p')).slice(0, 3).map(p => p.textContent)).toEqual([
      "ProblemStudents didn't know where they stood, and admins tracked it by hand.",
      'My roleI led it from research to frontend, with engineers and the PM.',
      'ResultLess manual tracking and fewer student requests.',
    ]);
  });

  test('the lines on the left are its parts', () => {
    render(<App config={config()} />);
    open('School policy management');
    expect(lineNames()).toEqual(['Summary', 'People', 'Gap', 'Connection', 'Change']);
  });

  test('it ends with the next case, and the last one with an invitation to write', () => {
    render(<App config={config()} />);
    open('School policy management');
    expect(caseLinks().map(link => link.getAttribute('href'))).toEqual(['#/work/cohort']);
    open('Cohort overview for admins');
    open('Design system');
    expect(caseLinks()).toEqual([]);
    expect(within(page()).getByRole('heading', { name: /^What is your struggle/ })).toBeInTheDocument();
    const line = screen.getByRole('button', { name: 'Contact me' });
    expect(line).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(screen.getByRole('button', { name: 'Write to me' }));
    expect(line).toHaveAttribute('aria-expanded', 'true');
  });

  test('a project that is switched off has no page, and is never the next case', () => {
    window.history.replaceState(null, '', '/#/work/cohort');
    render(<App config={config({ cohort: false, designSystem: false })} />);
    expect(screen.getByRole('heading', { level: 1, name: /^Let's connect/ })).toBeInTheDocument();
    expect(lineNames()).toEqual(['Intro', 'Work', 'School policy', 'About', 'My journey', 'Contact']);
    open('School policy management');
    expect(caseLinks()).toEqual([]);
    expect(within(page()).getByRole('heading', { name: /^What is your struggle/ })).toBeInTheDocument();
  });
});

test('the CV appears only once there is one', () => {
  render(<App config={config()} />);
  expect(screen.queryAllByRole('link', { name: /CV/ })).toHaveLength(contact.cv ? 1 : 0);
});

test('switching the community case on replaces its one-line mention', () => {
  render(<App config={config({ community: true })} />);
  expect(caseLinks()).toHaveLength(4);
  expect(screen.queryByText(/Also: a student community feature/)).not.toBeInTheDocument();
});

test('switching coding projects on lists all four', () => {
  render(<App config={config({}, { codingProjects: true })} />);
  ['Forum', 'Tetris', 'SORK', 'Bomberman'].forEach(name =>
    expect(screen.getByRole('link', { name: new RegExp(name) })).toBeInTheDocument());
});

test('with everything in Work switched off, nothing points to an empty section', () => {
  render(<App config={config(
    { policy: false, cohort: false, designSystem: false },
    { communityLine: false },
  )} />);
  expect(screen.queryByRole('heading', { name: 'Work' })).not.toBeInTheDocument();
  expect(screen.queryByRole('link', { name: 'Work' })).not.toBeInTheDocument();
  expect(screen.queryByRole('link', { name: 'Scroll to see my latest cases' })).not.toBeInTheDocument();
  expect(lineNames()).toEqual(['Intro', 'About', 'My journey', 'Contact']);
});
