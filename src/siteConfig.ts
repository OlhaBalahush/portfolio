import { CaseId, CaseStudy } from './cases/types';
import settings from './siteConfig.json';

export interface SiteConfig {
  cases: Record<CaseId, boolean>;
  sections: { communityLine: boolean; codingProjects: boolean };
}

export const siteConfig = settings as SiteConfig;

export function visibleCases(all: CaseStudy[], config: SiteConfig): CaseStudy[] {
  return all.filter(study => config.cases[study.id]);
}

/** The one-line mention stands in for the full case, so they never show together. */
export function showCommunityLine(config: SiteConfig): boolean {
  return config.sections.communityLine && !config.cases.community;
}
