import { cohort } from './cohort';
import { community } from './community';
import { designSystem } from './designSystem';
import { policy } from './policy';
import { CaseStudy } from './types';

/** Every case in reading order. siteConfig.json decides which ones visitors see. */
export const allCases: CaseStudy[] = [policy, cohort, designSystem, community];
