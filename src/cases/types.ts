import { ReactNode } from 'react';

export type CaseId = 'policy' | 'cohort' | 'designSystem' | 'community';

export interface Img {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface CaseSection {
  id: string;
  label: string;
  title: ReactNode;
  /** The result is the largest text of a project. */
  isResult?: boolean;
  body: ReactNode;
}

export interface CaseStudy {
  id: CaseId;
  /** Last part of the project's address: #/work/<slug> */
  slug: string;
  title: string;
  /** For the lines on the left, where there is little room. */
  shortTitle: string;
  /** The quick description on the main page. */
  description: string;
  /** These three stay in view next to the project. */
  problem: string;
  role: string;
  result: string;
  cover: Img;
  /** A longer introduction under the picture. */
  summary?: ReactNode;
  sections: CaseSection[];
}
