import { CaseId, CaseStudy } from './cases/types';
import { SiteConfig, siteConfig, showCommunityLine, visibleCases } from './siteConfig';

const study = (id: CaseId): CaseStudy => ({
  id, slug: id, title: id, shortTitle: id, description: '', problem: '', role: '', result: '',
  cover: { src: '', alt: '', width: 1, height: 1 }, sections: [],
});
const all = (['policy', 'cohort', 'designSystem', 'community'] as CaseId[]).map(study);
const on = (cases: Partial<SiteConfig['cases']>): SiteConfig => ({
  ...siteConfig, cases: { ...siteConfig.cases, ...cases },
});

test('the published settings show three cases and hide the community case', () => {
  expect(visibleCases(all, siteConfig).map(c => c.id)).toEqual(['policy', 'cohort', 'designSystem']);
});

test('a switched-off case is left out', () => {
  expect(visibleCases(all, on({ cohort: false })).map(c => c.id)).toEqual(['policy', 'designSystem']);
});

test('a switched-on case comes back in its usual place', () => {
  expect(visibleCases(all, on({ community: true })).map(c => c.id))
    .toEqual(['policy', 'cohort', 'designSystem', 'community']);
});

test('the community line and the community case never show together', () => {
  expect(showCommunityLine(siteConfig)).toBe(true);
  expect(showCommunityLine(on({ community: true }))).toBe(false);
});

test('the community line has its own switch', () => {
  expect(showCommunityLine({ ...siteConfig, sections: { ...siteConfig.sections, communityLine: false } })).toBe(false);
});
