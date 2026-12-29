import { currentLine, follow, nextOnMain, nextOnProject, Screen, sectionOf, Spot } from './navigation';

// A window of 1440 x 900 with a menu of 56 px and a contact line of 36 px.
const at = (y: number, max: number, width = 1440): Screen => ({ y, max, width, height: 900, foot: 864 });

// The main page with two projects. The second one shares its screen with the other work.
const main: Spot[] = [
  { id: 'intro', name: 'Intro', top: 56, titleTop: 300, at: 0, end: 864 },
  { id: 'work', name: 'Work', top: 864, titleTop: 864, at: 808, end: 2580 },
  { id: 'card-policy', name: 'School policy', isPart: true, reach: 0.2, top: 864, titleTop: 1400, at: 808, end: 1672 },
  { id: 'card-cohort', name: 'Cohort overview', isPart: true, top: 1672, titleTop: 2200, at: 1616, end: 2580 },
  { id: 'about', name: 'About', top: 2580, titleTop: 2692, at: 2524, end: 3530 },
  { id: 'journey', name: 'My journey', isPart: true, reach: 0.25, top: 3000, titleTop: 3000, at: 2912, end: 3028 },
  { id: 'contact', name: 'Contact', top: 3530, titleTop: 3600, at: 3474, end: 4068 },
];
const END = 3474;

const project: Spot[] = [
  { id: 'summary', name: 'Summary', top: 120, titleTop: 120, at: 0, end: 1000 },
  { id: 'people', name: 'People', top: 1000, titleTop: 1135, at: 1024, end: 1500 },
  { id: 'gap', name: 'Gap', top: 1500, titleTop: 1635, at: 1524, end: 2900 },
  { id: 'next', name: 'Next case', isEnd: true, top: 2900, titleTop: 3500, at: 2844, end: 3700 },
];

describe('the line that is lit', () => {
  test.each([
    ['at the top', 0, null, 'Intro'],
    ['after a click on Work', 808, 'work', 'Work'],
    ['after a click on the first project, at the same place', 808, 'card-policy', 'School policy'],
    ['after scrolling there', 808, null, 'School policy'],
    ['a bit further, the click no longer counts', 850, 'work', 'School policy'],
    ['once the next project is past the middle', 1300, null, 'Cohort overview'],
    ['at About', 2524, null, 'About'],
    ['at My journey', 2912, null, 'My journey'],
    ['at the end of the page', END, null, 'Contact'],
  ])('%s', (_, y, picked, name) => {
    const click = follow({ id: picked, isThere: false }, main, y);
    expect(main[currentLine(main, at(y, END), click)].name).toBe(name);
  });

  test('a click counts until people scroll on, not when they pass by later', () => {
    let click = { id: 'work' as string | null, isThere: false };
    const lit = (y: number) => {
      click = follow(click, main, y);
      return main[currentLine(main, at(y, END), click)].name;
    };
    expect([0, 500, 800, 808, 1000, 808].map(lit))
      .toEqual(['Intro', 'Work', 'Work', 'Work', 'School policy', 'School policy']);
  });

  test('on a project, the next case has no line of its own', () => {
    expect(project[currentLine(project, at(2900, 2900), { id: null, isThere: false })].name).toBe('Gap');
  });
});

test('the menu underlines the section that a line belongs to', () => {
  expect(main.map((_, line) => sectionOf(main, line).id))
    .toEqual(['intro', 'work', 'work', 'work', 'about', 'about', 'contact']);
});

describe('the round button on the main page', () => {
  const button = (y: number) => {
    const { stop, ...rest } = nextOnMain(main, at(y, END));
    return { to: stop?.name, ...rest };
  };

  test('the first screen has its own link, so the button waits', () => {
    expect(button(0).isHidden).toBe(true);
    expect(button(760).isHidden).toBe(true);
  });

  test('in a section it goes from one place to the next, closed', () => {
    expect(button(808)).toEqual({ to: 'Cohort overview', progress: 0, isOpen: false, isHidden: false });
    expect(button(1616)).toMatchObject({ to: 'About', isOpen: false });
    expect(button(2524)).toMatchObject({ to: 'My journey', isOpen: false });
  });

  test('it is full and opens once the end of the section is on the screen', () => {
    expect(button(1700)).toEqual({ to: 'About', progress: 1, isOpen: true, isHidden: false });
    expect(button(2700)).toMatchObject({ to: 'Contact', progress: 1, isOpen: true });
  });

  test('it closes again before the next title slides under it', () => {
    expect(button(1840)).toMatchObject({ to: 'About', isOpen: false });
  });

  test('at the end it goes back to the top', () => {
    expect(button(END)).toEqual({ to: undefined, progress: 1, isOpen: false, isHidden: false });
  });

  test('without Work it waits for About', () => {
    const [intro, , , , ...rest] = main;
    expect(nextOnMain([intro, ...rest], at(0, END))).toMatchObject({ isHidden: true });
  });
});

describe('the round button on a project', () => {
  test('the ring shows how much of the whole project is read', () => {
    expect(nextOnProject(project, at(0, 2900)).progress).toBe(0);
    expect(nextOnProject(project, at(1450, 2900)).progress).toBe(0.5);
    expect(nextOnProject(project, at(2900, 2900))).toMatchObject({ progress: 1, stop: null });
  });

  test('it opens when the next part comes into view, where there is a margin for it', () => {
    expect(nextOnProject(project, at(0, 2900))).toMatchObject({ stop: { name: 'People' }, isOpen: false });
    expect(nextOnProject(project, at(200, 2900))).toMatchObject({ stop: { name: 'People' }, isOpen: true });
    expect(nextOnProject(project, at(200, 2900, 1279)).isOpen).toBe(false);
    expect(nextOnProject(project, at(200, 2900, 1280)).isOpen).toBe(true);
  });

  test('after the last part comes the next case', () => {
    expect(nextOnProject(project, at(1524, 2900)).stop?.name).toBe('Next case');
  });
});
