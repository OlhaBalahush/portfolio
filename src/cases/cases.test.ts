import { allCases } from './index';

// Ids of the main page and of every project page, so a part of a project can't use them.
const taken = ['top', 'intro', 'work', 'about', 'journey', 'contact', 'summary', 'next', 'write'];
const byTitle = allCases.map(study => [study.title, study] as const);

test.each(byTitle)('%s has every text its card and its page need', (_, study) => {
  const { shortTitle, description, problem, role, result } = study;
  const missing = Object.entries({ shortTitle, description, problem, role, result })
    .filter(([, text]) => !text?.trim())
    .map(([name]) => name);
  expect(missing).toEqual([]);
});

test.each(byTitle)('every part of %s has a title and an address of its own on the page', (_, study) => {
  const ids = study.sections.map(part => part.id);
  expect(study.sections.filter(part => !part.title).map(part => part.id)).toEqual([]);
  expect(ids.filter((id, i) => taken.includes(id) || ids.indexOf(id) !== i)).toEqual([]);
});

test.each(byTitle)('the names of the parts of %s fit next to the pictures on a small laptop', (_, study) => {
  expect(study.sections.map(part => part.label).filter(label => label.length > 10)).toEqual([]);
});

test('School policy management reads as people, gap, connection and change, and ends on its result', () => {
  const { sections } = allCases.find(study => study.id === 'policy')!;
  expect(sections.map(part => part.label)).toEqual(['People', 'Gap', 'Connection', 'Change']);
  expect(sections.filter(part => part.isResult).map(part => part.label)).toEqual(['Change']);
});
